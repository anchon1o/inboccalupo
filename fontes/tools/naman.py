# lámina de obxectos (saída) e validación do mapa escena->obxecto
import sys,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();e=[];pg.on('pageerror',lambda x:e.append(str(x)));pg.on('console',lambda m:e.append(m.text[:200]) if m.type=='error' and 'TUNNEL' not in m.text and 'version' not in m.text else None)
    pg.goto('file:///home/claude/out/index.html');pg.wait_for_timeout(900)
    print(pg.evaluate("""()=>{const bad=[];for(const s in OBXMAP){const sc=SC[s];if(!sc){bad.push('SC? '+s);continue}const c=((sc.set||{}).cast||[]).map(k=>k[0]);for(const r in OBXMAP[s]){const k=OBXMAP[s][r];if(k!=='-'&&!VX.OB[k])bad.push('OB? '+s+' '+k);if(!c.some(id=>id===r||id.slice(id.indexOf('_')+1).toLowerCase()===r))bad.push('papel? '+s+' '+r+' ['+c+']')}}for(const r in OBXPERM){if(!VX.MAP[r])bad.push('perm? '+r);if(OBXPERM[r]!=='-'&&!VX.OB[OBXPERM[r]])bad.push('permOB '+r)}for(const k in USE)if(!VX.OB[USE[k].k]&&!['salvo'].includes(USE[k].k))bad.push('use '+USE[k].k);return bad.join('\\n')}"""))
    u=pg.evaluate("""()=>{const L=Object.keys(VX.OB).filter(k=>VX.OB[k].r),w=190,h=350,n=10,R=Math.ceil(L.length/n),cv=document.createElement('canvas');cv.width=w*n;cv.height=h*R;const c=cv.getContext('2d');c.fillStyle='#cdb08a';c.fillRect(0,0,cv.width,cv.height);const ids=['traviata_violetta','rigoletto_duca','carmen1','figaro_figaro','butterfly_ciocio','scarpia-1','fledermaus_adele1','otello_cassio','faust_marguerite','cavalleria_alfio'];
     L.forEach((k,i)=>{const F=JSON.parse(JSON.stringify(VX.BY[ids[i%10]]));F.id='x'+i;F.obx=k;VX.draw(c,F,w*(i%n)+80,h*(1+(i/n|0))-14,.5,i%4===3?'frente':'perfil',{walking:false,ph:0,act:i%2?'sing':null,actT:1,face:1,pose:i%2?'sing':'stand'});c.fillStyle='#000';c.font='11px sans-serif';c.fillText(k+(i%2?' (canta)':''),w*(i%n)+4,h*(i/n|0)+12)});return cv.toDataURL()}""")
    Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB').save(sys.argv[1]);print(e);b.close()
