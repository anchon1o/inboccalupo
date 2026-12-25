# corpo novo (brazos, mans, pernas, casacas) sobre a figura VX; vai antes de contorno.py
def corpo(v):
    js=open('/home/claude/tools/corpo.js').read()+open('/home/claude/tools/obxectos.js').read()
    def r(a,b,n=1):
        nonlocal v
        assert v.count(a)>=1,'MISS '+a[:80];v=v.replace(a,b) if n==0 else v.replace(a,b,n)
    def cut(a,b,new):
        nonlocal v
        i=v.index(a);j=v.index(b,i);v=v[:i]+new+v[j:]
    # perfil
    cut(" const arm=side=>{"," const A0=arm(0),A1=arm(1);"," const X=XACT,arm=side=>()=>brazoPerfil(F,I,sh,u,Bs,side===1,walking,ph,tA,X);\n")
    r("legDraw(F,I,Ls[0],hip,u,Bl,1);legDraw(F,I,Ls[1],hip,u,Bl,0);","pernaPerfil(F,I,Ls[0],hip,u,Bl,1);pernaPerfil(F,I,Ls[1],hip,u,Bl,0);")
    cut(" if(!skirt){const Lg=P.legs||{c:F.skin};shape(()=>g.ellipse("," if(skirt){const D=P.dress||P.robe,isR=!!P.robe,waist","")
    r("if(C&&C.t!=='militar'){g.save();g.translate(...tor);g.rotate(tA);","if(C&&C.t==='frac'){g.save();g.translate(...tor);g.rotate(tA);")
    cut(" if(C&&(C.t==='largo'||C.t==='pintor'))shape(()=>{g.moveTo(.22*u*B"," if(C&&C.t==='frac'){shape("," if(C&&C.t!=='militar'&&C.t!=='frac'&&C.t!=='chaleco')casacaPerfil(P,C,u,B,hem,sway);\n")
    r(" if(P.dress&&P.dress.puff)shape(()=>{g.beginPath();blobPath(.02*u,-1.88*u,.25*u*B,7,.12)},P.dress.c);\n","")
    r("limb([[0,-2.1*u],[.02*u,-2.42*u]],[.3*u*(fem?1:1.05)],shade(F.skin,-.1));","pescozo([-.02*u,-2.14*u],[.02*u,-2.55*u],u*(fem?.92:1.08),shade(F.skin,-.08));")
    r("pernaPerfil(F,I,Ls[1],hip,u,Bl,0);","pernaPerfil(F,I,Ls[1],hip,u,Bl,0);if(P.saia){const q=walking?Math.abs(Math.sin(ph))*.16*u:0;faldrin(P.saia,0,.4*u*B,.52*u*B+q,tor[1]-.1*u,hip[1]+1.0*u,u,P.saia2)}")
    r(" const V=P.vest;if(V&&V.pat==='escamas'&&!P.robe)"," if(!skirt&&!C&&!vestLong&&(P.vest||P.shirt&&P.shirt.t!=='rota'))cinto(-.43*u*B,.44*u*B,bot,u,1);\n const V=P.vest;if(V&&V.pat==='escamas'&&!P.robe)")
    r("g.arc(.45*u*B,yy,5,0,7)","g.arc(.43*u*B,yy,.055*u,0,7)");r("g.arc(0,yy,5,0,7)","g.arc(0,yy,.06*u,0,7)");r("g.arc(o*u,yy,4,0,7)","g.arc(o*u,yy,.045*u,0,7)")
    r("for(let yy=-2.2*u;yy<bot;yy+=11)for(let xx=-.6*u;xx<.7*u;xx+=13){g.beginPath();g.ellipse(xx+((yy/11|0)%2)*6,yy,5,3.5,0,0,Math.PI);g.fill()}","let q=0;for(let yy=-2.2*u;yy<bot;yy+=.13*u,q++)for(let xx=-.6*u;xx<.7*u;xx+=.16*u){g.beginPath();g.ellipse(xx+(q%2)*.08*u,yy,.065*u,.05*u,0,0,Math.PI);g.fill()}")
    r("for(let yy=ny;yy<by;yy+=11)for(let xx=-.8*u;xx<.8*u;xx+=13){g.beginPath();g.ellipse(xx+((yy/11|0)%2)*6,yy,5,3.5,0,0,Math.PI);g.fill()}","let q=0;for(let yy=ny;yy<by;yy+=.13*u,q++)for(let xx=-.8*u;xx<.8*u;xx+=.16*u){g.beginPath();g.ellipse(xx+(q%2)*.08*u,yy,.065*u,.05*u,0,0,Math.PI);g.fill()}")
    # fronte
    r("limb([[0,ny+.12*u],[0,ny-.2*u]],[.3*u],shade(F.skin,-.1));","pescozo([0,ny+.14*u],[0,ny-.25*u],u*(fem?.92:1.12),shade(F.skin,-.08));")
    r(" if(P.overlay){g.globalAlpha=.6;shape(()=>{g.moveTo(-.58*u*B,ny"," if(!skirt&&!C&&!vestLong&&(P.vest||P.shirt&&P.shirt.t!=='rota'))cinto(-bw,bw,by,u,0);\n if(P.overlay){g.globalAlpha=.6;shape(()=>{g.moveTo(-.58*u*B,ny")
    cut(" if(!skirt){const Lg=P.legs||{t:'pantalon',c:F.skin};lx.forEach("," lx.forEach((xx,i)=>shoeF("," if(!skirt)pernasFronte(F,I,lx,hip,thigh,u,Bl);if(P.saia)faldrin(P.saia,0,.5*u*B,.66*u*B,tor[1]-.1*u,hip[1]+1.0*u,u,P.saia2);\n")
    r("skirt?.34*u:W_.sh*u*Bl+(Ft.t==='botas'||Ft.t==='botines'?6:0)));\n g.save();g.translate(0,hip[1]);","skirt?.34*u:(Ft.t==='botas'||Ft.t==='botines'?.44:.31)*u*Bl));\n g.save();g.translate(0,hip[1]);")
    cut(" const arms=(sd,col)=>{"," const hem=C?({largo:1.95"," const arms=sd=>brazoFronte(F,I,[sd*(s0x-.06*u),shy+.13*u],sd,u,Bs,XACT);\n")
    cut(" if(P.dress&&P.dress.puff)[-1,1].forEach("," if(front){arms(-1","")
    r("const v=walking?'perfil':view;","const v=walking?'perfil':view;XACT=xesto(F,st);")
    # sen sombra de pé cando está caído
    r("g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(0,4,","g.fillStyle=st.pose==='fallen'?'rgba(0,0,0,0)':'rgba(0,0,0,.25)';g.beginPath();g.ellipse(0,4,")
    r("function draw(c,F,x,y,sc,view,st){",js+"\nlet XACT=null;\nfunction draw(c,F,x,y,sc,view,st){")
    return v
