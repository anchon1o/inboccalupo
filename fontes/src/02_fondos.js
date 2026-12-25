/* ===== Fondos novos: porto/mar (Chipre, Venecia) e verbena con farolillos ===== */
function bgMar(cam,o={}){if(typeof scenery!=='undefined'&&scenery&&scenery.bg==='mar')o=Object.assign({},scenery,o);
 const ev=o.eve||0,storm=o.storm?1:0,ven=o.venice?1:0;
 const top=storm?'#262c3a':mix('#7fb4dc','#1a1a3a',ev),bot=storm?'#4a5262':mix('#f2e2c0','#d07a5a',ev);
 ctx.fillStyle=vgrad(0,330,[[0,top],[1,bot]]);ctx.fillRect(0,0,W,H);
 if(!storm&&ev>.6)stars((ev-.6)*2);
 if(!storm){ctx.fillStyle=ev>.5?'#f6ecc8':'rgba(255,248,214,.95)';ctx.beginPath();ctx.arc(760,ev>.5?86:74,ev>.5?24:30,0,7);ctx.fill()}
 if(storm){ctx.fillStyle='rgba(20,22,30,.55)';for(let i=0;i<7;i++){const x=((i*170-cam*.08-T*14)%1200+1200)%1200-120;ctx.beginPath();ctx.ellipse(x,70+(i%3)*26,150,34,0,0,7);ctx.fill()}
  const f=(Math.sin(T*1.7)+Math.sin(T*3.1))>1.55;if(f){ctx.fillStyle='rgba(230,236,255,.35)';ctx.fillRect(0,0,W,H);ctx.strokeStyle='#eef2ff';ctx.lineWidth=3;ctx.beginPath();const lx=300+((T*97)%400);ctx.moveTo(lx,0);ctx.lineTo(lx-20,90);ctx.lineTo(lx+14,96);ctx.lineTo(lx-26,200);ctx.stroke()}}
 /* mar */
 const sy=318;ctx.fillStyle=vgrad(sy,440,[[0,storm?'#2a3a4a':mix('#3f86b0','#16264a',ev)],[1,storm?'#1a2632':mix('#1f5a7a','#0c1428',ev)]]);ctx.fillRect(0,sy,W,130);
 ctx.strokeStyle=storm?'rgba(220,230,240,.55)':'rgba(255,255,255,.35)';ctx.lineWidth=storm?3:2;
 for(let r=0;r<7;r++){const y=sy+10+r*17,amp=storm?6+r*1.5:2+r*.6,sp=storm?2.4:.8;ctx.beginPath();for(let x=-20;x<=W+20;x+=16){const yy=y+Math.sin(x*.035+T*sp+r)*amp;x<0?ctx.moveTo(x,yy):ctx.lineTo(x,yy)}ctx.stroke()}
 ctx.save();ctx.translate(-cam*.35,0);
 if(ven){/* palacios de Venecia ao fondo */
  const cols=['#d8a070','#c87a5a','#e2c08a','#b86a4a','#d89a7a'];
  for(let i=0;i<9;i++){const x=i*150-40,h=150+(i%3)*30,c=mix(cols[i%5],'#2a2440',ev*.6);ctx.fillStyle=c;ctx.fillRect(x,sy-h,138,h);
   ctx.fillStyle=ev>.5?'rgba(255,214,120,.85)':'rgba(40,30,40,.55)';for(let k=0;k<4;k++)for(let j=0;j<Math.floor(h/42);j++){ctx.beginPath();const wx=x+16+k*30,wy=sy-h+24+j*40;ctx.moveTo(wx,wy+20);ctx.lineTo(wx,wy+6);ctx.arc(wx+7,wy+6,7,Math.PI,0);ctx.lineTo(wx+14,wy+20);ctx.fill()}
   ctx.fillStyle=mix('#7a4a3a','#1a1420',ev*.6);ctx.fillRect(x-4,sy-h-8,146,9)}
  for(let i=0;i<10;i++){const x=i*140+30;ctx.fillStyle='#3a2a2a';ctx.fillRect(x,sy-60,6,96);ctx.fillStyle=i%2?'#c0392b':'#f2eee6';for(let k=0;k<6;k++)ctx.fillRect(x,sy-60+k*16,6,8)}
 } else {/* fortaleza de Chipre */
  ctx.fillStyle=mix(storm?'#6a6a6a':'#c8b48a','#3a3448',ev*.7);ctx.fillRect(560,sy-170,420,170);
  for(let i=0;i<10;i++)ctx.fillRect(560+i*42,sy-192,26,24);
  ctx.fillStyle=mix(storm?'#5a5a5a':'#b8a078','#2a2438',ev*.7);ctx.fillRect(620,sy-260,90,260);for(let i=0;i<3;i++)ctx.fillRect(620+i*34,sy-282,22,24);
  ctx.fillStyle=ev>.5||storm?'rgba(255,210,120,.9)':'rgba(40,30,30,.6)';ctx.fillRect(652,sy-220,18,28);ctx.fillRect(760,sy-120,14,22);ctx.fillRect(860,sy-120,14,22);
  /* faro */
  ctx.fillStyle='#e8e2d4';ctx.fillRect(120,sy-150,40,150);ctx.fillStyle='#c0392b';ctx.fillRect(120,sy-110,40,16);ctx.fillRect(120,sy-60,40,16);ctx.fillStyle='#3a3a44';ctx.fillRect(114,sy-168,52,20);
  if(storm||ev>.5){const a=T*1.4;ctx.fillStyle='rgba(255,236,170,.22)';ctx.beginPath();ctx.moveTo(140,sy-158);ctx.lineTo(140+Math.cos(a)*420,sy-158+Math.sin(a)*60-40);ctx.lineTo(140+Math.cos(a)*420,sy-158+Math.sin(a)*60+40);ctx.fill()}
 }
 /* barco */
 if(o.ship){const bx=(o.ship===1?260:o.ship)+Math.sin(T*.7)*6,by=sy+18+Math.sin(T*(storm?2.2:1))*(storm?7:2),tilt=Math.sin(T*(storm?1.6:.8))*(storm?.08:.02);
  ctx.save();ctx.translate(bx,by);ctx.rotate(tilt);Fp(()=>{ctx.moveTo(-90,-10);ctx.lineTo(90,-10);ctx.lineTo(66,22);ctx.lineTo(-70,22);ctx.closePath()},'#5a3a22',2.5);
  Fp(()=>ctx.rect(-4,-150,8,140),'#4a3020',2);Fp(()=>{ctx.moveTo(4,-140);ctx.quadraticCurveTo(storm?70:60,-90,4,-40);ctx.closePath()},'#efe6d2',2);Fp(()=>{ctx.moveTo(-4,-130);ctx.quadraticCurveTo(-58,-86,-4,-46);ctx.closePath()},'#e6dcc6',2);
  ctx.fillStyle='#c0392b';ctx.fillRect(4,-158,26,10);ctx.restore()}
 ctx.restore();
 /* peirao de pedra / ribeira */
 ctx.save();ctx.translate(-cam,0);
 if(ven){for(let i=-1;i<12;i++){const x=i*180;Fp(()=>ctx.rect(x,436,180,8),'#c8b48a',1.5)}
  if(o.gondola!==0){const gx=360+((cam*.6+T*18)%900),gy=sy+70+Math.sin(T*1.1)*3;Fp(()=>{ctx.moveTo(gx-120,gy);ctx.quadraticCurveTo(gx,gy+22,gx+120,gy-6);ctx.quadraticCurveTo(gx+136,gy-30,gx+128,gy-38);ctx.lineTo(gx+110,gy-8);ctx.quadraticCurveTo(gx,gy+8,gx-104,gy-6);ctx.quadraticCurveTo(gx-120,gy-24,gx-114,gy-30);ctx.closePath()},'#141418',2);
   Fp(()=>ctx.rect(gx+60,gy-80,4,74),'#6a4a2a',1.5)}}
 else{ctx.fillStyle=vgrad(424,444,[[0,'#9a8a6a'],[1,'#6a5a42']]);ctx.fillRect(-200,424,2400,20);ctx.strokeStyle='rgba(40,30,20,.5)';ctx.lineWidth=2;for(let x=-200;x<2200;x+=60){ctx.beginPath();ctx.moveTo(x,424);ctx.lineTo(x,444);ctx.stroke()}}
 if(storm){ctx.strokeStyle='rgba(200,210,230,.45)';ctx.lineWidth=1.5;for(let i=0;i<70;i++){const x=(i*61+T*300)%2200-200,y=(i*97+T*600)%440;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-8,y+22);ctx.stroke()}}
 ctx.restore();
 ctx.fillStyle=vgrad(440,540,[[0,ven?'#8a7a62':'#7a6a52'],[1,'#3a2e22']]);ctx.fillRect(0,440,W,100)}
BG.mar=bgMar;
/* verbena: a mesma rúa de Madrid de noite, con farolillos e mantóns */
function bgVerbena(cam,o={}){if(typeof scenery!=='undefined'&&scenery&&scenery.bg==='verbena')o=Object.assign({},scenery,o);
 bgVillage(cam,Object.assign({eve:o.eve??.9},o));
 ctx.save();ctx.translate(-cam*.9,0);
 const cols=['#e84a3a','#f2c84a','#3a8ad8','#4ac07a','#e86ab0'];
 for(let r=0;r<2;r++){const y0=150+r*60;for(let s=-1;s<8;s++){const x0=s*300,x1=x0+300;ctx.strokeStyle='#3a2a2a';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(x0+150,y0+50,x1,y0);ctx.stroke();
  for(let k=1;k<8;k++){const t=k/8,x=x0+300*t,y=y0+2*t*(1-t)*50+4,c=cols[(k+s+r)%5];const gl=.35+.25*Math.sin(T*2+k+s);
   ctx.fillStyle=`rgba(255,220,140,${gl*.5})`;ctx.beginPath();ctx.arc(x,y+12,18,0,7);ctx.fill();
   Fp(()=>{ctx.ellipse(x,y+12,9,13,0,0,7)},c,1.4);ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(x-2,y+2,4,20);ctx.fillStyle='#2a1a1a';ctx.fillRect(x-4,y-2,8,4)}}}
 ctx.restore()}
BG.verbena=bgVerbena;
