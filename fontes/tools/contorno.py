# contorno case invisible: a liña colle a cor de cada peza; algo máis marcada na pel (cara e mans) para que se lea en pequeno
def contorno(v):
    def r(a,b):
        nonlocal v
        assert a in v,'MISS '+a[:60];v=v.replace(a,b,1)
    r("const OL='#2b1c1a';","""const OL='rgba(62,34,36,.34)',_tc={};let _sk='';
/* ton da liña: a cor da peza, máis escura e virada a violeta; nas pezas negras, algo máis clara para que se lea */
function ton(f,k=.44){if(typeof f!=='string')return'rgba(60,34,40,.4)';const q=f+k;if(_tc[q])return _tc[q];let a;if(f[0]==='#'){const h=f.length===4?f.slice(1).replace(/./g,'$&$&'):f.slice(1);const n=parseInt(h,16);a=[n>>16&255,n>>8&255,n&255]}else a=(f.match(/[\\d.]+/g)||[60,34,40]).map(Number);const l=a[0]*.3+a[1]*.59+a[2]*.11;const o=l<44?[a[0]+26,a[1]+24,a[2]+32]:[a[0]*(1-k),a[1]*(1-k*1.12),a[2]*(1-k*.86)];return _tc[q]='rgb('+o.map(v=>Math.max(0,Math.min(255,Math.round(v)))).join(',')+')'}
""")
    r("g.lineWidth=(lw||4)*LS;g.strokeStyle=OL;","g.lineWidth=(lw||4)*LS*.36;g.strokeStyle=ton(fill,fill===_sk?.4:.28);")
    r("g.strokeStyle=k?col:OL;g.lineWidth=ws[i]+(k?0:8*LS);","g.strokeStyle=k?col:ton(col,.3);g.lineWidth=ws[i]+(k?0:2.4*LS);")
    r("g.lineWidth=(o.lw||1)*OW;g.strokeStyle=o.lc||OL;","const pel=fill===_sk;g.lineWidth=(o.lw||1)*OW*(pel?.56:.42);g.strokeStyle=o.lc||ton(fill,pel?.42:.3);")
    r("g.fillStyle=OL;for(const[x,y,r]of L){g.beginPath();g.arc(x,y,r+OW*.55","g.fillStyle=ton(c,.36);for(const[x,y,r]of L){g.beginPath();g.arc(x,y,r+OW*.2")
    r("function drawFig(F,X,GYb,sc,view,st){","function drawFig(F,X,GYb,sc,view,st){_sk=F.skin;")
    r("return{draw,","return{ton,OB,draw,")
    return v
def decorado(s):
    a="ctx.lineWidth=lw;ctx.strokeStyle=lc;";assert s.count(a)==1
    return s.replace(a,"ctx.lineWidth=lw*.55;ctx.strokeStyle=lc===OLB?(fill?VX.ton(fill,.3):'rgba(60,34,40,.5)'):lc;")
