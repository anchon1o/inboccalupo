import sys
from playwright.sync_api import sync_playwright
ops=sys.argv[1].split(',')
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page()
    pg.goto('file:///home/claude/out/index.html');pg.wait_for_timeout(800)
    r=pg.evaluate("""ops=>{const out=[];for(const o of ops){const X=OPX[o],tab=X.table||[];for(const role in X.routes){ROUTES[role].forEach((list,a)=>{const need=NEED[list[0]]||[],t=tab[Math.min(a,tab.length-1)]||[];
      need.forEach(k=>{if(!t.includes(k))out.push(['notOnTable',role,a,k]);if(!PROPN[k])out.push(['noName',k]);
        if(!list.some(s=>USE[role+':'+s]&&USE[role+':'+s].k===k))out.push(['neverUsed',role,a,k])});
      list.forEach(s=>{const u=USE[role+':'+s];if(u&&!need.includes(u.k))out.push(['useNotNeeded',role,a,s,u.k])})})}
      for(const k in USE){const [r,s]=k.split(':');if(OPERAS[o].includes(r)&&!(ROUTES[r]||[]).some(l=>l.includes(s)))out.push(['useUnreachable',r,s])}}return out}""",ops)
    print('PROPS',r);b.close()
