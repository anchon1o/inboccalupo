/* ===== Pasada estética: luz de escena, candilexas e po no foco ===== */
(function(){
const OUT={backstage:1,wings:1};
const MOTES=Array.from({length:34},(_,i)=>({x:Math.random(),y:Math.random(),s:.6+Math.random()*1.6,v:.012+Math.random()*.03,p:Math.random()*6.28}));
let VIG=null;
function vignette(){if(VIG)return VIG;const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 const r=g.createRadialGradient(W/2,H*.48,H*.32,W/2,H*.5,W*.62);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(1,'rgba(10,2,16,.27)');g.fillStyle=r;g.fillRect(0,0,W,H);
 const f=g.createLinearGradient(0,H-70,0,H);f.addColorStop(0,'rgba(255,190,90,0)');f.addColorStop(1,'rgba(255,190,90,.16)');g.fillStyle=f;g.fillRect(0,H-70,W,70);
 return VIG=c}
function overlay(sc){if(!sc||OUT[sc.bg]||IBL_FX.off)return;
 ctx.save();ctx.drawImage(vignette(),0,0,W,H);
 /* candilexas: fila de lámpadas cálidas ao pé da escena */
 ctx.globalCompositeOperation='lighter';
 for(let i=0;i<13;i++){const x=(i+.5)*W/13,fl=.85+.15*Math.sin(T*3+i*1.7);
  const g=ctx.createRadialGradient(x,H+4,0,x,H+4,46);g.addColorStop(0,`rgba(255,200,110,${.14*fl})`);g.addColorStop(1,'rgba(255,200,110,0)');ctx.fillStyle=g;ctx.fillRect(x-46,H-46,92,50)}
 /* po suspendido no foco */
 const cx=W*.5+Math.sin(T*.13)*W*.08;
 for(const m of MOTES){m.y-=m.v*.016;if(m.y<0)m.y=1;const y=m.y*H,x=cx+(m.x-.5)*(W*.18+y*.55)+Math.sin(T*.7+m.p)*6;
  const a=.10+.12*Math.sin(T*1.3+m.p);if(a<=0)continue;ctx.fillStyle=`rgba(255,236,190,${a})`;ctx.beginPath();ctx.arc(x,y,m.s,0,6.283);ctx.fill()}
 ctx.restore()}
window.IBL_FX={off:false};
try{IBL_FX.off=localStorage.getItem('ibl_fx')==='0'}catch(e){}
const _ds=drawScenery;drawScenery=function(sc,noCast){_ds(sc,noCast);if(!noCast)overlay(sc)};
const NEW=['otello','werther','hoffmann','verbena'];
new MutationObserver(()=>{document.querySelectorAll('.prod[data-p]:not(.nvk)').forEach(b=>{b.classList.add('nvk');if(NEW.includes(b.dataset.p))b.classList.add('nova')})}).observe(document.body,{childList:true,subtree:true});
/* Novidades: amósase unha vez por versión */
const NV={gl:['Novidades','<b>Decorados novos en todas as óperas.</b> Cada unha ten agora o seu lugar: vilas vascas, sicilianas, andaluzas, parisienses, alemás, suízas e rusas; palacios, castelos góticos, templos, tabernas, xardíns e bosques.','Hora do día de verdade: solpor, lúa chea, fiestras acesas, farois, neve, choiva e lóstregos.','Vestiario con pregues, puntillas, botóns e volume.','Camerino, corredor e entre caixas redebuxados, cos cartaces da ópera que estás a facer.','Obxectos de escena novos: cabalete, Madonna, mesa de Scarpia, espello con lámpadas, piano, percha…','Se o móbil vai lento, o xogo alixeira o fondo só.','Pechar'],
 es:['Novedades','<b>Decorados nuevos en todas las óperas.</b> Cada una tiene ahora su lugar: pueblos vascos, sicilianos, andaluces, parisinos, alemanes, suizos y rusos; palacios, castillos góticos, templos, tabernas, jardines y bosques.','Hora del día de verdad: atardecer, luna llena, ventanas encendidas, farolas, nieve, lluvia y relámpagos.','Vestuario con pliegues, puntillas, botones y volumen.','Camerino, pasillo y entre cajas redibujados, con los carteles de la ópera que estás haciendo.','Objetos de escena nuevos: caballete, Madonna, mesa de Scarpia, espejo con bombillas, piano, perchero…','Si el móvil va lento, el juego aligera el fondo solo.','Cerrar'],
 ca:['Novetats','<b>Decorats nous a totes les òperes.</b> Cadascuna té ara el seu lloc: pobles bascos, sicilians, andalusos, parisencs, alemanys, suïssos i russos; palaus, castells gòtics, temples, tavernes, jardins i boscos.','Hora del dia de debò: posta de sol, lluna plena, finestres enceses, fanals, neu, pluja i llampecs.','Vestuari amb plecs, puntes, botons i volum.','Camerino, passadís i entre caixes redibuixats, amb els cartells de l’òpera que estàs fent.','Objectes d’escena nous: cavallet, Madonna, taula de Scarpia, mirall amb bombetes, piano, penjador…','Si el mòbil va lent, el joc alleugereix el fons tot sol.','Tancar'],
 eu:['Berritasunak','<b>Dekoratu berriak opera guztietan.</b> Bakoitzak bere lekua du orain: euskal, siziliar, andaluziar, paristar, alemaniar, suitzar eta errusiar herriak; jauregiak, gaztelu gotikoak, tenpluak, tabernak, lorategiak eta basoak.','Eguneko benetako ordua: ilunabarra, ilargi betea, leiho argituak, farolak, elurra, euria eta tximistak.','Jantziak tolesekin, parpailekin, botoiekin eta bolumenarekin.','Aldagela, korridorea eta kaxa artea berriz marraztuta, egiten ari zaren operaren kartelekin.','Eszenako objektu berriak: astoa, Madonna, Scarpiaren mahaia, bonbilladun ispilua, pianoa, esekitokia…','Mugikorra motel badoa, jokoak hondoa bere kabuz arintzen du.','Itxi']};
function lang(){try{const l=tr(['gl','es','ca','eu']);if(NV[l])return l}catch(e){}return 'gl'}
window.showNovidades=function(){const t=NV[lang()];const d=document.createElement('div');d.id='novidades';
 d.innerHTML=`<div class="nv"><h2>🎭 ${t[0]}</h2><div class="v">v${APP_VERSION}</div><ul>${t.slice(1,-1).map(x=>`<li>${x}</li>`).join('')}</ul><button class="cta">${t[t.length-1]}</button></div>`;
 d.onclick=e=>{if(e.target===d||e.target.classList.contains('cta'))d.remove()};document.body.appendChild(d)};
setTimeout(()=>{try{if(localStorage.getItem('ibl_nv')!==APP_VERSION){localStorage.setItem('ibl_nv',APP_VERSION);showNovidades()}}catch(e){}},900);
const _ss=showSettings;showSettings=function(){_ss.apply(this,arguments);const r=document.querySelector('#sRes');if(!r)return;const row=r.closest('.setr');
 const fx=document.createElement('div');fx.className='setr';fx.innerHTML=`<span>${tr(['Efectos de luz','Efectos de luz','Efectes de llum','Argi-efektuak'])}</span><button class="ghost" id="sFx">${tr(IBL_FX.off?U.off:U.on)}</button>`;
 const nv=document.createElement('div');nv.className='setr';nv.innerHTML=`<span>${tr(['Versión','Versión','Versió','Bertsioa'])} ${APP_VERSION}</span><button class="ghost" id="sNv">🎭 ${tr(['Novidades','Novedades','Novetats','Berritasunak'])}</button>`;
 row.before(fx,nv);fx.querySelector('button').onclick=e=>{IBL_FX.off=!IBL_FX.off;try{localStorage.setItem('ibl_fx',IBL_FX.off?'0':'1')}catch(_){}e.target.textContent=tr(IBL_FX.off?U.off:U.on)};nv.querySelector('button').onclick=()=>showNovidades()};
})();
