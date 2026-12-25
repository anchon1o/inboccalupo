import sys,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
ids=sys.argv[1].split(',');out=sys.argv[2]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page()
    errs=[];pg.on('console',lambda m:errs.append(m.text[:200]) if m.type=='error' and 'version.json' not in m.text and 'TUNNEL' not in m.text else None)
    pg.goto('file:///home/claude/out/index.html');pg.wait_for_timeout(900)
    urls=pg.evaluate("""ids=>ids.map(id=>{const [sid,a]=id.split('@');const s=SC[sid];const cv=document.createElement('canvas');cv.width=960;cv.height=540;const prev=ctx;ctx=cv.getContext('2d');act=+(a||0);scenery=s.set;T=3;try{drawScenery(s.set)}catch(e){console.error(sid+' '+e.message)}ctx=prev;return cv.toDataURL('image/png')})""",ids)
    ims=[Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))) for u in urls]
    cols=2;rows=(len(ims)+1)//2;c=Image.new('RGB',(960*cols,540*rows),'white')
    for i,im in enumerate(ims):c.paste(im,((i%cols)*960,(i//cols)*540))
    c=c.resize((c.width//2,c.height//2));c.save(out);print(errs)
    b.close()
