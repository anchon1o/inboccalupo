import sys,json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto('file:///home/claude/out/index.html');pg.wait_for_timeout(900)
    r=pg.evaluate(sys.argv[1]);print(r if isinstance(r,str) else json.dumps(r,ensure_ascii=False));b.close()
