from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':420,'height':800},device_scale_factor=2)
    pg.goto('file:///home/claude/out/index.html');pg.wait_for_timeout(900)
    print(pg.evaluate("""()=>{const o=[];for(const id of ['cm_mica','tv_brindisi','lu_carta','vb_seguidillas','mb_duo','ot_vela','nr_casta','hf_barcarola','ai_celeste','a1s7','a1s2']){const s=SC[id].set;ctx=MAINCTX;scenery=s;let t=performance.now();drawScenery(s);MAINCTX.getImageData(0,0,1,1);const a=performance.now()-t;t=performance.now();for(let i=0;i<20;i++){T+=.016;drawScenery(s)}MAINCTX.getImageData(0,0,1,1);o.push(id+' build '+a.toFixed(0)+' frame '+((performance.now()-t)/20).toFixed(1)+' px '+(([...DK.LC.values()].reduce((q,e)=>q+e.c.width*e.c.height,0))/1e6).toFixed(1)+'M')}return o.join('\\n')}"""));b.close()
