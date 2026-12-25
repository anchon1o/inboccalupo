import sys,json
from playwright.sync_api import sync_playwright
ops=sys.argv[1].split(',')
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':900,'height':900})
    errs=[];pg.on('pageerror',lambda e:errs.append('PAGE '+str(e)))
    pg.on('console',lambda m:errs.append('CON '+m.text[:300]) if m.type=='error' else None)
    pg.goto('file:///home/claude/out/index.html');pg.wait_for_timeout(900)
    stat=pg.evaluate("""ops=>{const bad=[];for(const o of ops){const X=OPX[o];if(!X){bad.push('noOPX '+o);continue}
      for(const r of OPERAS[o]){if(!ROUTES[r])bad.push('noroute '+r);if(!CH[r])bad.push('noCH '+r)}
      for(const r in X.routes)ROUTES[r].forEach((l,a)=>l.forEach(e=>{const id=typeof e==='string'?e:e.id;const s=SC[id];if(!s){bad.push('nosc '+id);return}
        const st=s.set;if(st&&st.bg&&!BG[st.bg])bad.push('nobg '+id+' '+st.bg);(st&&st.cast||[]).forEach(c=>{if(!VX.MAP[c[0]]&&!VX.BY[c[0]])bad.push('nocast '+id+' '+c[0])})}))}
      return bad}""",ops)
    print('STATIC',stat)
    roles=pg.evaluate("ops=>ops.flatMap(o=>OPERAS[o].filter(r=>ROUTES[r]).map(r=>[o,r,ROUTES[r].length,ROUTES[r].map(l=>l.length)]))",ops)
    for o,r,na,lens in roles:
        for a in range(na):
            pg.evaluate(f"setOpera('{o}');startAct('{r}',{a})");pg.wait_for_timeout(120)
            for k in range(lens[a]):
                pg.evaluate(f"()=>{{if(typeof stopCur==='function')stopCur();act={a};who='{r}';sIdx={k};showCard()}}")
                pg.wait_for_timeout(90)
                pg.evaluate("()=>{const b=document.querySelector('#panel .cta');if(b)b.click()}")
                pg.wait_for_timeout(260)
    print('ROLES',len(roles))
    print('ERRS',len(errs));[print(' ',e) for e in errs[:15]]
    b.close()
