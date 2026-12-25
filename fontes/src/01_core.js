/* ===== Núcleo das ampliacións de decembro 2026: axudas comúns ===== */
ROM.push('IV','V','VI');
window.IBL=(function(){
const VO={s:['soprano','soprano','soprano','sopranoa'],m:['mezzosoprano','mezzosoprano','mezzosoprano','mezzosopranoa'],t:['tenor','tenor','tenor','tenorra'],b:['barítono','barítono','baríton','baritonoa'],bb:['baixo-barítono','bajo-barítono','baix-baríton','baxu-baritonoa'],B:['baixo','bajo','baix','baxua'],tc:['tenor cómico','tenor cómico','tenor còmic','tenor komikoa'],a:['actriz','actriz','actriu','aktorea']};
const W='#f2eee6',SK=['#f6d5b8','#f0c9a4','#e3b892','#c99a74','#a8744f','#7a5034'];
const gown=(c,bod,slv,x={})=>({dress:Object.assign({c,bod:bod||c,slv:slv||c,chem:W},x),feet:{t:'zapatos',c:x.shoe||'#3a2a1a'}});
const noble=(coat,vest,legs,x={})=>Object.assign({shirt:{t:'volantes',c:W,vol:'#ffffff'},vest:{c:vest,pat:'botones',c2:'#e2bc5c'},coat:{t:x.coatT||'largo',c:coat},cravat:'#ffffff',legs:{t:'calzon',c:legs,c2:x.st||'#ffffff'},feet:{t:x.ft||'zapatos',c:'#1a1418'}},x.p||{});
const doublet=(vest,legs,cape,x={})=>Object.assign({shirt:{t:'volantes',c:W,vol:'#ffffff'},vest:{c:vest,pat:'botones',c2:x.b2||'#e2bc5c'},legs:{t:'calzon',c:legs,c2:x.st||legs},feet:{t:'botas',c:'#2a1a10'}},cape?{capa:cape}:{},x.p||{});
const peasM=(shirt,vest,legs,x={})=>Object.assign({shirt:{t:'lisa',c:shirt,corta:x.corta?1:0},vest:{c:vest},legs:{t:x.legT||'calzon',c:legs,c2:'#d8ccb4'},feet:{t:x.ft||'zapatos',c:'#3a2a1a'}},x.p||{});
const suit=(coat,vest,legs,x={})=>Object.assign({shirt:{t:'lisa',c:W},vest:{c:vest,pat:'botones',c2:'#4a4a56'},coat:{t:x.coatT||'largo',c:coat},cravat:x.tie||'#1a1418',legs:{t:'pantalon',c:legs},feet:{t:x.ft||'zapatos',c:'#141414'}},x.p||{});
const robe=(c,collar,x={})=>Object.assign({robe:{c,collar:collar||c,cross:x.cross,trim:x.trim},feet:{t:'zapatos',c:x.shoe||'#2a1a10'}},x.p||{});
const F=o=>Object.assign({sex:'f',earrings:1},o),M=o=>Object.assign({sex:'m'},o);
function opera(id,op,by,col,comp,cast){OPN[id]=op;OPERAS[id]=[];COMPOF[id]=comp;
 if(!PRODS.find(p=>p.id===id))PRODS.push({id,op,by,c:col,where:['Pronto','Pronto','Aviat','Laster'],on:1,soon:1});
 cast.forEach(([role,name,v,looks])=>{const r=id+'_'+role;OPERAS[id].push(r);CH[r]={n:Array.isArray(name)?name:[name,name,name,name],v:VO[v]};
  looks.forEach(([look,o],i)=>{const fid=r+(i||'');VX.BY[fid]=Object.assign({id:fid,role:r,look,h:1,b:1},o);(VX.MAP[r]=VX.MAP[r]||[]).push(fid);roleOf[fid]=r})})}
const Q=n=>L('Que fai '+n+'?','¿Qué hace '+n+'?','Què fa '+n+'?','Zer egiten du '+n+'(e)k?');
const LL=a=>L(a[0],a[1],a[2],a[3]);
/* escena: o.id obrigatorio */
const sc=o=>{SC[o.id]=o;return o.id};
/* versión da mesma escena vista por outro personaxe */
const alt=(id,who,from,o)=>sc(Object.assign({id,who,lib:from,title:SC[from].title,set:SC[from].set,sum:SC[from].sum},SC[from].game&&!o.pre?{game:SC[from].game}:{},o));
const ch=(q,a,b,c,h)=>C(q,[[a,1],[b],[c]],h||L('Pssst!','¡Pssst!','Pssst!','Pssst!'));
const RH=(lanes,bpm,pat)=>({t:'rhythm',lanes:lanes.map(x=>x[0]),names:lanes.map(x=>x[1]),fx:['bell','choir','fanfare'],bpm:bpm||120,pat:pat||'0...1...2...0.1.2...0.0.1.1.2...0.1.2.0.1.2...2.2.2.'});
const WAIT=(btn,whisper,early)=>({t:'wait',btn,whisper,early:early||L('Pssst! Aínda non!','¡Pssst! ¡Aún no!','Pssst! Encara no!','Pssst! Oraindik ez!')});
const STILL=(lines,dur)=>({t:'still',dur:dur||10,lines});
/* bastidores por acto: plan = [[escenas do monitor ou 'w'], ...], need = [[utilería], ...] */
function backs(p,n,need,mons){const T=[['costume','mirror'],['costume','water'],['mirror','water'],['water','warmup'],['costume','warmup'],['mirror','water']];
 for(let i=0;i<n;i++){const m=(mons&&mons[i])||[];if(m==='w')continue;BSX(p+(i+1),m,T[i%T.length],(need&&need[i])||[])}}
function bows(p,list,set){list.forEach(([k,r])=>BOWX(p+k,Object.assign({},set,{cast:[[r,560,1]]})))}
/* recorrido dun secundario que agarda entre cajas */
function waitBS(id,acts,ai){const a=acts[ai];BS(id,a.scenes.map(s=>s.id).filter(x=>!/_bs_|_bow_/.test(x)).slice(0,4),['water']);return id}
/* utilería nova: nome + debuxo */
function prop(k,name,draw){PROPN[k]=name;const prev=utilMini;utilMini=function(kk,x,y){if(kk!==k)return prev(kk,x,y);ctx.save();ctx.translate(x,y);try{draw()}catch(e){}ctx.restore()}}
return{VO,W,SK,gown,noble,doublet,peasM,suit,robe,F,M,opera,Q,LL,sc,alt,ch,RH,WAIT,STILL,backs,bows,waitBS,prop};
})();
