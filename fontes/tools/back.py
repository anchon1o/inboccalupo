import sys,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
out=sys.argv[1];sid=sys.argv[2];cams=[int(a) for a in sys.argv[3].split(',')]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':960,'height':800});errs=[]
    pg.on('console',lambda m:errs.append(m.text[:300]) if m.type=='error' and 'version.json' not in m.text and 'TUNNEL' not in m.text else None);pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/out/index.html');pg.wait_for_timeout(900)
    r=pg.evaluate("""([id,cams])=>{const s=SC[id],g=s.game;return{info:JSON.stringify({set:s.set,camW:g.camW,bg:g.bg,hot:g.hot.map(h=>[h.id,h.prop,h.x])}).slice(0,1500),im:cams.map(cam=>{const cv=document.createElement('canvas');cv.width=960;cv.height=540;const pr=ctx;ctx=cv.getContext('2d');T=3;const bg=g.bg||(s.set&&s.set.bg)||'backstage';bgDraw(bg,cam,{camW:g.camW});ctx.save();ctx.translate(-cam,0);for(const h of g.hot)if(h.prop)prop(h.prop,h.x,{});ctx.restore();ctx=pr;return cv.toDataURL('image/jpeg',.92)})}}""",[sid,cams])
    print(r['info']);c=Image.new('RGB',(1280,360*((len(cams)+1)//2)))
    for i,u in enumerate(r['im']):c.paste(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).resize((640,360)),((i%2)*640,(i//2)*360))
    c.save(out);print(errs);b.close()
