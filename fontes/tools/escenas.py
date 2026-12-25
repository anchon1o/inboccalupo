# escenas tal como se ven xogando (mode game, con obxectos): saída ids(papel@escena,…)
import sys,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
out,L=sys.argv[1],sys.argv[2].split(',')
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();e=[];pg.on('pageerror',lambda x:e.append(str(x)));pg.goto('file:///home/claude/out/index.html');pg.wait_for_timeout(900);ims=[]
    for q in L:
        u=pg.evaluate("""q=>{let r0=null;for(const o in OPERAS)for(const r of OPERAS[o])(ROUTES[r]||[]).forEach((l,a)=>l.forEach((e,i)=>{if(!r0&&(typeof e==='string'?e:e.id)===q)r0=[o,r,a,i]}));if(!r0)return null;setOpera(r0[0]);who=r0[1];act=r0[2];sIdx=r0[3];mode='game';const u=USE[who+':'+q];if(u){S.inv=S.inv||{};S.inv[who]=[u.k]}const sc=SC[q],st=sc.set,k=1.7,xs=(st.cast||[]).map(c=>c[1]-(st.cam||0)),mid=xs.length?(Math.min(...xs)+Math.max(...xs))/2:450;const cv=document.createElement('canvas');cv.width=900;cv.height=520;const p=ctx;ctx=cv.getContext('2d');ctx.setTransform(k,0,0,k,-(mid-265)*k,-165*k);scenery=st;T=4;speaking=(st.cast||[[0]])[0][0];drawScenery(st);speaking=null;ctx=p;return cv.toDataURL()}""",q)
        if not u:print('non',q);continue
        im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB');ims.append(im)
    n=2;c=Image.new('RGB',(900*n,520*((len(ims)+n-1)//n)))
    for i,m in enumerate(ims):c.paste(m,(i%n*900,i//n*520))
    c.save(out);print(e);b.close()
