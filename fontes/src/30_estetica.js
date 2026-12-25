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
const NV={"gl": ["Novidades", "<b>Personaxes redeseñados.</b> Os 307 teñen cara nova: ollos con expresión, cellas, nariz, beizos, enrugas, barbas e pelo con mechas.", "Cada quen co seu: Turandot co tocado imperial, Carmen coa flor e a mantilla, Rigoletto co gorro de bufón, Escamillo coa monteira, Radamès co nemes…", "Chapeus, coroas, turbantes, trenzas, perrucas, lentes, colares, golas e antefaces novos.", "Traxes con cinto, puños, solapas, charreteiras e obi.", "As caras novas están tamén na Sastrería.", "Pechar"], "es": ["Novedades", "<b>Personajes rediseñados.</b> Los 307 tienen cara nueva: ojos con expresión, cejas, nariz, labios, arrugas, barbas y pelo con mechones.", "Cada cual con lo suyo: Turandot con el tocado imperial, Carmen con la flor y la mantilla, Rigoletto con el gorro de bufón, Escamillo con la montera, Radamès con el nemes…", "Sombreros, coronas, turbantes, trenzas, pelucas, gafas, collares, gorgueras y antifaces nuevos.", "Trajes con cinturón, puños, solapas, charreteras y obi.", "Las caras nuevas están también en la Sastrería.", "Cerrar"], "ca": ["Novetats", "<b>Personatges redissenyats.</b> Tots 307 tenen cara nova: ulls amb expressió, celles, nas, llavis, arrugues, barbes i cabells amb blens.", "Cadascú amb el seu: Turandot amb el tocat imperial, Carmen amb la flor i la mantellina, Rigoletto amb la gorra de bufó, Escamillo amb la montera, Radamès amb el nemes…", "Barrets, corones, turbants, trenes, perruques, ulleres, collarets, gorgeres i antifaços nous.", "Vestits amb cinturó, punys, solapes, xarreteres i obi.", "Les cares noves també són a la Sastreria.", "Tancar"], "eu": ["Berritasunak", "<b>Pertsonaiak birdiseinatuta.</b> 307ek aurpegi berria dute: begi adierazkorrak, bekainak, sudurra, ezpainak, zimurrak, bizarrak eta ile-xerlak.", "Bakoitza berearekin: Turandot buruko inperialarekin, Carmen lorearekin eta mantillarekin, Rigoletto bufoi-txanoarekin, Escamillo monterarekin, Radamès nemesarekin…", "Kapela, koroa, turbante, txirikorda, ileorde, betaurreko, lepoko eta mozorro berriak.", "Jantziak gerrikoarekin, mahukurrekin, sorbaldakoekin eta obiarekin.", "Aurpegi berriak Sastreria atalean ere badaude.", "Itxi"]};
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
