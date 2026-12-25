import sys,json
from playwright.sync_api import sync_playwright
sets=json.loads(sys.argv[1]);out=sys.argv[2]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':600})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text[:200]) if m.type=='error' and 'version.json' not in m.text and 'TUNNEL' not in m.text else None)
    pg.goto('file:///home/claude/out/index.html');pg.wait_for_timeout(900)
    urls=pg.evaluate("""sets=>sets.map(s=>{const cv=document.createElement('canvas');cv.width=960;cv.height=540;const prev=ctx;ctx=cv.getContext('2d');scenery=s;T=s.T||3;try{drawScenery(s)}catch(e){console.error(e.message)}ctx=prev;return cv.toDataURL('image/png')})""",sets)
    import base64,io
    from PIL import Image
    ims=[Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))) for u in urls]
    c=Image.new('RGB',(960,540*len(ims)))
    for i,im in enumerate(ims):c.paste(im,(0,540*i))
    c=c.resize((480,270*len(ims)));c.save(out);print(errs)
    b.close()
