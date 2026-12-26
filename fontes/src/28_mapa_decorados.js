/* ===== Que decorado lle toca a cada escena ===== */
(function(){
const has=(id,s)=>s.split(' ').includes(id);
const S={ // ópera → salón por defecto
 dg:['renac',{wall:'#8a2a34'}],tv:['rococo',{wall:'#d8b8c0',cort:'#8a2a44'}],rg:['renac',{wall:'#7a2a4a'}],bb:['burgues',{wall:'#b88a4a'}],fn:['rococo',{wall:'#d8c49a',cort:'#5a7a8a'}],
 cs:['rococo',{wall:'#e4cf9c',cort:'#4a8a8a'}],zf:['templo',{}],tu:['chines',{}],og:['baile',{wall:'#4a6284'}],lu:['gotico',{pedra:'#7a7a80',pano:'#2f5a44'}],nr:['bosque',{v:'dolmen',eve:1}],
 tr:['gotico',{pedra:'#8a7468',pano:'#8a1e2a'}],bl:['baile',{wall:'#3a4a84',col:'#8a5a4a'}],fs:['gotico',{pedra:'#7c7888',pano:'#4a2a5a',vid:1}],pi:['gotico',{pedra:'#94846e',pano:'#1f5a6a'}],pu:['gotico',{pedra:'#80807c',pano:'#4a4a4a'}],
 ce:['burgues',{wall:'#8a7a5e',vello:1}],dp:['burgues',{wall:'#7e8a5a',ret:10}],fr:['rococo',{wall:'#c4bcdc',cort:'#5a5a9a'}],fa:['rustico',{tudor:1,wall:'#eadcb8'}],nb:['templo',{pedra:'#d4b684',salomon:1}],
 gs:['renac',{wall:'#a85a3a'}],sp:['burgues',{wall:'#a87a54',ret:8}],rj:['renac',{wall:'#5a3a72'}],fm:['rococo',{wall:'#c8d0c0',cort:'#a83a52'}],sn:['rustico',{wall:'#d8b88a'}],sb:['renac',{wall:'#8a3434',c1:'#5a3a4a'}],
 dc:['gotico',{pedra:'#706a72',pano:'#3a2a2a'}],th:['templo',{pedra:'#dcc0a4'}],pm:['gotico',{pedra:'#6a7c84',pano:'#2a5a5a',nt:0}],ts:['deco',{}],ot:['renac',{wall:'#8a5a3a',c1:'#6a4a3a'}],we:['burgues',{wall:'#8aa07a',alfc:'#5a6a4a'}],
 hf:['rococo',{wall:'#e0b8c4',cort:'#7a4a8a'}],vb:['botica',{}]};
const V={ // ópera → vila
 pg:['vila',{terra:'it'}],el:['vila',{terra:'eu'}],cm:['vila',{terra:'es'}],bh:['vila',{terra:'fr'}],dg:['vila',{terra:'es'}],rg:['vila',{terra:'it'}],bb:['vila',{terra:'es'}],fn:['xardin',{pal:'#e0ccA0'}],cs:['vila',{terra:'it'}],og:['vila',{terra:'ru'}],
 fs:['vila',{terra:'de'}],pu:['xardin',{}],dp:['xardin',{}],fa:['vila',{terra:'en'}],cv:['vila',{terra:'si'}],rj:['vila',{terra:'it'}],of:['bosque',{v:'claro',eve:.1}],lf:['vila',{terra:'ma'}],je:['vila',{terra:'mo'}],sn:['vila',{terra:'su'}],sb:['vila',{terra:'it'}],
 dc:['xardin',{}],pm:['xardin',{balcon:1,pal:'#9aa4a8'}],ts:['vila',{terra:'us'}],ot:['xardin',{}],we:['vila',{terra:'de'}],vb:['vila',{terra:'ma'}]};
const TB={cm:'es',bl:'bruxa',fa:'en',fw:'us',ts:'us',hf:'de'};
/* excepcións por escena: [decorado, opcións] */
const X={};const x=(p,ids,k,o={})=>ids.split(' ').forEach(i=>X[p+'_'+i]=[k,o]);
x('tv','deimiei germont dite provenza','rococo',{wall:'#b8ccb0',cort:'#6a8a5a'});x('tv','flora','rococo',{wall:'#8a4a5a',cort:'#3a2a5a',nt:1});x('tv','addio parigi fin','burgues',{wall:'#8a7a84',cort:'#5a4a6a',neve:1,colcha:'#7a5a7a'});x('tv','brindisi unodi sempre','rococo',{wall:'#d8a8a4',cort:'#8a1e34',nt:1});
x('fn','cinque nonso nonpiu','burgues',{wall:'#c8a878'});x('fn','porgi voiche armario','rococo',{wall:'#a8c0d4',cort:'#d8a84a'});x('fn','vedro dovesono carta','rococo',{wall:'#d8a48c',cort:'#7a2a3a'});
x('cs','aura core pieta cosi quindici','xardin');x('cs','aura','xardin',{eve:.3});
x('zf','serpe vogel bildnis ozittre','bosque',{v:'claro',eve:.12,setas:1});x('zf','ozittre','bosque',{v:'claro',eve:.95});x('zf','papagena','bosque',{v:'claro',eve:.05,setas:1});
x('tu','signore nonpiangere gong','pequin',{eve:.86});x('tu','nessun tuche','xardin',{oriente:1,eve:1,senfonte:1});x('tu','amor','chines',{wall:'#a8281e'});
x('og','carta','burgues',{wall:'#7a8a9a',nt:1,cort:'#4a5a7a'});x('og','vals desafio','burgues',{wall:'#b89a5a',cort:'#6a7a4a',nt:1,neve:1});x('og','kuda duelo','bosque',{v:'pin',neve:1,eve:.12});
x('lu','wolf','gotico',{pedra:'#6a6a72',pano:'#4a3a2a'});x('lu','regnava verranno','bosque',{v:'fonte',eve:.9});
x('nr','ite meco casta adalgisa trio fillos mira','bosque',{v:'dolmen',eve:1});x('nr','guerra qual','bosque',{v:'dolmen',eve:.6,lume:560});
x('tr','yunque stride','serra',{v:'carretas',eve:.55,lume:780});x('tr','damor miserere','cemiterio',{v:'mosteiro',eve:1});x('tr','trato monti fin','carcere');
x('fs','rien pacto','gotico',{pedra:'#7a6e64',pano:'#4a3a2a',nt:1});x('fs','faites salut joyas noche','xardin',{});x('fs','anges','carcere');
x('pi','naufragio','mar',{storm:1,ship:1,eve:.35});x('ce','temporale','vila',{terra:'it',eve:.8,storm:1});x('ce','braccialetto ritrovarla segreto','rococo',{wall:'#e8cc84',cort:'#8a2a4a'});x('ce','nonpiu','rococo',{wall:'#e8cc84',cort:'#8a2a4a'});
x('dp','soanchio','rococo',{wall:'#d8b0c8',cort:'#6a4a7a'});x('fr','chacun tonio marquesa adieu','serra',{alpes:1,v:'tendas',eve:.05,lx:760});
x('fa','sulfil labbro pizzica burla','bosque',{v:'claro',eve:1,setas:1});x('nb','dio fenena','templo',{pedra:'#c89a6a'});x('nb','vapensiero','exipto',{babel:1,nile:1,eve:.6});x('nb','anchio deus firma','exipto',{babel:1});
x('rj','soleil balcon','xardin',{balcon:1,pal:'#d8b894'});x('rj','voda','gotico',{pedra:'#8e8070',pano:'#5a4a34',vid:1,alf:0});x('rj','tumba','cemiterio',{v:'cripta',eve:1});
x('fm','chacun mein czardas champagne','baile',{wall:'#6a2a4a',col:'#4a7a6a'});x('fm','carcel morcego','carcere');
x('fw','chella rescate','bosque',{v:'pin',eve:.3});x('fw','cabana sangue poker','rustico',{nt:1,neve:1,mad:'#6a4428',wall:'#a87a50'});
x('of','messaggera tusemorta','bosque',{v:'claro',eve:.5});x('of','caronte possente mirada ahisvista','averno');x('of','apollo','bosque',{v:'claro',eve:.4});
x('lf','extremena renuncia final','vila',{terra:'es',eve:.05,praza:'aberta'});x('lf','sombrillas caballero','vila',{terra:'ma',serra:1});
x('je','kostelnicka zdravas laca2','rustico',{wall:'#e8dcc4',nt:1,neve:1});x('je','xeo perdon','rustico',{nt:0});
x('sb','bruna figlia','mar',{eve:.15});x('sb','maledetto sento veleno final','renac',{wall:'#3a4a72',nt:1});x('dc','iolavidi amizade vanita final','cemiterio',{v:'mosteiro'});x('dc','auto','igrexa');x('dc','permegiunto','carcere');
x('dc','auto','vila',{terra:'ma',eve:.3});x('th','vision palemon','exipto',{cova:1,pir:0});x('th','oasis','exipto',{oasis:1,pir:0});x('th','morte','exipto',{cova:1,pir:0});x('th','miroir queima meditation','templo',{pedra:'#e0bcb4'});
x('pm','bosque','bosque',{v:'pin',eve:.5});x('pm','fonte jetaime','bosque',{v:'fonte',eve:.35});x('pm','jetaime','bosque',{v:'fonte',eve:1});
x('ot','salce ave final','gotico',{pedra:'#a08c78',pano:'#3a4a7a',colcha:'#e4d8cc',vid:1});x('we','noel merenda final_ba','burgues',{wall:'#a8b48a',cort:'#d8b078'});x('we','lune albert1','xardin',{});x('we','nature','xardin',{});x('we','lettres rire ossian pistolas','burgues',{wall:'#6a5a78',nadal:1,nt:1,neve:1});x('we','morte','burgues',{wall:'#5a6270',nt:1,neve:1,vello:1});
x('hf','tourterelle duo miracle antonia_fin frantz','burgues',{wall:'#5a7084',nt:1,cort:'#6a3a4a'});x('ts','prologo epilogo preguiza','vila',{terra:'us'});
x('dg','cena','renac',{wall:'#7a1e2c',nt:1});x('dg','nonmidir','renac',{wall:'#5a3a5a',nt:1});x('cm','cartas jedis duelo micaela','serra',{v:'fardos',eve:.92,lx:240});
x('rg','parmi cortigiani tutte vendetta','renac',{wall:'#8a3a34'});x('rg','tormenta saco','vila',{terra:'it',eve:.95,storm:1});x('bl','morro eritu sorteo','burgues',{wall:'#7a3a3a',ret:8});x('bl','orrido duo velo','cemiterio',{v:'patibulo',eve:1});
x('el','furtiva','vila',{terra:'eu',eve:.8});
x('vq','auga hunding schwert sippe winter lenz','hunding');x('vq','nothung','hunding');x('vq','tormenta cabalgata refuxio wunder ira wares lebwohl lume lume_b','cume');x('vq','hojotoho fricka monologo anuncio duelo duelo_si fricka_w anuncio_s duelo_h duelo_w duelo_b','cume',{paso:1});
for(const i of'b w i m h f v'.split(' '))X['vq_bow_'+i]=['cume',{}];for(const i of'd e b f x m p'.split(' '))X['di_bow_'+i]=['cartago',{}];for(const i of'n z l s p'.split(' '))X['pp_bow_'+i]=['ceilan',{}];
x('di','shake ah fear eneas1 pursue adeus lamento wings','cartago');x('di','wayward hoho plan eco','covabruxa');x('di','thanks xabaril','bosque',{v:'fonte',eve:.15});x('di','xabaril_d haste stay stay_e','bosque',{v:'fonte',eve:.55,storm:1});
x('pp','greve xefe fond veo entendre brahma garda autrefois chanson coeur sacrilexio rabia orage suplica colar soleil incendio fuxida fuxida_l so','ceilan');
const OPP={tosca:'a1'};for(const op in OPX)for(const a of OPX[op].acts)for(const q of a.scenes)if(q&&q.id&&!OPP[op])OPP[op]=q.id.split('_')[0];
const place=(id,s)=>{const w=id.split('_'),p=w[0]==='sx'?(OPP[w[1]]||'sx'):w[0],e=X[id]||X[id.replace(/_[a-z]$/,'')];if(e)return e;
 switch(s.bg){case'salon':return S[p]||['rococo',{wall:s.wall}];case'village':return V[p]||['vila',{terra:'it'}];case'night':return['vila',{terra:(V[p]&&V[p][1].terra)||'it',eve:.97}];
  case'tavern':return['taberna',{t:TB[p]||'es'}];case'mountain':return['serra',{eve:.92}];case'garret':return['bufarda',{}];case'cemetery':return['cemiterio',{}];case'nagasaki':return['nagasaki',{}];case'egypt':return['exipto',{}];
  case'mar':return['mar',{}];case'verbena':return['verbena',{}];case'church':return['igrexa',{}];case'farnese':return['farnese',{}];case'castel':return['castel',{}]}return null};
/* as escenas de saúdo usan o mesmo decorado ca a primeira da ópera nese fondo */
for(const id in SC){const s=SC[id];if(!s.set||!s.set.bg)continue;const d=place(id,s.set);if(!d)continue;s.set=Object.assign({},s.set,{vis:d[0],vo:d[1]})}
for(const t of['a1','a2','a3'])void t;
const DENTRO={rococo:1,baile:1,gotico:1,renac:1,burgues:1,chines:1,templo:1,rustico:1,hunding:1,carcere:1,deco:1,botica:1,taberna:1,bufarda:1,igrexa:1,farnese:1};
function pinta(nome,cam,o){const s=(typeof scenery!=='undefined'&&scenery&&scenery.bg===nome)?scenery:null;const d=s&&s.vis?[s.vis,s.vo]:place('xx',{bg:nome,wall:o&&o.wall});const f=VIS[d[0]];if(!f)return false;const op=Object.assign({},o,s||{},d[1]);if(d[1].eve===undefined&&s&&s.eve!==undefined)op.eve=s.eve;if(op.nt===undefined&&(op.dim>=.35||op.dark))op.nt=1;
 ctx.save();try{f(cam||0,op);if(VIS._mobles&&(op.bed||op.feast))VIS._mobles(op,cam||0);if(!DENTRO[d[0]]){op.dim=(op.dim||0)*.3;op.dark=(op.dark||0)*.35}ambiente(op)}finally{ctx.restore()}return true}
const ambiente=DK.ambiente;
/* Móbiles lentos: se a imaxe cae de ~42 fps, o fondo repíntase 20 veces por segundo e as figuras seguen a toda velocidade */
let BC=null,bcK='',bcT=0,ema=16,last=0;const FP={get ema(){return ema},lento:false};DK.FP=FP;
function lixeiro(n,c,o){if(ctx!==MAINCTX)return pinta(n,c,o);const now=performance.now(),d=now-last;last=now;if(d>4&&d<200)ema+=(d-ema)*.04;if(!FP.lento&&ema>24)FP.lento=true;else if(FP.lento&&ema<17.2)FP.lento=false;
 if(!FP.lento)return pinta(n,c,o);const k=n+'|'+c+'|'+(scenery&&scenery.vis)+'|'+JSON.stringify(scenery&&scenery.vo||0)+(scenery&&scenery.eve);const w=MAINCTX.canvas.width,h=MAINCTX.canvas.height;if(!BC){BC=document.createElement('canvas')}if(BC.width!==w||BC.height!==h){BC.width=w;BC.height=h;bcK=''}
 if(k!==bcK||now-bcT>50){const g=BC.getContext('2d'),pr=ctx;g.setTransform(DPR,0,0,DPR,0,0);g.clearRect(0,0,W,H);ctx=g;let ok;try{ok=pinta(n,c,o)}finally{ctx=pr}if(!ok)return false;bcK=k;bcT=now}ctx.drawImage(BC,0,0,W,H);return true}
for(const n of['salon','village','night','tavern','mountain','garret','cemetery','nagasaki','egypt','mar','verbena','church','farnese','castel']){const v0=BG[n];BG[n]=(c,o)=>{try{if(lixeiro(n,c,o))return}catch(e){if(!pinta.e){pinta.e=1;console.error('decorado '+n+': '+e.message)}}v0&&v0(c,o)}}
DK.place=place;DK.pinta=pinta;
})();
