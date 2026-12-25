import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page()
    pg.goto('file:///home/claude/out/index.html');pg.wait_for_timeout(800)
    print(pg.evaluate(sys.argv[1]));b.close()
