# lámina de xestos: saída ids  (cada fila: un personaxe en varias poses)
import sys,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
out,ids=sys.argv[1],sys.argv[2]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();e=[];pg.on('pageerror',lambda x:e.append(str(x)));pg.on('console',lambda m:e.append(m.text[:200]) if m.type=='error' and 'TUNNEL' not in m.text and 'version' not in m.text else None)
    pg.goto('file:///home/claude/out/index.html');pg.wait_for_timeout(900)
    u=pg.evaluate("""ids=>{ids=ids.split(',');const P=['repouso','mans','cadeira','canto','peito','suplica','ameaza','brinde','pranto','medo'],w=175,h=330,cv=document.createElement('canvas');cv.width=w*11;cv.height=h*ids.length;const c=cv.getContext('2d');c.fillStyle='#cdb08a';c.fillRect(0,0,cv.width,cv.height);
     ids.forEach((id,j)=>{const F=VX.BY[id],y=h*(j+1)-14;P.forEach((x,i)=>for(let z=0;z<1;z++)VX.draw(c,F,w*i+75,y,.5,j%2?'frente':'perfil',{walking:false,ph:0,act:null,actT:0,face:1,xesto:x}));VX.draw(c,F,w*10+75,y,.5,'perfil',{walking:true,ph:1.3,act:null,actT:0,face:1})});return cv.toDataURL()}""",ids)
    Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB').save(out);print(e);b.close()
