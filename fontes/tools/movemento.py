# tira de fotogramas: andar, cantar e poses do xogo
import base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();e=[];pg.on('pageerror',lambda x:e.append(str(x)));pg.goto('file:///home/claude/out/index.html');pg.wait_for_timeout(900)
    u=pg.evaluate("""()=>{const w=150,k=1.55,cv=document.createElement('canvas');cv.width=w*12;cv.height=1200;const c=cv.getContext('2d');c.fillStyle='#cdb08a';c.fillRect(0,0,cv.width,1200);const p0=ctx,T0=T;ctx=c;const at=(i,j,f)=>{c.save();c.translate(i*w+60,j*300+285);c.scale(k,k);f();c.restore()};
     for(let i=0;i<12;i++){T=i*.35;at(i,0,()=>fig(0,0,'scarpia',{pose:'run',ph:i*Math.PI/6}));at(i,1,()=>fig(0,0,'tosca',{pose:'run',ph:i*Math.PI/6}));at(i,2,()=>fig(0,0,'mario',{pose:'sing'}))}
     T=2;['stand','sing','plead','bow','aim','lamp','crouch','fallen'].forEach((q,i)=>at(i*1.5,3,()=>fig(0,0,i%2?'tosca':'mario',{pose:q,view:q==='bow'?'frente':undefined})));ctx=p0;T=T0;return cv.toDataURL()}""")
    Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB').save('/home/claude/shots/mov.png');print(e);b.close()
