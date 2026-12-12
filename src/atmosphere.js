import * as T from 'three'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js'
import {SEA,clamp} from './game.js'
import skyUrl from '../assets/kloofendal_48d_partly_cloudy_puresky_2k.hdr'
import grass from '../assets/grass_ground_diff_1k.jpg'
import grassN from '../assets/grass_ground_nor_gl_1k.jpg'
import path from '../assets/grass_path_2_diff_1k.jpg'
import stone from '../assets/rock_face_03_diff_1k.jpg'
import stoneN from '../assets/rock_face_03_nor_gl_1k.jpg'
import timber from '../assets/wood_planks_dirt_diff_1k.jpg'
import timberN from '../assets/wood_planks_dirt_nor_gl_1k.jpg'

export function seed(s){return ()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)}
export async function loadAssets(renderer){
 const loader=new T.TextureLoader(),out={};
 await Promise.all(Object.entries({grass,grassN,path,stone,stoneN,timber,timberN,sky:skyUrl}).map(async ([name,url])=>{
   if(name==='sky'){
     const tex=await new HDRLoader().loadAsync(url);
     tex.mapping=T.EquirectangularReflectionMapping;
     tex.wrapS=T.RepeatWrapping;
     out.sky=tex;
     const filter=new T.PMREMGenerator(renderer);
     out.env=filter.fromEquirectangular(tex).texture;filter.dispose();
   }else{
     const tex=await loader.loadAsync(url);
     tex.wrapS=tex.wrapT=T.RepeatWrapping;
     tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
     if(!name.endsWith('N'))tex.colorSpace=T.SRGBColorSpace;
     out[name]=tex
   }
 }));
 return out;
}
const themes=[
 {fog:0xbedfea,density:.0102,sun:0xffeed2,power:3.96,hem:0xd7eeff,ground:0xb49b82,amb:.93,env:.24,angle:.194,deep:0x086496,shoal:0x12dacf,sky:0x98d8fd},
 {fog:0xffba8e,density:.0128,sun:0xffac62,power:4.4,hem:0xffe4ef,ground:0xc37a73,amb:.76,env:.18,angle:.137,deep:0x244272,shoal:0x49a8ab,sky:0xffc192},
 {fog:0x445d92,density:.012,sun:0xb2dcff,power:2.2,hem:0x7dabff,ground:0x786393,amb:1.15,env:.2,angle:.18,deep:0x02173b,shoal:0x078ab1,sky:0x4964b2}
];
// Each island contributes a field of shallow water and a narrow breaker line.
function coastline(isles){
 const w=768,h=1024,data=new Uint8Array(w*h*4);
 for(const p of isles){
   const a=p.w/2,b=p.l/2,m=p.land?4:2;
   const tx=(p.x+96)*4,tz=(p.z+208)*4;
   for(let j=Math.max(0,Math.floor(tz-(b+11)*4));j<Math.min(h,tz+(b+11)*4);j++){
     for(let i=Math.max(0,Math.floor(tx-(a+11)*4));i<Math.min(w,tx+(a+11)*4);i++){
       const x=(i-tx)*.25,z=(j-tz)*.25,k=(i+j*w)*4;
       const d=((Math.abs(x/a)**m+Math.abs(z/b)**m)**(1/m)-1)*Math.min(a,b);
       data[k]=Math.max(data[k],255*clamp(1-d/11,0,1));
       data[k+1]=Math.max(data[k+1],255*clamp(1-d/2.6,0,1));
       const ds=((Math.abs((x+1.1)/a)**m+Math.abs((z-1.6)/b)**m)**(1/m)-1)*Math.min(a,b);
       data[k+2]=Math.max(data[k+2],255*clamp(1-ds/2,0,1));
     }
   }
 }
 const tex=new T.DataTexture(data,w,h);tex.magFilter=tex.minFilter=T.LinearFilter;tex.needsUpdate=true;
 return tex
}
const vertex=`
 varying vec3 pos;
 uniform float time;
 void main(){
 vec3 p=position;
 #ifdef WATER
 p.y+=sin(p.x*1.51+time*1.13+p.z*.45)*.058+sin(p.z*2.25+p.x*.48-time*1.62)*.047+sin(p.x*.45+p.z*.82+time*.61)*.11;
 #endif
 pos=(modelMatrix*vec4(p,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
 }`;
const skyShader=`
 uniform sampler2D clouds;
 uniform vec3 sun,sky,fogC;
 uniform float time,level;
 varying vec3 pos;
 float stars(vec2 p){
   vec2 n=floor(p);vec2 s=fract(p)-.5;
   float k=fract(sin(dot(n,vec2(12.9817,71.21)))*3787.45);
   return smoothstep(.985,1.,k)*exp(-dot(s,s)*55.);
 }
 void main(){
   vec3 d=normalize(pos-cameraPosition);
   vec2 st=vec2(atan(d.z,d.x)*.15915494+.51+time*.00017,.5+asin(max(d.y,0.))*.72);
   vec3 s=min(texture2D(clouds,st).rgb,vec3(2.));
   float Y=dot(s,vec3(.21,.72,.07));
   float a=clamp(dot(d,sun),0.,1.);
   s=mix(vec3(Y),s,1.55);
   s=max(s,vec3(.025,.09,.24)) * vec3(.94,1.48,2.24);
   if(level==1.){
     s=mix(vec3(.26,.18,.39),vec3(1.88,.81,.45),smoothstep(.22,.93,Y))*vec3(.8,.72,.8);
     s=mix(s,vec3(.055,.115,.42),smoothstep(.04,.75,d.y)*.81);
   }
   if(level==2.){
     s=mix(vec3(.018,.029,.12),vec3(.002,.005,.018),smoothstep(.0,.75,d.y))*(.55+Y*.85);
     s+=vec3(.6,.8,1.4)*stars(st*vec2(700.,350.))*smoothstep(.0,.12,d.y);
   }
   s=mix(fogC,s,smoothstep(-.01,.15,d.y));
   vec3 glow=level==1.?vec3(1.95,.73,.24):level==2.?vec3(.21,.37,.71):vec3(1.6,1.3,.83);
   s+=glow*(pow(a,14.)*.42+pow(a,160.)*.75+pow(a,1420.)*.72+6.*smoothstep(.99944,.99953,a));
   gl_FragColor=vec4(s,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`;
const seaShader=`
 uniform sampler2D waves,coast;
 uniform vec3 sun,deep,shoal,fogC,sky;
 uniform float time,level;
 varying vec3 pos;
 vec3 rip(vec2 q){return texture2D(waves,q*.00390625).rgb-.5;}
 void main(){
   vec3 v=normalize(cameraPosition-pos);
   float dist=length(cameraPosition-pos);
   vec2 p=pos.xz,t=vec2(time*1.06,time*.58);
   vec3 l=rip(p*1.36+t*.41);
   vec3 m=rip(p*3.93-t.yx+l.xy*1.17);
   vec3 h=rip(p*10.1+t*1.62+m.xy*1.31);
   vec3 b=rip(p*21.9-t*.74+h.xy);
   vec2 g=(l.xy*.72+m.xy*.51+h.xy*.36+b.xy*.21);
   vec3 n=normalize(vec3(g.x*.48,1.,g.y*.57));
   vec3 ref=reflect(-v,n);
   float f=.019+.76*pow(1.-max(dot(v,n),0.),4.);
   vec2 st=(p+vec2(96.,208.)+g*1.3)/vec2(192.,256.);
   vec3 k=texture2D(coast,st).rgb*step(.0,st.x)*step(.0,st.y)*step(st.x,1.)*step(st.y,1.);
   float sand=clamp(k.r*.92+l.z*.26+m.z*.17+.08,0.,1.);
   vec3 s=mix(deep,shoal,sand*sand)*(.86+l.y*.25+m.x*.19+h.y*.12);
   s+=shoal*pow(1.-abs(m.z*.6+h.z*.34+l.y*.32),23.)*.13*sand;
   s*=1.-.5*k.b;
   float sp=max(dot(ref,sun),0.);
   vec3 glint=level==1.?vec3(1.9,.81,.31):level==2.?vec3(.36,.59,1.):vec3(1.25,1.15,.92);
   s=mix(s,sky*(.57+.14*l.y+.3*ref.y),clamp(f,0.,1.));
   s+=glint*(pow(sp,12.)*.11+pow(sp,68.)*.31+pow(sp,450.)*3.3+pow(sp,1130.)*16.)*(1.-.94*k.b);
   float wake=k.g*.96+sin(k.g*15.+time*2.+m.x)*.1 + l.z*.25+m.z*.24+h.x*.22+b.x*.23;
   float foam=smoothstep(.67,.83,wake)+smoothstep(.39,.52,g.x)*.24;
   s=mix(s,level==2.?vec3(.18,.56,.83):vec3(1.24,1.44,1.42),min(.92,foam));
   s=mix(s,fogC,smoothstep(35.,165.,dist)*.95);
   gl_FragColor=vec4(s,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`;
export function atmosphere(scene,assets,isles,level){
 const cfg=themes[level],night=level===2;
 scene.environment=assets.env;scene.environmentIntensity=cfg.env;
 scene.fog=new T.FogExp2(cfg.fog,cfg.density);
 const sun=new T.DirectionalLight(cfg.sun,cfg.power);
 sun.castShadow=true;
 Object.assign(sun.shadow.camera,{left:-19,right:19,top:19,bottom:-19,near:1,far:97});
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00032;sun.shadow.normalBias=.029;
 const light=new T.HemisphereLight(cfg.hem,cfg.ground,cfg.amb);
 scene.add(light,sun,sun.target);
 const random=seed(100),a=new Uint8Array(256*256*4);
 for(let i=0;i<a.length;i++)a[i]=random()*256;
 const tex=new T.DataTexture(a,256,256);tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipMapLinearFilter;
 tex.generateMipmaps=true;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.needsUpdate=true;
 const coast=coastline(isles);
 const vec=new T.Vector3(level===1?-.48:.66,cfg.angle,-1).normalize();
 const uni={time:{value:0},level:{value:level},waves:{value:tex},clouds:{value:assets.sky},sun:{value:vec},coast:{value:coast},
   deep:{value:new T.Color(cfg.deep)},shoal:{value:new T.Color(cfg.shoal)},sky:{value:new T.Color(cfg.sky)},fogC:{value:scene.fog.color}};
 const sky=new T.Mesh(new T.SphereGeometry(320,40,25),new T.ShaderMaterial({vertexShader:vertex,fragmentShader:skyShader,uniforms:uni,side:T.BackSide,depthWrite:false}));
 sky.renderOrder=-10;scene.add(sky);
 const water=new T.Mesh(new T.PlaneGeometry(480,480,158,158).rotateX(-Math.PI/2),new T.ShaderMaterial({vertexShader:vertex,fragmentShader:seaShader,uniforms:uni,defines:{WATER:1}}));
 water.position.set(0,SEA,-70);scene.add(water);
 const rim=new T.DirectionalLight(night?0x85bbff:0xfff0d1,night?.35:.24);
 rim.position.set(-5,5,8);scene.add(rim);
 return {
   update(cam,p,t){uni.time.value=t;sky.position.copy(cam.position);
     const x=Math.round(p.x*2)/2,z=Math.round((p.z-6)*2)/2;
     sun.position.set(x+(level===1?-25:26),level===1?18:25,z-21);
     sun.target.position.set(x,1,z);
   },
   dispose(){coast.dispose();tex.dispose();sun.shadow.dispose()}
 }
}

