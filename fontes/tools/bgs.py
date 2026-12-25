# lámina: una escena por fondo (o por fondo+opciones con 'all')
import sys,base64,io,json
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
out=sys.argv[1];only=sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2] else None;W=int(sys.argv[3]) if len(sys.argv)>3 else 640;cols=int(sys.argv[4]) if len(sys.argv)>4 else 2
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();errs=[]
    pg.on('console',lambda m:errs.append(m.text[:200]) if m.type=='error' and 'version.json' not in m.text and 'TUNNEL' not in m.text else None);pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/out/index.html');pg.wait_for_timeout(900)
    r=pg.evaluate("""only=>{const g={};for(const id in SC){const s=SC[id].set;if(!s||!s.bg)continue;const k=Object.keys(s).filter(k=>!['cam','cast','props','camW','width','st'].includes(k)).sort().map(k=>k+':'+s[k]).join(' ');(g[k]=g[k]||[]).push(id)}
      const pick=only?only:Object.values(g).map(a=>a[0]);
      return{g:Object.fromEntries(Object.entries(g).map(([k,a])=>[k,a.length+' '+a[0]])),im:pick.map(q=>{const [id,a]=q.split('@');const s=SC[id];const cv=document.createElement('canvas');cv.width=960;cv.height=540;const pr=ctx;ctx=cv.getContext('2d');act=+(a||0);scenery=s.set;T=3;try{drawScenery(s.set)}catch(e){console.error(id+' '+e.message)}ctx=pr;return[id+' '+s.set.bg,cv.toDataURL('image/jpeg',.92)]})}}""",only)
    if not only:print(json.dumps(r['g'],indent=0,ensure_ascii=False))
    h=W*9//16;n=len(r['im']);c=Image.new('RGB',(W*cols,h*((n+cols-1)//cols)));d=ImageDraw.Draw(c)
    for i,(t,u) in enumerate(r['im']):
        x,y=(i%cols)*W,(i//cols)*h;c.paste(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).resize((W,h),Image.LANCZOS),(x,y))
        if not only or len(only)>4:d.text((x+4,y+4),t,fill='white')
    c.save(out);print(errs,c.size);b.close()
