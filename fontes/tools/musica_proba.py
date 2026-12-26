"""Comproba a música tal como soa no xogo: rende cada peza sen altofalante e mide picos, voces e sincronía."""
import sys,json
from playwright.sync_api import sync_playwright
JS=r"""async()=>{const R=[];for(const k of Object.keys(MUS)){const m=MUS[k],dur=Math.min(m.d,40),sr=22050;
const viv=AC,mst=master;const o=new OfflineAudioContext(2,Math.ceil(dur*sr),sr);AC=o;for(const f in TW)delete TW[f];MUSR=null;MUSN=null;
const M=musMonta(k,o.destination);M.bus.gain.value=1;let np=0;for(const x of M.n){if(x[0]>dur)break;const c=M.ch[x[4]];np++;'xta'.includes(c.f)?musGolpe(c.F,c.f,x[0],x[2],x[3]/127):musToca(c.F,c.f,x[0],x[1],x[2],x[3])}
const t=performance.now(),b=await o.startRendering(),el=performance.now()-t;AC=viv;master=mst;for(const f in TW)delete TW[f];MUSR=null;MUSN=null;
const L=b.getChannelData(0),D=b.getChannelData(1);let pk=0,sq=0,clip=0;for(let i=0;i<L.length;i++){const a=Math.max(Math.abs(L[i]),Math.abs(D[i]));if(a>pk)pk=a;if(a>1)clip++;sq+=L[i]*L[i]}
// polifonía
const ev=[];M.n.forEach(x=>{ev.push([x[0],1],[x[0]+x[1],-1])});ev.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let c=0,mx=0;for(const e of ev){c+=e[1];mx=Math.max(mx,c)}
// croma: cada nota da voz ten que oírse (Goertzel na súa frecuencia fronte ás veciñas)
let ok=0,tot=0;const goe=(fr,a,n)=>{const w=2*Math.PI*fr/sr,q=2*Math.cos(w);let s1=0,s2=0;for(let i=0;i<n;i++){const s0=(L[a+i]+D[a+i])*(.5-.5*Math.cos(2*Math.PI*i/n))+q*s1-s2;s2=s1;s1=s0}return Math.sqrt(Math.max(0,s1*s1+s2*s2-q*s1*s2))};
for(const x of M.n){if('xta'.includes(M.ch[x[4]].f)||x[1]<.3||x[2]<45||x[0]+x[1]>dur)continue;if(tot>150)break;const a=Math.floor((x[0]+.08)*sr),n=Math.floor(Math.min(x[1]-.08,.3)*sr),f=440*Math.pow(2,(x[2]-69)/12);if(a+n>L.length)continue;tot++;if(goe(f,a,n)>1.2*Math.max(goe(f*1.0293,a,n),goe(f/1.0293,a,n)))ok++}
R.push([k,+pk.toFixed(2),+(20*Math.log10(Math.sqrt(sq/L.length))).toFixed(1),mx,np,ok+'/'+tot,Math.round(el)+'ms',clip])}return R}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']);pg=b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)))
    pg.goto('file:///home/claude/out/index.html');pg.wait_for_timeout(1200);pg.evaluate("ac()")
    RR=pg.evaluate(JS)
    for r in RR:print(*r)
    if '--garda' in sys.argv:
        f='/home/claude/tools/musica_niveis.json'
        try:v=json.load(open(f))
        except Exception:v={}
        json.dump({r[0]:round(min(2.4,max(.6,v.get(r[0],1)*10**((-23-r[2])/20))),2) for r in RR},open(f,'w'))
    print('ERR',er);b.close()
