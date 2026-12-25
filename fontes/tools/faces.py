# lámina de personaxes: modo(face|body) saída ids|all cols [vista]
import sys,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
mode,out,ids,cols=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4])
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();errs=[]
    pg.on('console',lambda m:errs.append(m.text[:200]) if m.type=='error' and 'version.json' not in m.text and 'TUNNEL' not in m.text else None);pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/out/index.html');pg.wait_for_timeout(900)
    print(pg.evaluate("Object.keys(VX).join(' ')+' | '+Object.keys(VX.BY||{}).length"))
    r=pg.evaluate("""([mode,ids])=>{const L=ids==='all'?Object.keys(VX.BY):ids.split(',');return L.map(id=>{const F=VX.BY[id];const w=mode==='face'?460:300,h=mode==='face'?250:420;const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');c.fillStyle='#cdb08a';c.fillRect(0,0,w,h);
      const st={walking:false,ph:0,act:'idle',actT:0,face:1};const H=F.h||1;
      if(mode==='face'){VX.draw(c,F,120,640*H+20-0,1.05,'perfil',st);VX.draw(c,F,335,640*H+20,1.05,'frente',st)}else{VX.draw(c,F,85,400,.62,'perfil',st);VX.draw(c,F,215,400,.62,'frente',st)}
      c.fillStyle='#000';c.font='11px sans-serif';c.fillText(id,3,11);return cv.toDataURL('image/png')})}""",[mode,ids])
    ims=[Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))) for u in r];w,h=ims[0].size
    c=Image.new('RGB',(w*cols,h*((len(ims)+cols-1)//cols)))
    for i,m in enumerate(ims):c.paste(m,((i%cols)*w,(i//cols)*h))
    c.save(out);print(errs,c.size,len(ims));b.close()
