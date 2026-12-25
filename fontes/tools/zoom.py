# recorte ampliado: id@act x y w h
import sys,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
out=sys.argv[1];items=sys.argv[2].split(';')
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();errs=[]
    pg.on('console',lambda m:errs.append(m.text[:200]) if m.type=='error' and 'version.json' not in m.text and 'TUNNEL' not in m.text else None)
    pg.goto('file:///home/claude/out/index.html');pg.wait_for_timeout(900);ims=[]
    for it in items:
        i,x,y,w,h=it.split(' ')
        u=pg.evaluate("""([q,x,y,w,h])=>{const [id,a]=q.split('@');const s=SC[id].set,k=3;const cv=document.createElement('canvas');cv.width=w*k;cv.height=h*k;const pr=ctx;ctx=cv.getContext('2d');ctx.setTransform(k,0,0,k,-x*k,-y*k);act=+(a||0);scenery=s;T=3;drawScenery(s);ctx=pr;return cv.toDataURL()}""",[i,int(x),int(y),int(w),int(h)])
        im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB');ims.append(im.resize((im.width*600//im.height,600)))
    c=Image.new('RGB',(sum(i.width for i in ims),600));x=0
    for i in ims:c.paste(i,(x,0));x+=i.width
    c.save(out);print(errs,c.size);b.close()
