import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':int(sys.argv[2]),'height':int(sys.argv[3])})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script("try{localStorage.setItem(\"ibl_nv\",\"2026.12.25.2\")}catch(e){}");pg.goto("file:///home/claude/out/index.html");pg.wait_for_timeout(1000)
    pg.evaluate(sys.argv[4]);pg.wait_for_timeout(1500)
    if len(sys.argv)>5: pg.evaluate(sys.argv[5]);pg.wait_for_timeout(600)
    pg.screenshot(path=sys.argv[1],full_page=True);print(errs[:3])
