"""No xogo de verdade: reloxo do minixogo fronte ao da música, voz calada mentres canta a persoa, e se a liña se pode seguir."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);pg=b.new_page(viewport=dict(width=900,height=420));er=[];pg.on('pageerror',lambda e:er.append(str(e)))
    pg.goto('file:///home/claude/out/index.html');pg.wait_for_timeout(1200)
    print(pg.evaluate("""()=>{const o=[];for(const id in MUSO){const g=SC[id].game;if(g.t!=='sing')continue;const D=g.dur;let best=0;for(const la of[.15,.25,.35,.45]){let v=.35,vy=0,i=0,n=0;for(let t=0;t<D;t+=1/60){const h=contour(g.pts,D,t+la)>v+vy*.12;vy+=(h?2.4:-2.1)/60;vy-=vy*2.2/60;v+=vy/60;if(v<0){v=0;vy=Math.max(0,vy)}if(v>1){v=1;vy=Math.min(0,vy)}n++;if(Math.abs(v-contour(g.pts,D,t))<g.band)i++}best=Math.max(best,i/n)}o.push(id+' '+Math.round(best*100)+'% '+D+'s '+g.mid.mel.length+'n')}return o.join(' | ')}"""))
    for id in ['vq_cabalgata','vq_hojotoho','di_lamento','pp_fond','pp_fond_z','tv_brindisi']:
        r=pg.evaluate("""async id=>{ac();setOpera({tv:'traviata',cm:'carmen',dg:'giovanni',zf:'flauta',tr:'trovatore',rg:'rigoletto',ai:'aida',nr:'norma',vq:'valquiria',di:'dido',pp:'perlas'}[id.split('_')[0]]);who=SC[id].who;scenery=SC[id].set;Music.stop();
        const D=[],o=musSincro;musSincro=(t,f)=>{const q=Music.pos();if(q!=null)D.push(q-f-t);return o(t,f)};Music.escena(SC[id]);const a=Music.actual();await new Promise(r=>setTimeout(r,1500));startGame(SC[id]);await new Promise(r=>setTimeout(r,7000));musSincro=o;
        const m=D.slice(20).map(Math.abs);const k=Music.actual(),ps=Music.pos();stopCur();return [id,a,k,'pos',+ps.toFixed(2),'desfase máx',Math.max(...m).toFixed(3),'medio',(m.reduce((x,y)=>x+y,0)/m.length).toFixed(3),D.length].join(' ')}""",id);print(r)
    print(pg.evaluate("""async()=>{Music.stop();const L=Object.keys(SC).filter(i=>/^(tv|cm)_bs_.*1(_cue)?$/.test(i)).slice(0,4),o=[];for(const i of L){Music.escena(SC[i]);await new Promise(r=>setTimeout(r,500));o.push(i+':'+Music.actual()+'@'+Music.pos().toFixed(1))}S.noMusic=true;Music.escena(SC.cm_hab);o.push('sen música:'+Music.actual());S.noMusic=false;Music.escena(SC.a1s2);await new Promise(r=>setTimeout(r,300));o.push('tosca notas '+(Music.notes||[]).length);Music.escena(SC.lf_x||SC.bh_mimi);o.push('bh '+Music.actual()+' '+(Music.notes===null));return o.join(' | ')}"""))
    print('ERR',er);b.close()
