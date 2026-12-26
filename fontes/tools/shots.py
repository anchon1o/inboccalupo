import sys
from playwright.sync_api import sync_playwright
out=sys.argv[1] if len(sys.argv)>1 else '/home/claude/shots'
W=int(sys.argv[2]) if len(sys.argv)>2 else 420
H=int(sys.argv[3]) if len(sys.argv)>3 else 800
steps=[('start',"showStart()"),('home',"showHome()"),('opmenu',"setOpera('aida');showOpMenu('aida')"),
 ('char',"showChar('aida_radames')"),
 ('back',"setOpera('aida');startAct('aida_radames',0)"),
 ('scene',"(function(){setOpera('carmen');startAct('carmenR',0);sIdx=ROUTES['carmenR'][0].indexOf('cm_hab');showCard()})()"),
 ('scene_play',"(function(){const b=document.querySelector('#panel .cta');if(b)b.click()})()"),
 ('ach',"showAch()"),('set',"showSettings()")]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=1)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('ibl_nv','2026.12.26.1')");pg.goto('file:///home/claude/out/index.html');pg.wait_for_timeout(1200)
    for n,js in steps:
        try:pg.evaluate(js)
        except Exception as e:print(n,'ERR',str(e)[:200])
        pg.wait_for_timeout(1500)
        pg.screenshot(path=f'{out}/{n}.png',full_page=False)
    print('errs',errs[:5]);b.close()
