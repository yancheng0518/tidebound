import concurrent.futures as cf, requests, json, pathlib, hashlib, sys
def get(url):
    r=requests.get(url,timeout=45,headers={'User-Agent':'Tidebound/1.0 (personal local game development)'})
    r.raise_for_status()
    return r.content
def fetch(name):
    try:
        f=pathlib.Path("production",name+".json")
        if not f.exists(): f.write_bytes(get("https://api.polyhaven.com/files/"+name))
        a=json.loads(f.read_bytes())
        print(name, list(a.keys()),flush=True)
        if 'hdri' in a:
            print(list(a["hdri"]["2k"].keys()), list(a.get("tonemapped",{})),flush=True)
            if name.startswith("kloofendal"):
                entry=a["hdri"]["2k"]["hdr"]
                save(entry)
        else:
            for kind in ["Diffuse","nor_gl"]:
                save(a[kind]["1k"]["jpg"])
    except Exception as e: print(name,e,flush=True)
def save(entry):
    dest=pathlib.Path("assets",entry["url"].split("/")[-1])
    if not dest.exists():
        data=get(entry["url"])
        assert hashlib.md5(data).hexdigest()==entry['md5']
        dest.write_bytes(data)
    print(dest, dest.stat().st_size,flush=True)
with cf.ThreadPoolExecutor(max_workers=6) as ex: list(ex.map(fetch,sys.argv[1:]))

