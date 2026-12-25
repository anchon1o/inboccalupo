from playwright.sync_api import sync_playwright
import base64
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto('file:///home/claude/out/index.html');pg.wait_for_timeout(900)
    pg.evaluate("""()=>{window._vt=0;performance.now=()=>_vt;const cv=document.createElement('canvas');cv.width=1080;cv.height=1000;const x=cv.getContext('2d');window._fr=i=>{_vt=1e5+i*50;T=i*.05;const p=ctx;ctx=x;const k=1.8;x.setTransform(k,0,0,k,-120*k,-10*k);act=0;const st=Object.assign({},SC.cm_hab.set,{cast:[]});scenery=st;drawScenery(st);fig(330,GY,'escamillo',{f:1,pose:'sing',s:1.5});fig(560,GY,'carmenR',{f:-1,pose:'sing',s:1.5});fig(60+i*4.2,GY+22,'micaela',{f:1,ph:i*.36,pose:'run',s:1.5});ctx=p;return cv.toDataURL('image/jpeg',.92)}}""")
    for i in range(170):open('/tmp/an/%03d.jpg'%i,'wb').write(base64.b64decode(pg.evaluate('_fr(%d)'%i).split(',')[1]))
    b.close()
