# figuras en grande: saída "id vista xesto;…"
import sys,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
out,it=sys.argv[1],sys.argv[2]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();e=[];pg.on('pageerror',lambda x:e.append(str(x)));pg.goto('file:///home/claude/out/index.html');pg.wait_for_timeout(900)
    u=pg.evaluate("""L=>{L=L.split(';').map(x=>x.split(' '));const w=380,h=700,n=Math.min(5,L.length),cv=document.createElement('canvas');cv.width=w*n;cv.height=h*Math.ceil(L.length/n);const c=cv.getContext('2d');c.fillStyle='#cdb08a';c.fillRect(0,0,cv.width,cv.height);L.forEach(([id,v,x],i)=>VX.draw(c,VX.BY[id],w*(i%n)+165,h*(1+(i/n|0))-25,1.08,v,{walking:x==='anda',ph:1.3,act:null,actT:0,face:1,xesto:x}));return cv.toDataURL()}""",it)
    Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB').save(out);print(e);b.close()
