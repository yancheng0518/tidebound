// TIDEBOUND · 小浮标 Buoy — right-handed, metres, Y up, facing -Z.
// Every rigid joint is baked into a single indexed mesh per material.
import * as T from 'three';

const PI = Math.PI, TAU = PI * 2;
const { sin, cos, sqrt, atan2, acos } = Math;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(x, b));
const lerp = (a, b, t) => a + (b - a) * t;
const ORANGE = 0xff7318, GINGER = 0xe44a08, IVORY = 0xfff1d5, RUBBER = 0x192633;
const INK = 0x0e1820, STEEL = 0x536976, CHROME = 0xadc5cb, RED = 0xe31b16, BLUE = 0x2addff;

function joint(parent, name, x = 0, y = 0, z = 0) {
  const v = new T.Group();
  v.name = name;
  v.position.set(x, y, z);
  parent.add(v);
  return v;
}

// Include bevels in the geometry. Face normals must match across the cube seams.
function roundedBox(x, y, z, bevel) {
  const g = new T.BoxGeometry(x, y, z, 4, 4, 4);
  const { position, normal } = g.attributes;
  const a = new T.Vector3(), b = new T.Vector3(), t = new T.Vector3();
  const hi = new T.Vector3(x, y, z).multiplyScalar(.5).addScalar(-bevel);
  const lo = hi.clone().negate();
  for (let i = 0; i < position.count; i++) {
    a.fromBufferAttribute(position, i);
    b.copy(a).clamp(lo, hi);
    t.subVectors(a, b).normalize();
    a.copy(b).addScaledVector(t, bevel);
    position.setXYZ(i, a.x, a.y, a.z);
    normal.setXYZ(i, t.x, t.y, t.z);
  }
  return g;
}

// Mesh sheets for the helmet paint and curved glass. Merge the seam by construction.
function lattice(nx, ny, sample, loop = false) {
  const p = [], idx = [], stride = nx + (loop ? 0 : 1);
  for (let j = 0; j <= ny; j++) for (let i = 0; i < stride; i++) {
    p.push(...sample(i / nx, j / ny));
    if (j === ny || i === nx) continue;
    const a = i + j * stride, b = (i + 1) % stride + j * stride;
    idx.push(a, b, a + stride, b, b + stride, a + stride);
  }
  const g = new T.BufferGeometry();
  g.setIndex(idx);
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
  g.computeVertexNormals();
  return g;
}

function builder(materials) {
  return function bake(parent, draw) {
    const batches = new Map();
    function put(geometry, color, x, y, z, layer = 'shell', rot = null) {
      if (!batches.has(layer)) batches.set(layer, { p: [], n: [], c: [], idx: [] });
      const { p, n, c, idx } = batches.get(layer), base = p.length / 3;
      if (rot) geometry.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rot)));
      geometry.translate(x, y, z);
      const { position, normal } = geometry.attributes, col = new T.Color(color);
      for (let i = 0; i < position.count; i++) {
        p.push(position.getX(i), position.getY(i), position.getZ(i));
        n.push(normal.getX(i), normal.getY(i), normal.getZ(i));
        c.push(col.r, col.g, col.b);
      }
      for (const i of geometry.index.array) idx.push(base + i);
      geometry.dispose();
    }
    function oval(color, x, y, z, w, h, d, layer, seg = 16, tilt) {
      put(new T.SphereGeometry(1, seg, Math.max(6, Math.round(seg * .65))).scale(w, h, d),
        color, x, y, z, layer, tilt);
    }
    function box(color, x, y, z, w, h, d, r, tilt, layer) {
      put(r ? roundedBox(w, h, d, r) : new T.BoxGeometry(w, h, d), color, x, y, z, layer, tilt);
    }
    function disk(color, x, y, z, r, h, axis = 'y', layer, seg = 20, bottom = r) {
      put(new T.CylinderGeometry(r, bottom, h, seg), color, x, y, z, layer,
        axis === 'z' ? [PI / 2, 0, 0] : axis === 'x' ? [0, 0, -PI / 2] : null);
    }
    function ring(color, x, y, z, r, t, axis = 'z', layer, seg = 24) {
      put(new T.TorusGeometry(r, t, 6, seg), color, x, y, z, layer,
        axis === 'x' ? [0, PI / 2, 0] : axis === 'y' ? [PI / 2, 0, 0] : null);
    }
    draw({ put, oval, box, disk, ring });
    for (const [layer, { p, n, c, idx }] of batches) {
      const g = new T.BufferGeometry();
      g.setIndex(idx);
      g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
      g.setAttribute('normal', new T.Float32BufferAttribute(n, 3));
      g.setAttribute('color', new T.Float32BufferAttribute(c, 3));
      const mesh = new T.Mesh(g, materials[layer]);
      mesh.name = parent.name + '/' + layer;
      mesh.castShadow = layer !== 'light';
      mesh.receiveShadow = true;
      parent.add(mesh);
    }
  };
}

function helmet(neck, bake) {
  const head = joint(neck, 'helmet', 0, .325, 0);
  const retro = joint(head, 'eyes');
  bake(head, ({ put, oval, box, disk, ring }) => {
    oval(ORANGE, 0, 0, 0, .463, .351, .389, 'shell', 40);
    for (const [center, width] of [[0, .172], [-.234, .019], [.234, .019]]) {
      put(lattice(46, 5, (u, v) => {
        const t = -1.18 + u * 3.83, a = center + (v * 2 - 1) * width;
        return [.465 * sin(a), .353 * cos(a) * cos(t), .392 * cos(a) * sin(t)];
      }), IVORY, 0, 0, 0);
    }
    // A slightly convex sapphire panel and its stepped, sealing rim.
    const power = x => Math.sign(x) * Math.pow(Math.abs(x), .58);
    function shield(s, inset, depth, color, layer) {
      put(lattice(48, 12, (u, v) => {
        const k = TAU * u, r = v <= .9167 ? (v * 12 + .001) / 11 : 1;
        const x = power(cos(k)) * r, y = power(sin(k)) * r;
        const z = -.439 + (.157 * x * x + .075 * y * y) * s * s + inset + (v === 1 ? depth : 0);
        return [.432 * x * s, .247 * y * s, z];
      }, true), color, 0, -.012, 0, layer);
    }
    shield(1.02, .034, .256, GINGER);
    shield(.985, .016, .07, CHROME);
    shield(.948, 0, .061, RUBBER);
    shield(.875, -.011, .035, 0x0b2635, 'glass');
    for (const side of [-1, 1]) {
      // Opposing radio receivers, with a nickel trim and four recessed screws.
      const x = a => a * side;
      disk(RUBBER, x(.444), -.015, 0, .17, .08, 'x');
      disk(IVORY, x(.489), -.015, 0, .148, .049, 'x');
      disk(STEEL, x(.514), -.015, 0, .098, .018, 'x');
      disk(INK, x(.527), -.015, 0, .071, .016, 'x');
      ring(BLUE, x(.535), -.015, 0, .054, .01, 'x', 'light');
      for (let i = 0; i < 4; i++) disk(STEEL, x(.515), -.015 + sin(i * PI / 2) * .122,
        cos(i * PI / 2) * .122, .012, .009, 'x', 'shell', 6);
      for (let i = 0; i < 3; i++) {
        const d = .31 - i * .043;
        box(INK, x(d), -.106, .389 * sqrt(.909 - (d / .463) ** 2),
          .025, .088, .014, .006, [.34, side * d * 2.2, 0]);
      }
    }
    // Rear locator and antenna.
    box(RUBBER, 0, -.127, .363, .251, .109, .039, .018, [.34, 0, 0]);
    box(BLUE, 0, -.128, .382, .183, .038, .01, 0, [.34, 0, 0], 'light');
    disk(STEEL, -.346, .202, .01, .04, .068);
    put(new T.CylinderGeometry(.012, .017, .186, 10), RUBBER, -.371, .309, .018,
      'shell', [.095, 0, .255]);
    oval(RED, -.394, .399, .026, .047, .049, .047, 'shell', 12);
    oval(0xffdda0, -.394, .41, .026, .043, .043, .043, 'light', 12);
  });
  bake(retro, ({ oval }) => {
    for (const side of [-1, 1]) {
      oval(BLUE, side * .143, -.006, -.426, .046, .089, .021, 'light', 16, [0, -.31 * side, 0]);
      oval(0xe0ffff, side * .143, .017, -.437, .036, .061, .014, 'light', 14, [0, -.31 * side, 0]);
    }
  });
  return { head, retro };
}

function pack(chest, bake) {
  const motor = joint(chest, 'impeller', 0, .192, .348);
  bake(chest, ({ oval, box, disk, ring }) => {
    oval(RUBBER, 0, .183, 0, .259, .248, .213);
    oval(IVORY, 0, .25, -.023, .291, .205, .224);
    disk(GINGER, 0, .065, 0, .231, .058);
    disk(ORANGE, 0, .214, -.241, .094, .029, 'z');
    disk(INK, 0, .214, -.264, .063, .024, 'z');
    disk(BLUE, 0, .214, -.279, .04, .018, 'z', 'light');
    box(STEEL, 0, .19, .192, .448, .391, .168, .068);
    for (const side of [-1, 1]) {
      disk(ORANGE, side * .215, .175, .205, .072, .292, 'y', 'shell', 14);
      for (const end of [-1, 1]) {
        oval(IVORY, side * .215, .175 + end * .148, .205, .071, .044, .071, 'shell', 12);
        disk(RUBBER, side * .215, .175 + end * .095, .205, .075, .026, 'y', 'shell', 14);
      }
    }
    disk(IVORY, 0, .192, .285, .219, .109, 'z', 'shell', 32);
    disk(INK, 0, .192, .343, .19, .025, 'z', 'shell', 32);
    ring(CHROME, 0, .192, .34, .206, .013, 'z', 'shell', 32);
    ring(BLUE, 0, .192, .355, .161, .016, 'z', 'light', 32);
    disk(0x85ffff, 0, .192, .372, .052, .034, 'z', 'light');
    ring(0x127987, 0, .192, .366, .064, .012);
    // Two wrapped layers and a knot; scarf tail attaches at the knot.
    oval(0xb91612, 0, .414, 0, .328, .081, .268, 'cloth', 24);
    oval(RED, 0, .451, 0, .323, .08, .249, 'cloth', 24, [.072, .085, -.08]);
    oval(RED, -.224, .447, .192, .101, .085, .092, 'cloth');
  });
  bake(motor, ({ box }) => {
    for (let i = 0; i < 8; i++) {
      const a = i * PI / 4;
      box(0x4d98a3, .099 * cos(a), .099 * sin(a), .013, .083, .032, .009, 0, [0, 0, a + .418]);
    }
  });
  return motor;
}

function limbs(hips, chest, side, bake) {
  const arm = joint(chest, 'arm' + side, side * .323, .314, 0);
  const wrist = joint(arm, 'wrist' + side, 0, -.201, 0);
  const thigh = joint(hips, 'thigh' + side, side * .137, 0, 0);
  const knee = joint(thigh, 'shin' + side, 0, -.169, 0);
  const foot = joint(knee, 'boot' + side, 0, -.169, 0);
  bake(arm, ({ oval, disk }) => {
    oval(ORANGE, 0, -.013, 0, .117, .113, .115);
    disk(IVORY, 0, -.129, 0, .082, .123, 'y', 'shell', 14, .072);
    disk(STEEL, side * .102, -.015, 0, .053, .016, 'x', 'shell', 12);
  });
  bake(wrist, ({ oval, disk }) => {
    oval(RUBBER, 0, 0, 0, .079, .078, .081, 'shell', 12);
    disk(IVORY, 0, -.077, 0, .086, .104, 'y', 'shell', 16, .099);
    disk(GINGER, 0, -.123, 0, .101, .049);
    oval(RUBBER, 0, -.196, -.01, .096, .103, .106);
    oval(STEEL, 0, -.171, -.087, .052, .056, .056, 'shell', 10);
  });
  bake(thigh, ({ oval, disk }) => {
    oval(INK, 0, 0, 0, .109, .102, .104, 'shell', 12);
    disk(IVORY, 0, -.092, 0, .094, .134, 'y', 'shell', 14, .079);
  });
  bake(knee, ({ oval, disk }) => {
    oval(RUBBER, 0, 0, 0, .085, .079, .083, 'shell', 12);
    disk(CHROME, side * .078, 0, 0, .047, .012, 'x', 'shell', 12);
    disk(IVORY, 0, -.074, 0, .08, .094, 'y', 'shell', 14, .097);
    disk(GINGER, 0, -.125, 0, .109, .076);
  });
  bake(foot, ({ box }) => {
    box(RUBBER, 0, -.078, -.039, .235, .056, .332, .024);
    box(ORANGE, 0, -.011, -.044, .228, .123, .319, .054);
    box(IVORY, 0, -.014, -.153, .22, .092, .119, .043);
    box(STEEL, 0, -.009, .102, .162, .057, .057, .022);
  });
  return { side, arm, wrist, thigh, knee, foot };
}

function pennant(chest, cloth) {
  const n = 16, m = 6;
  const g = lattice(n, m, (u, v) => [u, v, 0]);
  const colors = [], attr = g.attributes.position;
  for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) {
    const paint = new T.Color(i === n - 2 || i === n - 3 ? 0xffdf89 : j === 0 || j === m ? 0xca1510 : RED);
    colors.push(paint.r, paint.g, paint.b);
  }
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  attr.setUsage(T.DynamicDrawUsage);
  g.attributes.normal.setUsage(T.DynamicDrawUsage);
  g.boundingSphere = new T.Sphere(new T.Vector3(-.49, .33, .43), .73);
  const tail = new T.Mesh(g, cloth);
  tail.position.set(-.224, .447, .192);
  tail.name = 'signal flag';
  tail.castShadow = tail.receiveShadow = true;
  chest.add(tail);
  return (time, lift, vy, lean) => {
    tail.rotation.x = lean * .78;
    for (let i = 0; i <= n; i++) {
      const u = i / n, wave = 8 * time - 8.5 * u;
      const flex = .76 + .39 * sin(wave * .6) + .38 * sin(wave);
      const x = -u * (.337 + (1 - lift) * .05) - sin(PI * u) * .049 + u * .046 * sin(wave * .64);
      const y = u * (.064 * sin(wave) - clamp(vy * .017, -.15, .14))
        - u * u * (.409 - lift * .452) + sin(u * PI) * .067;
      const z = u * (.337 + lift * .322);
      for (let j = 0; j <= m; j++) {
        const v = (j / m - .5) * (.148 + .035 * u);
        const notch = i === n ? Math.abs(v) * .64 : 0;
        attr.setXYZ(i + j * (n + 1), x + v * sin(flex) - notch * .49,
          y + v * cos(flex) - notch * (1 - lift), z + notch * lift - v * .14);
      }
    }
    attr.needsUpdate = true;
    g.computeVertexNormals();
  };
}

function bubble(rig) {
  const shield = new T.Mesh(new T.SphereGeometry(1, 26, 16), new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader: `
      varying float rim;
      void main() {
        vec4 eye = modelViewMatrix * vec4(position, 1.);
        rim = 1. - max(0., dot(normalize(-eye.xyz), normalize(normalMatrix * normal)));
        gl_Position = projectionMatrix * eye;
      }`,
    fragmentShader: `
      varying float rim;
      void main() {
        gl_FragColor = vec4(.16, .86, 1., .018 + pow(rim, 2.3) * .87);
      }`
  }));
  shield.name = 'shield';
  shield.visible = false;
  rig.add(shield);
  return shield;
}

export function makeHero() {
  const root = new T.Group();
  root.name = 'Buoy';
  const cloth = new T.MeshStandardMaterial({ vertexColors: true, roughness: .96, side: T.DoubleSide });
  const bake = builder({
    shell: new T.MeshStandardMaterial({ vertexColors: true, metalness: .225, roughness: .335 }),
    glass: new T.MeshStandardMaterial({ vertexColors: true, metalness: .37, roughness: .155 }),
    cloth,
    light: new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false })
  });
  const rig = joint(root, 'somersault', 0, .763, 0);
  const hips = joint(rig, 'hips');
  const chest = joint(hips, 'torso');
  const neck = joint(chest, 'neck', 0, .451, 0);
  const { head, retro } = helmet(neck, bake);
  const motor = pack(chest, bake);
  const scarf = pennant(chest, cloth);
  const legs = [-1, 1].map(side => limbs(hips, chest, side, bake));
  const shield = bubble(rig);

  let gait = 0, running = 0, airborne = 0, boost = 0, slam = 0, spring = 0;
  let wasGrounded = true, oldVy = 0, wasDouble = false, spin = 1, rotor = 0;
  function update(dt, s) {
    const t = s.time || 0, step = clamp(dt, 0, .083);
    const ease = (a, b, k) => lerp(a, b, 1 - Math.exp(-step * k));
    const speed = clamp(s.speed / 8), up = clamp(s.vy / 9, -1, 1);
    const second = !s.grounded && s.airJumps > 0;
    if (!wasGrounded && s.grounded) spring = clamp(-oldVy * .115, .2, 1);
    if (second && !wasDouble) spin = 0;
    if (s.grounded) spin = 1;
    spin = Math.min(1, spin + step / .425);
    wasGrounded = s.grounded;
    wasDouble = second;
    oldVy = s.vy;
    airborne = ease(airborne, s.grounded ? 0 : 1, 23);
    boost = ease(boost, s.dash ? 1 : 0, 29);
    slam = ease(slam, s.dive ? 1 : 0, 23);
    running = ease(running, speed, 15);
    gait = (gait + TAU * step * (1.44 + speed * 1.57) * clamp(speed * 8)) % TAU;
    rotor = (rotor + step * (2.5 + speed * 13 + airborne * 21 + boost * 63)) % TAU;
    const run = Math.sqrt(running) * (1 - airborne), loaf = 1 - Math.max(Math.sqrt(running), airborne);
    const swing = sin(gait) * run, bounce = -cos(gait * 2) * run;
    const breath = sin(t * 2.67) * loaf, tuck = sin(PI * spin);
    const height = .418 + .009 * breath + run * .013 + bounce * .021 - .088 * spring;
    const lean = running * .215 + boost * .719 + .079 * spring;
    hips.position.y = height - .763;
    rig.rotation.x = -TAU * spin * spin * (3 - spin * 2);
    chest.rotation.set(-lean, -.28 * swing + sin(t * 1.04) * .039 * loaf, -.046 * swing);
    neck.rotation.set(.61 * lean + .103 * up * airborne - .35 * tuck,
      .198 * swing + .119 * sin(t * 1.16) * loaf, .086 * swing + .058 * sin(t * 1.82) * loaf);
    head.position.y = .325 + breath * .006 - spring * .029;
    retro.scale.y = 1 - .92 * (1 - clamp(Math.abs(t % 3.69 - 3.48) / .107));
    motor.rotation.z = -rotor;
    scarf(t, clamp(running * .83 + airborne * .54 + boost), s.vy, lean);
    shield.visible = !!s.shield;
    if (s.shield) {
      const r = .89 + sin(t * 5.6) * .015;
      shield.scale.set(r, r * 1.03, r);
    }
    for (const { side, arm, wrist, thigh, knee, foot } of legs) {
      const phase = gait + (side === 1 ? 0 : PI);
      const a = sin(phase), b = cos(phase);
      // Foot moves aft during stance. Two-link IK holds the sole flush with its plane.
      const targetZ = a * run * .221;
      const targetY = height - .106 - Math.max(0, -b) * .202 * run;
      const pitch = atan2(-targetZ, targetY);
      const bend = acos(clamp(Math.hypot(targetY, targetZ) / .338));
      const legBlend = s.grounded ? 0 : airborne;
      const inAir = (side === 1 ? 1.19 : .48) + .223 * up + tuck * .65;
      thigh.rotation.x = lerp(pitch + bend, inAir * (1 - slam) - boost * .72, legBlend);
      knee.rotation.x = lerp(-2 * bend, -(side === 1 ? 1.05 : 1.74) * (1 - slam) - tuck * .41, legBlend);
      foot.rotation.x = lerp(bend - pitch - Math.max(0, -b) * run * .67, -.28 * (1 - slam), legBlend);
      arm.rotation.x = lerp(.894 * a * run - .181 - .15 * spring, side * up * .89 - .33 - boost, airborne);
      arm.rotation.z = side * (.199 + .036 * breath + .163 * run + airborne * (.944 - boost * .76 - tuck * .74 + slam * .69));
      wrist.rotation.x = .229 + .822 * run + .176 * spring + tuck * .965;
    }
    spring *= Math.exp(-step * 12.8);
  }
  update(0, { time: 0, speed: 0, vy: 0, grounded: true });
  const paint = [];
  const match = [ORANGE, GINGER, BLUE].map(v => new T.Color(v));
  root.traverse(mesh => {
    const colors = mesh.geometry?.attributes.color;
    if (!colors) return;
    const points = [], c = new T.Color();
    for (let j = 0; j < colors.count; j++) {
      c.fromBufferAttribute(colors, j);
      const index = match.findIndex(m => Math.abs(c.r-m.r)+Math.abs(c.g-m.g)+Math.abs(c.b-m.b)<.0001);
      if (index >= 0) points.push([j,index]);
    }
    if (points.length) paint.push([colors, points]);
  });
  function recolor(id) {
    const palette = [[ORANGE,GINGER,BLUE],[0x04caae,0x017693,0xffca32],[0x854afe,0x502981,0xff81db],[0xffc029,0xb56613,0x51faff]];
    const colors = (palette[id] || palette[0]).map(v => new T.Color(v));
    for (const [attr,points] of paint) {
      for (const [j,i] of points) attr.setXYZ(j,colors[i].r,colors[i].g,colors[i].b);
      attr.needsUpdate = true;
    }
  }
  return { root, update, recolor };
}

