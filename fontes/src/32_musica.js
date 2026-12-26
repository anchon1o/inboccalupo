/* ---------- música de partitura: tódalas voces co mesmo reloxo ----------
   MUS[k]={d,v:[[familia,ganancia,pan,notas]]}: cada voz ten a súa propia canle (filtro, volume, posición) e cada nota
   o seu propio oscilador, así ningunha corta a outra; os tempos veñen todos da mesma partitura (tools/musica.py). */
Object.assign(MUSIC_CUES,Object.fromEntries(Object.entries(MUSO).map(([s,x])=>[s,x.k])));
Object.assign(MUSIC_CUES,{tv_fin:'tv_fin',tv_annina2:'tv_annina2',tv_annina1:'tv_preludio',tv_bow_v:'tv_brindisi',tv_bow_a:'tv_brindisi',tv_bow_g:'tv_brindisi',
fn_perdono_c:'fn_perdono',fn_bow_f:'fn_obertura',fn_bow_s:'fn_obertura',fn_bow_c:'fn_obertura',fn_bow_k:'fn_obertura',fn_bow_h:'fn_obertura',
dg_bow_g:'dg_champagne',dg_bow_l:'dg_champagne',dg_bow_a:'dg_champagne',dg_bow_e:'dg_champagne',dg_bow_z:'dg_champagne',
zf_bow_t:'zf_marcha',zf_bow_p:'zf_papagena',zf_bow_g:'zf_vogel',zf_bow_r:'zf_marcha',zf_bow_s:'zf_hallen',
cm_bow_c:'cm_cuadrilla',cm_bow_j:'cm_cuadrilla',cm_bow_e:'cm_toreador',cm_bow_m:'cm_cuadrilla',
rg_cuarteto:'rg_cuarteto',rg_madd:'rg_cuarteto',rg_saco:'rg_donna',rg_bow_r:'rg_donna',rg_bow_g:'rg_donna',rg_bow_d:'rg_donna',
bb_alonso:'bb_alonso',fs_morte:'fs_soldados'});
for(const i of'b w i m h f v'.split(' '))MUSIC_CUES['vq_bow_'+i]='vq_cabalgata';for(const i of'd e b f x m p'.split(' '))MUSIC_CUES['di_bow_'+i]='di_lamento';for(const i of'n z l s p'.split(' '))MUSIC_CUES['pp_bow_'+i]='pp_fond';
Object.assign(MUSIC_CUES,{di_adeus:'di_adeus',di_adeus_d:'di_adeus',di_wings:'di_lamento',vq_ira:'vq_cabalgata',vq_refuxio:'vq_cabalgata',pp_xefe:'pp_preludio',pp_so:'pp_fond'});
{const F={fr:'fr_pourmoname',tr:'tr_yunque',ai:'ai_triunfo',hf:'hf_barcarola',bb:'bb_obertura',fs:'fs_soldados',fm:'fm_chacun',nb:'nb_vapensiero',nr:'nr_casta',rj:'rj_mab',el:'el_furtiva'};
Object.keys(SC).forEach(i=>{const m=/^([a-z]+)_bow/.exec(i);if(m&&F[m[1]]&&!MUSIC_CUES[i])MUSIC_CUES[i]=F[m[1]]})}
const MUSB={};Object.keys(MUS).forEach(k=>{const p=k.split('_')[0];(MUSB[p]=MUSB[p]||[]).push(k)});
function musNotas(s){const b=atob(s),o=[];let p=0,t=0;const vi=()=>{let n=0,h=0,c;do{c=b.charCodeAt(p++);n|=(c&127)<<h;h+=7}while(c&128);return n};
while(p<b.length){t+=vi();const d=vi();o.push([t/100,d/100,b.charCodeAt(p++),b.charCodeAt(p++)])}return o}
function musVoz(k){const v=MUS[k].v.find(v=>v[0][0]==='V');return v?musNotas(v[3]):[]}
/* timbres: harmónicos, ataque, soltura e corte do filtro de cada familia; pd = apágase soa (corda percutida ou pinzada) */
const TIM={p:{h:[1,.5,.28,.16,.1,.05,.03],a:.005,r:.22,c:3200,g:.2,pd:1.7},h:{h:[1,.38,.2,.08,.04],a:.004,r:.3,c:2600,g:.2,pd:.9},
s:{h:[1,.55,.42,.3,.22,.17,.12,.09,.06,.04],a:.055,r:.16,c:2300,g:.12,vb:4},c:{h:[1,.5,.3,.14,.06],a:.08,r:.18,c:1500,g:.13,vb:5},
w:{h:[1,.32,.1,.03],a:.035,r:.1,c:3600,g:.14,vb:4},r:{h:[1,.18,.55,.12,.28,.08,.12],a:.03,r:.1,c:2400,g:.11},
b:{h:[1,.8,.6,.42,.28,.16,.08],a:.035,r:.13,c:1700,g:.12},g:{h:[1,.6,0,.35,0,0,0,.18],a:.03,r:.09,c:2600,g:.11},
v:{h:[1,.62,.4,.2,.12,.06],a:.05,r:.12,c:2100,g:.17,vb:6}};
const TW={};function musOnda(f){if(!TW[f]){const h=TIM[f].h,re=new Float32Array(h.length+1),im=new Float32Array(h.length+1);h.forEach((x,i)=>im[i+1]=x);TW[f]=AC.createPeriodicWave(re,im)}return TW[f]}
let MUSR=null;function musSala(){if(MUSR)return MUSR;const n=Math.floor(AC.sampleRate*1.5),b=AC.createBuffer(2,n,AC.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0;for(let i=0;i<n;i++){const k=i/n;l+=((Math.random()*2-1)-l)*(.75-.6*k);d[i]=l*Math.pow(1-k,3.2)}}return MUSR=b}
let MUSN=null;function musRuido(){if(!MUSN){const n=AC.sampleRate,b=AC.createBuffer(1,n,n),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;MUSN=b}return MUSN}
function musGolpe(ch,f,t,n,v){const g=AC.createGain();g.connect(ch);
if(f==='t'){const o=AC.createOscillator(),fr=440*Math.pow(2,(n-69)/12);o.frequency.setValueAtTime(fr*1.12,t);o.frequency.exponentialRampToValueAtTime(fr,t+.06);g.gain.setValueAtTime(.4*v,t);g.gain.exponentialRampToValueAtTime(.001,t+.6);o.connect(g);o.start(t);o.stop(t+.62);return}
if(f==='a'){[1,2.76,5.4].forEach((m,i)=>{const o=AC.createOscillator(),q=AC.createGain();o.frequency.value=1180*m;q.gain.setValueAtTime(.16*v/(i+1),t);q.gain.exponentialRampToValueAtTime(.0008,t+.35/(1+i*.6));o.connect(q);q.connect(g);o.start(t);o.stop(t+.4)});return}
if(n===80||n===81){const o=AC.createOscillator();o.frequency.value=4300;g.gain.setValueAtTime(.05*v,t);g.gain.exponentialRampToValueAtTime(.0005,t+.3);o.connect(g);o.start(t);o.stop(t+.32);return}
const s=AC.createBufferSource(),q=AC.createBiquadFilter(),gr=n<37,pl=n===49||n===57||n===55||n===51||n===59,l=pl?.7:gr?.28:.13;s.buffer=musRuido();q.type=gr?'lowpass':pl?'highpass':'bandpass';q.frequency.value=gr?140:pl?4200:1700;g.gain.setValueAtTime((gr?.9:pl?.12:.28)*v,t);g.gain.exponentialRampToValueAtTime(.0008,t+l);s.connect(q);q.connect(g);s.start(t,Math.random()*.2);s.stop(t+l+.02)}
function musToca(ch,f,t,d,n,v,on){const T=TIM[f],fr=440*Math.pow(2,(n-69)/12),o=AC.createOscillator(),g=AC.createGain(),pk=T.g*Math.pow(v/127,1.25)*(n>84?.75:n<45?1.25:1),a=Math.min(T.a,d*.4),fin=t+d;
o.setPeriodicWave(musOnda(f));o.frequency.value=fr;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+a);
if(T.pd)g.gain.setTargetAtTime(pk*.12,t+a,T.pd*(n>72?.55:n<48?1.2:.85)*.5);else if(d>.5)g.gain.setTargetAtTime(pk*.82,t+a,.3);
g.gain.setTargetAtTime(0,fin,T.r/3);
if(T.vb&&d>.45){const l=AC.createOscillator(),q=AC.createGain();l.frequency.value=5.1+(n%5)*.12;q.gain.setValueAtTime(0,t);q.gain.linearRampToValueAtTime(T.vb*1.6,t+.4);l.connect(q);q.connect(o.detune);l.start(t);l.stop(fin+T.r)}
o.connect(g);g.connect(ch);o.start(t);o.stop(fin+T.r*1.6);if(on)on.push(o)}
/* constrúe a mestura: canle por voz -> bus -> limitador, máis unha pouca sala */
function musMonta(k,saida,opt){const m=MUS[k],bus=AC.createGain(),lim=AC.createDynamicsCompressor(),sala=AC.createConvolver(),hm=AC.createGain();
lim.threshold.value=-14;lim.ratio.value=5;lim.attack.value=.006;lim.release.value=.22;lim.knee.value=10;sala.buffer=musSala();hm.gain.value=.16;
let sai=bus;if(opt&&opt.xordo){const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=520;f.Q.value=.4;bus.connect(f);sai=f}
sai.connect(lim);sai.connect(sala);sala.connect(hm);hm.connect(lim);lim.connect(saida);const pre=AC.createGain();pre.gain.value=m.g||1;pre.connect(bus);
const ch=m.v.map(v=>{const vo=v[0][0]==='V',f=vo?'v':v[0],F=AC.createBiquadFilter(),g=AC.createGain(),p=AC.createStereoPanner?AC.createStereoPanner():null;F.type='lowpass';F.frequency.value=f==='x'||f==='t'||f==='a'?9000:TIM[f].c;g.gain.value=v[1];if(!vo&&f!=='x'&&f!=='t'&&f!=='a')g.gain.value*=.9;
F.connect(g);if(p){p.pan.value=v[2];g.connect(p);p.connect(pre)}else g.connect(pre);return{f,vo,F,g,base:g.gain.value}});
if(!m.n)m.n=m.v.flatMap((v,i)=>musNotas(v[3]).map(x=>[x[0],x[1],x[2],x[3],i])).sort((a,b)=>a[0]-b[0]);
return{bus,lim,ch,n:m.n,d:m.d}}
{const cueV=Music.cue.bind(Music),stopV=Music.stop.bind(Music),pumpV=Music.pump.bind(Music);let R=null;
Music.cue=function(k,off=0,opt){opt=opt||{};if(!MUS[k]){if(R)Music.stop();return cueV(k,off)}
if(S.noMusic||S.mute){Music.stop();return}
if(opt.xordo&&R&&R.opt.xordo&&R.k===k)return;   // entre bastidores segue soando sen recomezar
Music.stop();if(!ac())return;const M=musMonta(k,master,opt),t0=AC.currentTime+.12;R={k,opt,off,t0:t0-off,M,i:0,niv:opt.niv||.5};
M.bus.gain.setValueAtTime(R.niv,AC.currentTime);const N=M.n;while(R.i<N.length&&N[R.i][0]<off){const x=N[R.i++],q=x[0]+x[1]-off;if(q>.15&&!'xta'.includes(M.ch[x[4]].f))musToca(M.ch[x[4]].F,M.ch[x[4]].f,t0,q,x[2],x[3])}   // notas que xa viñan soando
if(opt.solista)Music.voz(0);this.timer=setInterval(()=>this.pump(),90);this.pump()};
Music.pump=function(){if(!R)return pumpV();if(!AC)return;const N=R.M.n,h=AC.currentTime+.7-R.t0;
while(R.i<N.length&&N[R.i][0]<h){const x=N[R.i++],c=R.M.ch[x[4]],t=Math.max(R.t0+x[0],AC.currentTime+.005);if(R.t0+x[0]+x[1]<AC.currentTime)continue;'xta'.includes(c.f)?musGolpe(c.F,c.f,t,x[2],x[3]/127):musToca(c.F,c.f,t,x[1],x[2],x[3])}
const p=Music.pos();if(!R.fade&&p>R.M.d-2.2){R.fade=1;R.M.bus.gain.setTargetAtTime(0,AC.currentTime,.7)}
if(p>R.M.d+2.5){clearInterval(this.timer);this.timer=null}};
Music.stop=function(){if(R){const q=R;R=null;clearInterval(this.timer);this.timer=null;if(AC){q.M.bus.gain.cancelScheduledValues(AC.currentTime);q.M.bus.gain.setTargetAtTime(0,AC.currentTime,.14);setTimeout(()=>{try{q.M.bus.disconnect();q.M.lim.disconnect();q.M.ch.forEach(c=>c.g.disconnect())}catch(e){}},1500)}}return stopV()};
Music.pos=()=>R&&AC?AC.currentTime-R.t0:null;Music.actual=()=>R&&R.k;
Music.nivel=n=>{if(R&&!R.fade){R.niv=n;R.M.bus.gain.setTargetAtTime(n,AC.currentTime,.35)}};
Music.voz=n=>{if(R)R.M.ch.forEach(c=>{if(c.vo)c.g.gain.setTargetAtTime(c.base*n,AC.currentTime,.12)})}}
/* os minixogos usan a partitura: a liña de canto é a voz de verdade e as pulsacións son as súas notas */
Object.entries(MUSO).forEach(([id,x])=>{const s=SC[id],g=s&&s.game;if(!g||g.t!==x.t)return;
if(x.t==='sing'){const mel=musVoz(x.k).filter(n=>n[0]>=x.o-.02&&n[0]<x.o+x.d).map(n=>[n[0]-x.o,n[2],n[1]]);if(!mel.length)return;s.game={...g,dur:x.d,pts:x.p,mid:{acc:x.k,off:x.o,mel,part:1}}}
else s.game={...g,seq:x.s,mid:x.k,off:x.o,part:1,fx:['mus0','mus1','mus2']}});
/* no ritmo, percusión sen altura: así non desafina coa orquestra */
{const G=(fr,q,l,v)=>()=>{const a=ac();if(!a||S.mute)return;const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain(),t=a.currentTime;s.buffer=musRuido();f.type='bandpass';f.frequency.value=fr;f.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+l);s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random()*.3);s.stop(t+l+.02)};
SFX.mus0=G(210,1.2,.12,.9);SFX.mus1=G(1100,2,.07,.6);SFX.mus2=G(4200,1.4,.09,.35)}
function melG(m,t){let k=m[0];for(const x of m){if(x[0]>t)break;k=x}return t>k[0]+k[2]+.18?.18:1}
/* reloxo do xogo = reloxo da música */
function musSincro(t,off){const p=Music.pos();if(p==null)return t;const d=p-off-t;return Math.abs(d)>.35?t+d:t+d*.2}
/* entre bastidores óese a función ao lonxe */
{const c0=Music.cue;Music.escena=function(sc){const id=sc.lib||sc.id,m=/^([a-z]+)_bs_/.exec(sc.id||'');if(m&&MUSB[m[1]]&&!sc.music&&!MUSIC_CUES[id]){const L=MUSB[m[1]],b=sc.id.replace(/_cue$/,'');let h=0;for(const c of b)h=(h*31+c.charCodeAt(0))>>>0;return c0.call(Music,L[h%L.length],0,{xordo:1,niv:.42})}
return c0.call(Music,sc.music||MUSIC_CUES[id],0)}}
/* créditos das partituras, en Axustes */
{const _ss=showSettings;showSettings=function(){_ss();const b=document.createElement('p');b.className='hintp';b.style.cssText='font-size:.72em;opacity:.75;margin:.6em 0 0';b.innerHTML=tr(['Partituras','Partituras','Partitures','Partiturak'])+': PDMX / MuseScore (CC0), <a href="https://www.mutopiaproject.org" target="_blank" rel="noopener" style="color:inherit">Mutopia Project</a>; «Ich lade gern mir Gäste ein»: Adriane C. Fox, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener" style="color:inherit">CC BY-SA 4.0</a> ('+tr(['fragmento adaptado','fragmento adaptado','fragment adaptat','zati egokitua'])+'); Tosca: Ampico 51387, Terry Smythe.';panel.appendChild(b)}}
