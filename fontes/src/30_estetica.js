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
const NV={"gl": ["Novidades", "<b>Cada quen co seu obxecto.</b> Máis de 60 obxectos novos na man, distintos en cada escena: copas, abanos, espadas, cartas, mandolinas, candís, sombriñas…", "Se esqueces o teu obxecto entre caixas, sairás coas mans baleiras!", "Quen canta queda baixo o foco; os demais, en penumbra.", "<b>Brazos, mans e xestos novos.</b> Os personaxes cantan, suplican, ameazan, brindan ou levan a man ao peito, e pasan dun xesto a outro con suavidade.", "Adeus ao contorno negro: figuras e decorados con luz e volume, case sen liña.", "Pechar"], "es": ["Novedades", "<b>Cada cual con su objeto.</b> Más de 60 objetos nuevos en la mano, distintos en cada escena: copas, abanicos, espadas, cartas, mandolinas, faroles, sombrillas…", "¡Si olvidas tu objeto entre cajas, saldrás con las manos vacías!", "Quien canta queda bajo el foco; los demás, en penumbra.", "<b>Brazos, manos y gestos nuevos.</b> Los personajes cantan, suplican, amenazan, brindan o se llevan la mano al pecho, y pasan de un gesto a otro con suavidad.", "Adiós al contorno negro: figuras y decorados con luz y volumen, casi sin línea.", "Cerrar"], "ca": ["Novetats", "<b>Cadascú amb el seu objecte.</b> Més de 60 objectes nous a la mà, diferents a cada escena: copes, ventalls, espases, cartes, mandolines, fanals, para-sols…", "Si oblides el teu objecte entre caixes, sortiràs amb les mans buides!", "Qui canta queda sota el focus; els altres, en penombra.", "<b>Braços, mans i gestos nous.</b> Els personatges canten, supliquen, amenacen, brinden o es porten la mà al pit, i passen d’un gest a l’altre amb suavitat.", "Adéu al contorn negre: figures i decorats amb llum i volum, gairebé sense línia.", "Tancar"], "eu": ["Berritasunak", "<b>Bakoitza bere objektuarekin.</b> 60 objektu berri baino gehiago eskuan, eszena bakoitzean desberdinak: kopak, haizemaileak, ezpatak, gutunak, mandolinak, farolak, eguzkitakoak…", "Zure objektua kaxa artean ahazten baduzu, esku hutsik aterako zara!", "Abesten duena fokuaren azpian; besteak, ilunantzean.", "<b>Beso, esku eta keinu berriak.</b> Pertsonaiek abestu, erregutu, mehatxatu, topa egin edo eskua bularrera eramaten dute, eta keinu batetik bestera leunki pasatzen dira.", "Agur ingerada beltzari: irudiak eta dekoratuak argiz eta bolumenez, ia lerrorik gabe.", "Itxi"]};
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
