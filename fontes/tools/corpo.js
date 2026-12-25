/* ===== CORPO NOVO: mangas e pernas dunha peza, mans con dedos e xestos de escena =====
   tubo() debuxa brazos e pernas como unha soa forma curva con volume; os ángulos medran cara adiante. */
function eixo(P,r){const[S,E,W]=P,A=lp(S,E,1-r),C=lp(E,W,r),o=[];for(let i=0;i<5;i++)o.push(lp(S,A,i/5));for(let i=0;i<6;i++){const t=i/6;o.push(lp(lp(A,E,t),lp(E,C,t),t))}for(let i=0;i<=6;i++)o.push(lp(C,W,i/6));return o}
function anchos(W,t){for(let i=1;i<W.length;i++)if(t<=W[i][0]){const a=W[i-1],b=W[i],f=(t-a[0])/(b[0]-a[0]||1),s=f*f*(3-2*f);return a[1]+(b[1]-a[1])*s}return W[W.length-1][1]}
function tubo(P,W,k,col,o={}){const c=eixo(P,o.r||.34),n=c.length,ac=[0];for(let i=1;i<n;i++)ac.push(ac[i-1]+Math.hypot(c[i][0]-c[i-1][0],c[i][1]-c[i-1][1]));
 const N=[],H=[];for(let i=0;i<n;i++){const a=c[Math.max(0,i-1)],b=c[Math.min(n-1,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;N.push([(b[1]-a[1])/d,-(b[0]-a[0])/d]);H.push(anchos(W,ac[i]/ac[n-1])*k/2)}
 const m=n>>1,q=N[m][0]*-.75+N[m][1]*.66>0?1:-1,at=(i,f)=>[c[i][0]+N[i][0]*H[i]*f,c[i][1]+N[i][1]*H[i]*f],d0=[-N[0][1],N[0][0]],d1=[-N[n-1][1],N[n-1][0]],w0=H[0]*(o.cap==null?.85:o.cap),w1=H[n-1]*(o.fin==null?.12:o.fin);
 const path=()=>{g.moveTo(...at(0,-1));for(let i=1;i<n;i++)g.lineTo(...at(i,-1));const a=at(n-1,-1),b=at(n-1,1);g.bezierCurveTo(a[0]+d1[0]*w1*1.3,a[1]+d1[1]*w1*1.3,b[0]+d1[0]*w1*1.3,b[1]+d1[1]*w1*1.3,b[0],b[1]);for(let i=n-1;i>=0;i--)g.lineTo(...at(i,1));const e=at(0,1),f=at(0,-1);g.bezierCurveTo(e[0]-d0[0]*w0*1.3,e[1]-d0[1]*w0*1.3,f[0]-d0[0]*w0*1.3,f[1]-d0[1]*w0*1.3,f[0],f[1]);g.closePath()};
 if(o.somb){g.save();g.translate(-.07*o.somb,.05*o.somb);g.fillStyle='rgba(30,12,40,.17)';g.beginPath();path();g.fill();g.restore()}
 g.fillStyle=col;g.beginPath();path();g.fill();g.save();g.beginPath();path();g.clip();
 const tira=(f0,f1,s)=>{g.fillStyle=s;g.beginPath();for(let i=0;i<n;i++)g[i?'lineTo':'moveTo'](...at(i,f0*q));for(let i=n-1;i>=0;i--)g.lineTo(...at(i,f1*q));g.closePath();g.fill()};
 const dk=ton(col,.5);g.globalAlpha=.16;tira(1.1,.05,dk);g.globalAlpha=.2;tira(1.1,.38,dk);g.globalAlpha=.24;tira(1.1,.68,dk);g.globalAlpha=lum(hexa(col))<45?.1:.16;tira(-.2,-.78,'#fff4dc');g.globalAlpha=1;
 if(o.dobra&&LS>.2){g.strokeStyle=ton(col,.34);g.lineCap='round';g.lineWidth=k*.028;for(const[t,a,b,e]of o.dobra){const i=Math.round(t*(n-1)),j=Math.max(0,Math.min(n-1,i+(e||1)));const p=at(i,a),r=at(j,b),h=lp(p,r,.5);g.beginPath();g.moveTo(...p);g.quadraticCurveTo(h[0]+d1[0]*k*.03,h[1]+d1[1]*k*.03,...r);g.stroke()}}
 g.restore();const i0=o.ini==null?2:o.ini;g.strokeStyle=ton(col,o.t||.36);g.lineWidth=(o.lw||1.7)*LS;g.lineJoin=g.lineCap='round';for(const s of[-1,1]){g.beginPath();for(let i=i0;i<n;i++)g[i>i0?'lineTo':'moveTo'](...at(i,s));g.stroke()}
 if(o.fin!==0){g.beginPath();const a=at(n-1,-1),b=at(n-1,1);g.moveTo(...a);g.bezierCurveTo(a[0]+d1[0]*w1*1.3,a[1]+d1[1]*w1*1.3,b[0]+d1[0]*w1*1.3,b[1]+d1[1]*w1*1.3,b[0],b[1]);g.stroke()}
 return{c,H,N}}
const hexa=c=>{if(!c||c[0]==='#')return c;const m=c.match(/[\d.]+/g);return m?'#'+m.slice(0,3).map(v=>Math.round(+v).toString(16).padStart(2,'0')).join(''):'#555555'};
/* anel: puño, galón ou vira arredor da manga entre as fraccións a e b do antebrazo */
function anel(E,W,a,b,w,k,col){tubo([lp(E,W,a),lp(E,W,(a+b)/2),lp(E,W,b)],[[0,w],[1,w*1.04]],k,col,{cap:.12,ini:0,fin:.14})}
/* man: palma e dedos nunha soa silueta. at = pulso, dir = dirección da man, s = lado do polgar */
const MANS={relax:[[[-.075,.15],[-.07,.27],[-.03,.35]],[[-.025,.16],[-.015,.29],[.03,.375]],[[.025,.16],[.04,.285],[.08,.36]],[[.07,.14],[.09,.25],[.115,.31]],[[.075,.03],[.15,.11],[.155,.21]]],
 aberta:[[[-.08,.13],[-.15,.22],[-.2,.29]],[[-.03,.16],[-.06,.28],[-.08,.38]],[[.025,.16],[.035,.29],[.04,.39]],[[.075,.14],[.115,.25],[.14,.34]],[[.07,.03],[.18,.07],[.25,.12]]],
 plana:[[[-.075,.14],[-.08,.25],[-.075,.32]],[[-.025,.16],[-.028,.29],[-.025,.38]],[[.025,.16],[.026,.29],[.028,.385]],[[.072,.14],[.078,.26],[.075,.345]],[[.07,.03],[.15,.1],[.18,.17]]],
 punho:[[[-.075,.12],[-.08,.19],[-.03,.2]],[[-.025,.13],[-.03,.215],[.02,.22]],[[.025,.13],[.03,.215],[.06,.21]],[[.07,.12],[.085,.185],[.09,.17]],[[.08,.03],[.13,.1],[.03,.15]]],
 apunta:[[[-.075,.12],[-.08,.19],[-.03,.2]],[[-.025,.13],[-.03,.215],[.02,.21]],[[.025,.13],[.03,.205],[.05,.2]],[[.07,.13],[.078,.27],[.08,.42]],[[.075,.03],[.14,.09],[.1,.17]]]};
function man(at,ang,col,u,s,pose,dirt){const D=MANS[pose]||MANS.relax,L=ton(col,.42),wd=.074*u;g.save();g.translate(...at);g.rotate(ang);g.scale(s,1);g.lineCap=g.lineJoin='round';
 const palma=()=>{g.beginPath();g.moveTo(-.085*u,-.09*u);g.quadraticCurveTo(-.125*u,.05*u,-.11*u,.15*u);g.quadraticCurveTo(0,.21*u,.105*u,.15*u);g.quadraticCurveTo(.13*u,.03*u,.085*u,-.09*u);g.closePath()};
 const dedo=(d,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(d[0][0]*u,d[0][1]*u);g.quadraticCurveTo(d[1][0]*u,d[1][1]*u,d[2][0]*u,d[2][1]*u);g.stroke()};
 const e=2.6*LS;D.forEach((d,i)=>dedo(d,wd*(i===4?1.1:1)+e,L));g.strokeStyle=L;g.lineWidth=e;palma();g.stroke();g.fillStyle=col;palma();g.fill();D.forEach((d,i)=>dedo(d,wd*(i===4?1.1:1),col));
 if(LS>.24){g.globalAlpha=.55;g.strokeStyle=L;g.lineWidth=Math.max(.8*LS,.014*u);for(let i=0;i<3;i++){const a=lp(D[i][0],D[i+1][0],.5),b=lp(D[i][2],D[i+1][2],.5);g.beginPath();g.moveTo(a[0]*u,(a[1]+.03)*u);g.lineTo(lp(a,b,.72)[0]*u,lp(a,b,.72)[1]*u);g.stroke()}g.globalAlpha=1}
 g.save();palma();g.clip();g.fillStyle=ton(col,.4);g.globalAlpha=.16;g.fillRect(-.2*u,-.1*u,.13*u,.35*u);g.restore();
 if(dirt){g.beginPath();SEED=5;blobPath(0,.08*u,.06*u,6,.4);g.fillStyle='rgba(80,60,30,.4)';g.fill()}g.restore()}
/* brazo completo: ombro S, cóbado E, pulso W */
function brazo(F,I,S,E,W,u,Bs,o){const P=I.P,C=I.C,dk=o.dark?-.16:0,t=c=>dk?shade(c,dk):c,k=u*Bs,skin=t(F.skin),som=o.dark?0:u,b=[[.47,.95,.25,1],[.57,.95,.35,1]];
 const dir=Math.atan2(W[1]-E[1],W[0]-E[0])-Math.PI/2,nu=I.slv===F.skin,curta=P.shirt&&P.shirt.corta&&!C;
 const pel=()=>{tubo([S,E,W],[[0,.38],[.16,.4],[.38,.33],[.52,.28],[.64,.31],[.92,.2],[1,.19]],k,skin,{somb:som,fin:0});if(I.dirt){g.save();g.globalAlpha=.3;tubo([lp(E,W,.15),lp(E,W,.5),lp(E,W,.85)],[[0,.1],[.5,.18],[1,.08]],k,'#6a5030',{lw:.01});g.restore()}};
 const maoz=()=>{if(o.ob)obxecto(o.ob,W,dir,u);man(W,dir+(o.mu||0),skin,u*1.06,o.s||1,o.man,I.dirt)};
 if(nu){pel();maoz();return}
 const col=t(I.slv);
 if(curta){pel();maoz();tubo([S,lp(S,E,.34),lp(S,E,.66)],[[0,.42],[.4,.47],[1,.46]],k,col,{fin:.2,ini:2});return}
 if(P.robe){const cai=P.robe.obi?.82:.36,wc=P.robe.obi?.4:.36;maoz();/* manga caída pola gravidade */
  const T0=lp(S,E,.7),hx=W[0]-E[0],pn=()=>{g.moveTo(...lp(S,E,.45));g.lineTo(E[0],E[1]+.1*u);g.quadraticCurveTo(E[0]+hx*.2,E[1]+cai*u*1.02,lp(E,W,.35)[0],lp(E,W,.35)[1]+cai*u*1.05);g.quadraticCurveTo(lp(E,W,.8)[0],lp(E,W,.8)[1]+cai*u*1.12,W[0]+.02*u,W[1]+cai*u*.86);g.quadraticCurveTo(W[0]+.1*u,W[1]+.2*u,W[0],W[1]-.08*u);g.lineTo(...T0);g.closePath()};
  if(Math.abs(hx)>.25*u){shape(pn,col,ton(hexa(col),.2),()=>{g.beginPath();g.ellipse(lp(E,W,.3)[0],lp(E,W,.3)[1]+cai*u*.95,Math.abs(hx)*.75,cai*u*.45,0,0,7);g.fill()});tubo([S,E,W],[[0,.42],[.45,.4],[1,.34]],k,col,{somb:som,fin:.1,dobra:b})}
  else tubo([S,E,W],[[0,.42],[.4,.4],[.72,.46],[1,P.robe.obi?.74:.58]],k,col,{somb:som,fin:.22,dobra:b});
  if(P.robe.trim&&typeof P.robe.trim==='string'&&!P.robe.obi)anel(E,W,.94,1.0,Math.abs(hx)>.25*u?.36:.57,k,t(P.robe.trim));return}
 const frouxa=!C&&!P.dress&&P.shirt,vol=P.shirt&&P.shirt.vol&&(!C||C.t==='frac');maoz();
 const w=P.dress?[[0,.38],[.13,.42],[.36,.35],[.54,.3],[1,.225]]:frouxa?[[0,.4],[.2,.44],[.5,.4],[.72,.45],[.86,.42],[.95,.27],[1,.26]]:[[0,.42],[.18,.44],[.5,.365],[.62,.36],[1,.31]];
 if(C&&P.shirt&&C.t!=='militar'&&!vol)anel(E,W,.9,1.04,.27,k,t(P.shirt.c));
 if(vol){const p=lp(E,W,.99),c=t(P.shirt.vol);g.save();g.translate(...p);g.rotate(dir);for(let j=0;j<2;j++){const r=(j?.17:.22)*u,y=(j?-.05:.03)*u;shape(()=>{g.moveTo(-.1*u,y-.1*u);for(let i=0;i<=4;i++){const x=-r+i*r/2;g.quadraticCurveTo(x-r*.22,y+.15*u,x+r*.02,y+.1*u-(i%2)*.03*u)}g.lineTo(.1*u,y-.1*u);g.closePath()},j?c:shade(hexa(c),-.08))}g.restore()}
 tubo([S,E,lp(E,W,C?.95:vol?.93:1)],w,k,col,{somb:som,fin:.12,dobra:b});
 if(frouxa&&!vol)anel(E,W,.93,1.01,.25,k,col);
 if(C&&(C.t==='largo'||C.t==='frac'||C.t==='corto'))anel(E,W,.72,.94,.385,k,shade(hexa(col),lum(hexa(col))<45?.09:-.12));
 if(C&&C.t==='militar'){anel(E,W,.74,.95,.365,k,t(C.c2||'#e2bc5c'))}
 if(P.dress&&P.dress.trim)anel(E,W,.93,1.0,.245,k,t(P.dress.trim));
 if(P.dress&&P.dress.puff)tubo([S,lp(S,E,.2),lp(S,E,.42)],[[0,.46],[.5,.62],[1,.4]],k,t(P.dress.c),{somb:som,fin:.15,ini:1,dobra:[[.7,-.3,-.5,4],[.7,.3,.5,4]]});
 if(P.overlay){g.save();g.globalAlpha=.55;tubo([S,E,lp(E,W,.6)],[[0,.5],[.6,.62],[1,.72]],k,'#ffffff',{fin:.2});g.restore()}
 if(C&&C.t==='militar'&&!o.dark)charreteira(S[0]+(o.ch||0)*u,S[1]-.15*u,.3*u,o.chs||-1)}
/* ---- xestos: [ombro, cóbado, escorzo do antebrazo, xiro da man] de perfil; [ombro, antebrazo, escorzo, xiro] de fronte ---- */
const XE={repouso:{n:[-.02,.26,1,0,'relax'],f:[.1,.3,1,0,'relax'],F:[[.13,.02,1,0,'relax'],[.13,.02,1,0,'relax']]},
 mans:{n:[.08,1.18,.66,.25,'plana'],f:[.16,1.12,.68,.2,'plana'],F:[[.24,-1.12,.86,.1,'plana'],[.24,-1.05,.86,.1,'plana']]},
 canto:{n:[1.02,.62,1,-.35,'aberta'],f:[.5,.7,1,-.2,'aberta'],F:[[.85,1.75,1,-.3,'aberta'],[.6,1.3,1,-.2,'aberta']]},
 canto2:{n:[.42,.85,1,-.25,'aberta'],f:[1.3,.55,1,-.4,'aberta'],F:[[.55,1.25,1,-.2,'aberta'],[.95,2.0,1,-.4,'aberta']]},
 peito:{n:[.1,2.2,.74,.75,'plana'],f:[.75,.6,1,-.3,'aberta'],F:[[.42,-2.15,.8,-.1,'plana'],[.6,1.3,1,-.2,'aberta']]},
 suplica:{n:[.95,.55,1,-.3,'aberta'],f:[1.15,.5,1,-.35,'aberta'],F:[[.4,.75,.8,-.2,'aberta'],[.4,.75,.8,-.2,'aberta']]},
 ameaza:{n:[1.35,.16,1,0,'apunta'],f:[-.35,.95,.9,0,'punho'],F:[[1.2,1.5,1,0,'apunta'],[.6,-.62,.9,0,'punho']]},
 cadeira:{n:[-.55,1.18,.9,.5,'plana'],f:[.12,.35,1,0,'relax'],F:[[.68,-.68,.98,.2,'plana'],[.13,.04,1,0,'relax']]},
 brinde:{n:[1.45,.85,1,-.2,'punho'],f:[-.3,.8,.9,.2,'plana'],F:[[.9,2.5,1,0,'punho'],[.62,-.62,.95,.2,'plana']]},
 medo:{n:[.62,1.75,.85,-.3,'aberta'],f:[.85,1.5,.9,-.35,'aberta'],F:[[.5,2.6,.75,-.3,'aberta'],[.5,2.6,.75,-.3,'aberta']]},
 pranto:{n:[.5,2.25,.92,.35,'plana'],f:[.12,1.15,.66,.2,'plana'],F:[[.5,-2.65,.92,0,'plana'],[.24,-1.1,.86,0,'plana']]},
 reverencia:{n:[.3,1.3,.7,.3,'plana'],f:[-.65,.25,1,0,'aberta'],F:[[.3,-1.25,.85,0,'plana'],[.55,.7,1,0,'aberta']]},
 arma:{n:[.5,1.0,1,0,'punho'],f:[.85,.66,1,0,'punho'],F:[[.4,-1.2,.8,0,'punho'],[.3,-1.3,.8,0,'punho']]},
 farol:{n:[.02,.72,1,-.5,'punho'],f:[-.05,.3,1,0,'relax'],F:[[.3,.4,.8,0,'punho'],[.13,.02,1,0,'relax']]},
 caido:{n:[-.22,.12,1,0,'relax'],f:[.12,1.25,.7,.2,'plana'],F:[[.7,.8,1,0,'relax'],[.4,.3,1,0,'relax']]}};
const XC={rabia:['ameaza','cadeira','canto','ameaza'],pena:['peito','suplica','pranto','canto2'],medo:['medo','suplica','peito'],alegre:['canto','brinde','canto2','cadeira'],'':['canto','peito','canto2','suplica','canto']};
const mixX=(a,b,t)=>[0,1,2,3].map(i=>a[i]+(b[i]-a[i])*t).concat(t<.5?a[4]:b[4]);
function xesto(F,st){const tt=typeof T==='number'?T:0,sd=hsh(raiz(F.id||F.role||'x')),fe=F.sex==='f',ps=st.pose||(st.act==='sing'?'sing':st.act==='bow'?'bow':'stand'),ex=F.expr||'';let A,B,t=1;
 const quieto=ex==='pena'?'mans':ex==='rabia'?'cadeira':ex==='medo'?'medo':(F.p.dress&&!F.p.robe)?['mans','mans','repouso','cadeira'][sd%4]:F.p.robe?(sd%3?'mans':'repouso'):['repouso','repouso','cadeira','repouso','mans'][sd%5];
 if(ps==='sing'){const L=XC[ex]||XC[''],q=(tt+sd%7)/3.6,i=Math.floor(q),f=Math.min(1,(q-i)*3.6/.8);A=XE[L[(i+sd+L.length*9-1)%L.length]];B=XE[L[(i+sd)%L.length]];t=f*f*(3-2*f);if(st.actT<.34&&st.act==='sing'){A=XE[quieto];t=Math.min(1,st.actT*3)}}
 else B=XE[{plead:'suplica',bow:'reverencia',aim:'arma',lamp:'farol',fallen:'caido'}[ps]||(st.xesto)||quieto]||XE.repouso;
 A=A||B;const O=F.obx&&!st.xesto?OB[F.obx]:null,cant=ps==='sing';OBS=cant?1:0;if(O&&ps!=='aim'&&ps!=='lamp'&&O.r){const h=SX[cant?O.c:O.r],q=XE.repouso,fa=cant?0:1;const N={n:[...h[0],0,'punho'],f:O.f?[...O.f,.1,O.fo?'punho':'plana']:null,F:[[...h[1],0,'punho'],O.F2?[...O.F2,.1,O.fo?'punho':'plana']:null]};const u_=x=>({n:N.n,f:N.f||(fa?q.f:x.f),F:[N.F[0],N.F[1]||(fa?q.F[1]:x.F[1])]});A=u_(A);B=u_(B)}
 const r=Math.sin(tt*1.25+sd%6)*.022,c=ps==='sing'?Math.sin(tt*2.1+sd)*.05:0,m=(a,b,s)=>{const o=mixX(a,b,t);o[0]+=r+c*s;o[1]+=r*1.4+c*1.3*s;return o};
 const X=suave(F.id||F.role,{n:m(A.n,B.n,1),f:m(A.f,B.f,-1),F:[m(A.F[0],B.F[0],1),m(A.F[1],B.F[1],-1)]});return O?Object.assign({},X,{ob:F.obx,fo:O.fo,f2:!!O.f}):X}
/* paso suave dun xesto ao seguinte: cada personaxe lembra onde tiña os brazos no fotograma anterior */
const _xs={};function suave(id,X){const t=performance.now(),o=_xs[id],d=o?(t-o.t)/1000:9;if(o&&d<.002)return o.X;let R=X;if(d<.3){const k=1-Math.exp(-7*d),e=(a,b)=>[0,1,2,3].map(i=>a[i]+(b[i]-a[i])*k).concat(Math.abs(b[1]-a[1])>.5?a[4]:b[4]);R={n:e(o.X.n,X.n),f:e(o.X.f,X.f),F:[e(o.X.F[0],X.F[0]),e(o.X.F[1],X.F[1])]}}_xs[id]={t,X:R};return R}
const L1=.9,L2=.8;
function brazoPerfil(F,I,sh,u,Bs,near,walking,ph,tA,X){let x=near?X.n:X.f;const q=ph+(near?Math.PI:0);
 if(walking&&(near?X.ob:X.f2)){x=[...x];x[0]+=.05*Math.sin(q*2);x[1]+=.04*Math.sin(q*2+.6)}else if(walking){const s=Math.sin(q);x=[.42*s-.03,.38+.3*Math.max(0,Math.sin(q-.35))+.06*s,1,.12*Math.sin(q-.8),'relax']}
 const a=x[0]-tA,b=a+x[1],S=near?sh:[sh[0]+.1*u,sh[1]+.02*u],E=[S[0]+Math.sin(a)*L1*u,S[1]+Math.cos(a)*L1*u],W=[E[0]+Math.sin(b)*L2*u*x[2],E[1]+Math.cos(b)*L2*u*x[2]];
 brazo(F,I,S,E,W,u,Bs,{dark:!near,mu:-x[3],man:x[4],s:1,ch:-.04,ob:near?X.ob:X.fo})}
function brazoFronte(F,I,S,sd,u,Bs,X){const x=X.F[sd>0?0:1],a=x[0],b=x[1],E=[S[0]+sd*Math.sin(a)*L1*u,S[1]+Math.cos(a)*L1*u],W=[E[0]+sd*Math.sin(b)*L2*u*x[2],E[1]+Math.cos(b)*L2*u*x[2]];
 brazo(F,I,S,E,W,u,Bs,{dark:sd<0,mu:-sd*x[3],man:x[4],s:b<-.4?sd:-sd,ch:sd*.02,chs:sd,ob:sd>0?X.ob:X.fo});if(I.C&&I.C.t==='militar'&&sd<0)charreteira(S[0]-.02*u,S[1]-.15*u,.3*u,-1)}
/* ---- pernas ---- */
const PER={calza:[[0,.8],[.2,.74],[.5,.5],[.62,.49],[.8,.42],[1,.36]],pel:[[0,.62],[.3,.56],[.5,.4],[.64,.42],[.92,.26],[1,.25]]};
function bota(F,k,a,u,Bl,c,alta,W0){const A=lp(k,a,alta?.06:.6),M=lp(A,a,.5);tubo([A,M,lp(k,a,.97)],alta?[[0,.56],[.35,.52],[1,.42]]:[[0,.46],[1,.42]],u*Bl,c,{cap:.12,ini:0,fin:0});if(alta)anel(k,a,.03,.17,.585,u*Bl,shade(hexa(c),lum(hexa(c))<45?.12:.14))}
function pernaPerfil(F,I,L,hip,u,Bl,dark){const P=I.P,Lg=P.legs||{t:'pantalon',c:F.skin},t=c=>dark?shade(c,-.17):c,k=add(hip,L.k),a=add(hip,L.a),H=[hip[0]-.02*u,hip[1]-.12*u],Ft=P.feet||{t:'descalzo'},bare=Ft.t==='descalzo',bt=Ft.t==='botas'||Ft.t==='botines',U=u*Bl,dob=[[.5,.95,.3,1],[.45,-.95,-.4,1]];
 const fc=bare?F.skin:Ft.c;
 if(!I.skirt){if(Lg.t==='calzon'){tubo([H,k,lp(k,a,.97)],[[0,.6],[.5,.42],[.66,.44],[1,.28]],U,t(Lg.c2||F.skin),{fin:0});tubo([H,lp(H,k,.6),lp(k,a,.13)],[[0,.8],[.35,.8],[.8,.62],[1,.5]],U,t(Lg.c),{fin:.12,ini:3,dobra:[[.8,.9,.3,2],[.85,-.9,-.3,2]]});anel(k,a,.09,.18,.5,U,shade(hexa(t(Lg.c)),-.2))}
  else if(Lg.t==='roto'){tubo([H,k,lp(k,a,.97)],PER.pel,U,t(F.skin),{fin:0});const e=lp(k,a,.5);tubo([H,k,e],[[0,.8],[.5,.56],[1,.55]],U,t(Lg.c),{fin:0,ini:3,dobra:dob});g.fillStyle=t(Lg.c);SEED=7;for(let i=0;i<4;i++){const x=e[0]+(-.27+i*.135)*U;g.beginPath();g.moveTo(x,e[1]-.04*u);g.lineTo(x+.06*U,e[1]+(.1+rnd()*.1)*u);g.lineTo(x+.14*U,e[1]-.04*u);g.fill()}}
  else if(Lg.t==='nu')tubo([H,k,lp(k,a,.97)],PER.pel,U,t(F.skin),{fin:0,ini:3});
  else tubo([H,k,lp(k,a,bt?.95:1)],PER.calza,U,t(Lg.c),{ini:3,fin:.05,dobra:dob})}
 if(bt&&!I.skirt)bota(F,k,a,u,Bl,t(Ft.c),Ft.t==='botas');else if(!bt&&!I.skirt&&Lg.t==='roto')tubo([lp(k,a,.7),lp(k,a,.85),a],[[0,.3],[1,.26]],U,t(F.skin),{cap:0,ini:0,fin:0});
 shoe(a,L.fang,t(fc),u,bare,I.skirt?.34*u:bt?.42*U:.3*U)}
function pernasFronte(F,I,lx,hip,thigh,u,Bl){const P=I.P,Lg=P.legs||{t:'pantalon',c:F.skin},Ft=P.feet||{t:'descalzo'},bt=Ft.t==='botas'||Ft.t==='botines',U=u*Bl,top=hip[1]-.16*u,ky=hip[1]+thigh,ay=-.24*u,cr=hip[1]+.4*u,cal=Lg.t==='calzon',nu=Lg.t==='nu',rot_=Lg.t==='roto'||nu;
 const K=i=>[lx[i]*1.04,ky],A=i=>[lx[i]*1.08,ay];
 if(cal||rot_)[0,1].forEach(i=>tubo([[lx[i],hip[1]],K(i),A(i)],cal?[[0,.6],[.5,.42],[.66,.44],[1,.28]]:PER.pel,U,cal?(Lg.c2||F.skin):F.skin,{fin:0}));
 if(nu){if(bt)[0,1].forEach(i=>bota(F,K(i),A(i),u,Bl,i?Ft.c:shade(Ft.c,-.12),Ft.t==='botas'));return}
 const yb=cal?ky+.16*u:rot_?ky+.5*u:ay,wt=.56*U,wk=cal?.3*U:.25*U,wb=cal?.25*U:rot_?.27*U:.185*U;
 const pt=()=>{g.moveTo(-wt,top);g.lineTo(wt,top);for(const s of[1,-1]){const xk=s*Math.abs(lx[1])*1.04,xb=s*Math.abs(lx[1])*(cal?1.05:1.08);const o=()=>{g.bezierCurveTo(s*(wt+.05*U),hip[1]+.35*u,xk+s*(wk+.02*U),ky-.35*u,xk+s*wk,ky);g.quadraticCurveTo(xk+s*(wk-.01*U),lp([0,ky],[0,yb],.5)[1],xb+s*wb,yb)},bai=()=>{if(rot_){for(let i=1;i<=4;i++){const x=xb+s*wb-s*wb*2*i/4;g.lineTo(x+s*wb*.25,yb+(i%2?.12:.05)*u);g.lineTo(x,yb-.02*u)}}else g.quadraticCurveTo(xb,yb+.05*u,xb-s*wb,yb)};
   if(s>0){o();bai();g.quadraticCurveTo(xk-s*wk*1.0,ky+.1*u,xk-s*wk*.95,ky-.1*u);g.quadraticCurveTo(.04*u,cr+.3*u,0,cr)}
   else{g.quadraticCurveTo(-.04*u,cr+.3*u,xk+wk*.95,ky-.1*u);g.quadraticCurveTo(xk+wk,ky+.1*u,xb+wb,yb);if(rot_){for(let i=1;i<=4;i++){const x=xb+wb-wb*2*i/4;g.lineTo(x+wb*.25,yb+(i%2?.12:.05)*u);g.lineTo(x,yb-.02*u)}}else g.quadraticCurveTo(xb,yb+.05*u,xb-wb,yb);g.quadraticCurveTo(xk-wk+.01*U,lp([0,ky],[0,yb],.5)[1],xk-wk,ky);g.bezierCurveTo(xk-wk-.02*U,ky-.35*u,-wt-.05*U,hip[1]+.35*u,-wt,top)}}g.closePath()};
 const c=Lg.c,dk=ton(hexa(c),.5);shape(pt,c);pattern(pt,()=>{for(const i of[0,1]){const x=lx[i]*1.05;for(const[f,al]of[[-.02,.13],[-.1,.17],[-.18,.2]]){g.globalAlpha=al;g.fillStyle=dk;g.beginPath();g.moveTo(x-.5*U,top);g.lineTo(x+f*U-.04*U,top);g.quadraticCurveTo(x+f*U+.03*U,ky,x+f*U*.9,yb+.2*u);g.lineTo(x-.32*U,yb+.2*u);g.closePath();g.fill()}g.globalAlpha=lum(hexa(c))<45?.08:.15;g.fillStyle='#fff4dc';g.beginPath();g.moveTo(x+.04*U,top);g.lineTo(x+.18*U,top);g.lineTo(x+.14*U,yb);g.lineTo(x+.05*U,yb);g.closePath();g.fill()}
  g.globalAlpha=1;g.strokeStyle=ton(hexa(c),.36);g.lineWidth=.028*u;g.lineCap='round';const l=(a,b,q,d,e,f)=>{g.beginPath();g.moveTo(a*u,b*u);g.quadraticCurveTo(q*u,d*u,e*u,f*u);g.stroke()},h=hip[1]/u,kk=ky/u;l(0,h-.1,.012,h+.2,0,h+.4);l(.04,h+.4,.1,h+.36,.17,h+.27);l(-.04,h+.4,-.1,h+.36,-.17,h+.27);if(!cal)for(const s of[-1,1]){const x=Math.abs(lx[1])*1.05/u*s;l(x-.2*Bl,kk+.02,x-.06,kk+.08,x+.04,kk+.03);l(x+.21*Bl,kk-.08,x+.1,kk-.01,x+.02,kk-.03)}});
 if(cal)[0,1].forEach(i=>anel(K(i),A(i),.1,.19,.5,U,shade(hexa(c),-.2)));
 if(bt)[0,1].forEach(i=>bota(F,K(i),A(i),u,Bl,i?Ft.c:shade(Ft.c,-.12),Ft.t==='botas'))}
/* faldrín plisado (Exipto, Roma) */
function faldrin(c,x,w0,w1,y0,y1,u,tr){const p=()=>{g.moveTo(x-w0,y0);g.lineTo(x+w0,y0);g.lineTo(x+w1,y1);g.quadraticCurveTo(x,y1+.07*u,x-w1,y1);g.closePath()};shape(p,c);pattern(p,()=>{const n=9;for(let i=0;i<n;i++){const a=x-w0+2*w0*i/n,b=x-w1+2*w1*i/n;g.fillStyle=ton(hexa(c),.4);g.globalAlpha=i<4?.3:.17;g.beginPath();g.moveTo(a,y0);g.lineTo(a+w0*.1,y0);g.lineTo(b+w1*.12,y1+.1*u);g.lineTo(b,y1+.1*u);g.fill()}g.globalAlpha=1;if(tr){g.fillStyle=tr;g.fillRect(x-w1*1.2,y1-.1*u,w1*2.4,.2*u)}})}
function cinto(x0,x1,y,u,prof){g.fillStyle='#4a2f22';shape(()=>g.rect(x0,y-.13*u,x1-x0,.14*u),'#4a2f22');const x=prof?x1-.16*u:(x0+x1)/2;shape(()=>g.rect(x-.08*u,y-.145*u,.16*u,.17*u),'#d8b04a');g.fillStyle='#4a2f22';g.fillRect(x-.04*u,y-.1*u,.08*u,.08*u)}
function pescozo(a,b,u,col){tubo([a,lp(a,b,.5),b],[[0,.46],[.35,.36],[1,.35]],u,col,{cap:.1,ini:4,fin:0,t:.3})}
/* casaca de perfil: unha soa peza que cobre o costado */
function casacaPerfil(P,C,u,B,hem,sway){const c=C.c,cp=()=>{g.moveTo(-.16*u,-2.29*u);g.quadraticCurveTo(-.37*u*B,-2.23*u,-.43*u*B,-1.95*u);g.bezierCurveTo(-.6*u*B,-1.1*u,-.42*u*B,-.5*u,-.6*u*B-sway*.4,hem*.4);g.lineTo(-.76*u*B-sway,hem);g.quadraticCurveTo(-.2*u*B,hem+.06*u,.24*u*B+sway*.4,hem*.96);g.quadraticCurveTo(.4*u*B,hem*.3,.36*u*B,-.5*u);g.quadraticCurveTo(.46*u*B,-1.3*u,.36*u*B,-1.75*u);g.quadraticCurveTo(.3*u,-2.1*u,.13*u,-2.29*u);g.closePath()};
 shape(cp,c);pattern(cp,()=>{const dk=ton(hexa(c),.5);for(const[f,al]of[[0,.12],[-.16,.16],[-.3,.18]]){g.globalAlpha=al;g.fillStyle=dk;g.beginPath();g.moveTo(-1.5*u,-2.4*u);g.lineTo((f-.02)*u*B,-2.4*u);g.bezierCurveTo((f-.14)*u*B,-1.2*u,(f-.02)*u*B,-.4*u,(f-.2)*u*B-sway*.6,hem+.1*u);g.lineTo(-1.5*u,hem+.1*u);g.closePath();g.fill()}g.globalAlpha=1;if(C.t==='pintor')blobs(['#c94a4a','#4a7ac9','#d9b44a','#4a9a5a','#7a5a9a'],-u*B,.4*u,-1.8*u,hem,26,.11*u,11)});
 if(hem>u)pregues(cp,-.02*u,-2.3*u,.34*u*B,-.72*u*B-sway,.22*u*B,hem,4,2);
 g.strokeStyle=ton(hexa(c),.36);g.lineWidth=.03*u;g.lineCap='round';g.beginPath();g.moveTo(-.3*u*B,-.42*u);g.quadraticCurveTo(0,-.34*u,.3*u*B,-.44*u);g.stroke();
 shape(()=>{g.moveTo(.04*u,-2.3*u);g.lineTo(.2*u,-2.26*u);g.quadraticCurveTo(.4*u*B,-1.95*u,.38*u*B,-1.35*u);g.lineTo(.2*u*B,-1.72*u);g.lineTo(.27*u*B,-1.8*u);g.lineTo(.1*u,-1.95*u);g.closePath()},shade(hexa(c),lum(hexa(c))<45?.1:.08))}
