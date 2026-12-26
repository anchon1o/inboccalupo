"""Fragmentos de partitura -> src/31_musica_datos.js
Regra de ouro: tódalas voces dunha peza saen do MESMO ficheiro e pasan pola MESMA función de tempo
(negras -> segundos). Nunca se retoca unha voz soa: así non se poden descoordinar."""
import sys,base64,json,collections,math,os
sys.path.insert(0,'/tmp/mus')
from lib import notes
M='/tmp/mus/m/';L='/tmp/mus/ly/';T='/tmp/mus/t/Traviata_'
MF=lambda n,s:L+f'MozartWA_KV620_magicflute-{n}_magicflute-{n}-lys_{s}.mid'
# clave:(ficheiro,ini,fin,tempo|None,[pistas da voz solista],{extra})
#  canta:(ini,duración desexada) · ritmo:(ini,fin,modo) · clon doutra clave para outra entrada
E={
'tv_brindisi':(T+'02.mid',18,128,103.5,[1],dict(canta={'tv_brindisi':(34,18),'tv_brindisi_v':(34,18)})),
'tv_unodi':(T+'03.mid',492,566,46,[1],dict(canta={'tv_unodi':(492,20)})),
'tv_sempre':(T+'05.mid',234,330,126,[1],dict(canta={'tv_sempre':(234,22)})),
'tv_deimiei':(T+'06.mid',104,164,60,[1],dict(canta={'tv_deimiei':(107,20)})),
'tv_germont':(T+'07.mid',76,140,84,[1],dict(canta={'tv_germont':(76,20)})),
'tv_dite':(T+'07.mid',529.5,586,66,[1],dict(canta={'tv_dite':(531,20)})),
'tv_provenza':(T+'09.mid',144,200,60,[1],dict(canta={'tv_provenza':(163,20)})),
'tv_flora':(T+'11.mid',0,120,132,[],dict(ritmo={'tv_flora':(3.5,52,'mel')},mel=1)),
'tv_matador':(T+'12.mid',96,240,180,[],dict(ritmo={'tv_matador':(96,166,'mel')},mel=1)),
'tv_addio':(T+'15.mid',308,360,50,[1],dict(canta={'tv_addio':(316.5,22)})),
'tv_parigi':(T+'17.mid',288,340,50,[1],dict(canta={'tv_parigi':(292.5,20)})),
'tv_fin':(T+'18.mid',208,262,56,[],dict(mel=1)),
'tv_annina2':(T+'16.mid',0,120,126,[],dict(mel=1)),
'tv_preludio':(T+'Preludio.mid',0,96,66,[],dict(mel=1)),
'dg_darem':(M+'QmR3vTqHT.mid',0,60,None,[1],dict(canta={'dg_darem':(0,18)})),
'dg_darem_z':(M+'QmR3vTqHT.mid',0,60,None,[0],dict(canta={'dg_darem_z':(15.5,16)})),
'dg_notte':(M+'QmTyTpej1.mid',0,150,None,[11],dict(canta={'dg_notte':(44,17)})),
'dg_champagne':(M+'QmbngMvfP.mid',0,190,236,[],dict(ritmo={'dg_champagne':(0,95,'mel')},mel=0)),
'dg_serenata':(L+'MozartWA_KV527_canzonetta_canzonetta-lys_score.mid',0,75,78,[2],dict(canta={'dg_serenata':(11.5,20)})),
'fn_voiche':(M+'QmXesBZie.mid',0,64,None,[0],dict(canta={'fn_voiche':(16,20)})),
'fn_carta':(M+'QmYiVGbMd.mid',3,78,70,[0],dict(canta={'fn_carta':(5.5,20)})),
'fn_perdono':(M+'QmYA4JQuc.mid',339,392,None,[5],dict(canta={'fn_perdono':(340,18)})),
'fn_obertura':(M+'QmU6tKSpT.mid',0,230,280,[],dict(mel=7)),
'zf_vogel':(M+'QmPXeDX6Q.mid',0,86,140,[],dict(ritmo={'zf_vogel':(0,52,'mel')},mel=0)),
'zf_ozittre':(MF('04-aria','MF4-ArieScore'),30,92,104,[9],dict(canta={'zf_ozittre':(40,22)})),
'zf_bei':(MF('07-duet','MF7-DuettScore'),0,54,64,[9],dict(canta={'zf_bei':(5.5,20)})),
'zf_isis':(M+'QmTndoKRA.mid',0,84,64,[4],dict(canta={'zf_isis':(11,22)})),
'zf_holle':(MF('14-aria','MF14-ArieScore'),0,130,146,[12],dict(canta={'zf_holle':(6.5,22)})),
'zf_alles':(MF('13-aria','MF13-ArieScore'),0,110,138,[10],dict(canta={'zf_alles':(18,16)})),
'zf_achich':(MF('17-aria','MF17-ArieScore'),0,50,46,[9],dict(canta={'zf_achich':(1.5,22)})),
'zf_papagena':(M+'QmTdCuqgE.mid',20,190,None,[],dict(ritmo={'zf_papagena':(34,112,'duo')},mel=0,duo=(1,0))),
'zf_marcha':(MF('09-march','MF9-MarschScore'),0,56,58,[],dict()),
'zf_hallen':(M+'QmeuceHee.mid',3.5,56,None,[],dict(mel=0)),
'cm_hab':(M+'QmZFxSv65.mid',0,84,None,[14],dict(canta={'cm_hab':(7,22)})),
'cm_fleur':(M+'QmYvVPNBN.mid',21,85,None,[1],dict(sen=[0],canta={'cm_fleur':(21,22)})),
'cm_toreador':(M+'QmexDKqvS.mid',0,96,112,[0],dict(canta={'cm_toreador':(0,20)})),
'cm_cuadrilla':(M+'QmWJb3jUx.mid',0,140,None,[],dict(ritmo={'cm_cuadrilla':(0,62,'mel')},mel=13)),
'el_furtiva':(M+'QmPeUawxZ.mid',7,82,None,[0],dict(canta={'el_furtiva':(31,24)})),
'fr_tonio':(M+'QmSKmX5HZ.mid',22,90,None,[14],dict(canta={'fr_tonio':(27.2,16)})),
'fr_pourmoname':(M+'QmSKmX5HZ.mid',146,336,None,[],dict(mel=14)),
'rj_mab':(M+'QmdW5VafM.mid',0,122,None,[18],dict(canta={'rj_mab':(8.5,18)})),
'rg_donna':(M+'QmTa8epLa.mid',0,79,None,[10],dict(canta={'rg_donna':(15,18)})),
'rg_cuarteto':(M+'QmWsJKVbW.mid',192,330,None,[],dict(mel=0)),
'rg_sparaf':(M+'QmQRF4EZJ.mid',0,176,None,[4],dict(canta={'rg_sparaf':(74.8,16)})),
'rg_tutte':(M+'QmXHgo1Y6.mid',10,70,None,[4],dict(canta={'rg_tutte':(18.5,20)})),
'tr_yunque':(M+'QmNNUyDgV.mid',79,206,None,[],dict(ritmo={'tr_yunque':(133,188,'yunque')},mel=2)),
'tr_monti':(M+'QmWiZMMJf.mid',36,82,None,[5],dict(canta={'tr_monti':(46.5,22)})),
'ai_triunfo':(M+'QmPrj6gpe.mid',355,440,None,[],dict(ritmo={'ai_triunfo':(359,408,'mel')},mel=20)),
'nb_vapensiero':(M+'QmcZs3YC7.mid',2,68,None,[0],dict(canta={'nb_vapensiero':(3,28)})),
'nr_casta':(M+'QmU7Y43u9.mid',6,102,None,[0],dict(canta={'nr_casta':(18,28)})),
'hf_barcarola':(M+'QmTveZPMp.mid',0,100,68,[0],dict(canta={'hf_barcarola':(6,24),'hf_barcarola_n':(6,24)})),
'hf_kleinzach':(M+'QmZxD1L8T.mid',0,126,None,[],dict(ritmo={'hf_kleinzach':(9.8,48,'mel')},mel=17)),
'bb_obertura':(M+'QmZt6md73.mid',96.25,300,None,[],dict(mel=10)),
'bb_alonso':(M+'QmPSATHm8.mid',0,60,None,[],dict(mel=0)),
'fs_soldados':(M+'QmXyY7LN6.mid',0,150,176,[],dict()),
'fm_chacun':(L+'StraussJJ_DieFledermaus_Ich-lade-gern-mir-Gaeste-ein_Ich-lade-gern-mir-Gaeste-ein.mid',0,100,152,[1],dict(canta={'fm_chacun':(15,19)})),
'of_caronte':(L+'MonteverdiC_SV318_OTuChInnanziMorte_OTuChInnanziMorte.mid',0,110,100,[1],dict(canta={'of_caronte':(0,20)})),
# Walküre: a edición orquestral ten dous ventos mal transportados; úsase a de piano e voces, repartida en corda e metal
'vq_cabalgata':(M+'Qmcca9hy8.mid',14,212,138,[],dict(mel=1,fam={0:'s',1:'b'},ritmo={'vq_cabalgata':(20.5,78,'mel')})),
'vq_hojotoho':(M+'Qmcca9hy8.mid',296,344,138,[2],dict(fam={0:'s',1:'b'},canta={'vq_hojotoho':(304.5,15)})),
'di_lamento':(M+'Qmf3MZujc.mid',38,182,112,[0],dict(canta={'di_lamento':(62,29)})),
'di_adeus':(M+'Qmf3MZujc.mid',0,32,40,[],dict(mel=0)),
'pp_fond':(M+'QmUVFUd3T.mid',88,176,None,['lina'],dict(lina=(2,118,150,-24),canta={'pp_fond':(118,22)})),
'pp_fond_z':(M+'QmUVFUd3T.mid',88,176,None,[1],dict(canta={'pp_fond_z':(119.5,22)})),
'pp_preludio':(M+'Qmb5rboZz.mid',0,120,66,[],dict(mel=19)),
}
ENT=None
def familia(prog,ch,name):
    if ch==9:return 'x'
    if '\\new' in name:return 's'
    if prog==47:return 't'
    n=name.lower()
    if any(k in n for k in('triangle','crash','becken','snare','drum','cymb','tom t')):return 'x'
    if 'aambeeld' in n:return 'a'
    if 'timp' in n or 'timb' in n:return 't'
    if prog in(24,25,45,46) and any(k in n for k in('guit','harp','mandol')):return 'h'
    if prog<8 or 8<=prog<16:return 'p'
    if 16<=prog<24:return 'g'
    if 24<=prog<32 or prog==46:return 'h'
    if 32<=prog<52:return 's'
    if 52<=prog<56:return 'c'
    if 56<=prog<64:return 'b'
    if 64<=prog<72:return 'r'
    return 'w'
def reloxo(tem,qpm):
    """unha soa función negras->segundos para toda a peza"""
    if qpm:return lambda b:b*60/qpm
    tem=[t for t in tem] or [(0,100)]
    if tem[0][0]>0:tem=[(0,tem[0][1])]+tem
    # calderóns: nin máis lento ca 1/3 do tempo de base
    base=sorted(q for _,q in tem)[len(tem)//2] if len(tem)<4 else None
    seg=[];s=0
    for i,(b,q) in enumerate(tem):
        if i:s+=(b-tem[i-1][0])*60/seg[-1][2]
        seg.append((b,s,max(q,24)))
    def f(b):
        k=seg[0]
        for x in seg:
            if x[0]<=b+1e-9:k=x
            else:break
        return k[1]+(b-k[0])*60/k[2]
    return f
def vi(n,o):
    while n>127:o.append(n&127|128);n>>=7
    o.append(n)
def codifica(ns):
    o=bytearray();p=0
    for t,d,n,v in sorted(ns):vi(t-p,o);vi(d,o);o.append(n);o.append(min(127,v));p=t
    return base64.b64encode(bytes(o)).decode()
GAN=dict(p=.62,s=.42,w=.4,r=.36,b=.34,c=.42,h=.6,g=.4,t=.6,x=.35,a=.5,v=1)
def contorno(mel,D):
    n=max(8,round(D*1.3));P=[]
    def alt(t):
        k=mel[0]
        for m in mel:
            if m[0]<=t:k=m
            else:break
        return k[2]
    paso=.05;S=[alt(i*paso) for i in range(int(D/paso)+1)]
    sg=.55/paso;R=range(-int(3*sg),int(3*sg)+1);W=[math.exp(-(k/sg)**2/2) for k in R]
    def sv(i):return sum(w*S[min(len(S)-1,max(0,i+k))] for k,w in zip(R,W))/sum(W)
    P=[sv(round(i*(len(S)-1)/n)) for i in range(n+1)]
    a,b=min(P),max(P);r=max(b-a,6);c=(a+b)/2;P=[.5+(x-c)/r*.68 for x in P]
    pend=max(abs(P[i+1]-P[i])for i in range(n))/(D/n);k=min(1,.5/max(pend,1e-6))   # que se poida seguir co dedo
    return [round(.5+(x-.5)*k,3) for x in P]
def fai(key):
    f,a,b,q,voz,X=E[key];N,tem,ts,nm,last=notes(f);S=reloxo(tem,q);t0=S(a);b=min(b,last)
    seg=lambda x:round((S(x)-t0)*100)
    if 'Traviata' in f:                    # man dereita = canto; man esquerda = orquestra
        up=max((t for t in nm if 'upper' in nm[t]),key=lambda t:sum(x[4]==t for x in N));voz=[up] if voz else voz;X=dict(X,**({'mel':up} if 'mel' in X else {}));mel_=up
    mel=X.get('mel');TR=collections.OrderedDict();bruto=0
    for i,d,n,v,tr,pg,ch in N:
        if not(a-1e-6<=i<b) or tr in X.get('sen',[]):continue
        s=seg(i);e=seg(min(i+d,b+2));TR.setdefault(tr,dict(f=familia(pg,ch,nm.get(tr,'')),n=[]))['n'].append((s,max(4,e-s),n,v));bruto+=1
    for tr,fm in X.get('fam',{}).items():TR[tr]['f']=fm
    if 'lina' in X:                        # liña de canto = nota superior desa pista, na súa oitava real; o acompañamento queda enteiro
        p,la,lb,tt=X['lina'];top={}
        for i,d,n,v,tr,*_ in N:
            if tr==p and la<=i<lb and (i not in top or n>top[i][1]):top[i]=(d,n)
        TR['lina']=dict(f='v',n=[(seg(i),seg(i+d)-seg(i),n+tt,84) for i,(d,n) in sorted(top.items())])
    if voz:
        for v in voz:TR[v]['f']='v'
    # unísonos exactos (mesmo instante e nota) entre acompañantes: queda un, co maior dos dous valores. A voz nunca se toca.
    orde=sorted(TR,key=lambda t:(t not in voz,t!=mel,TR[t]['f'] in 'xta',-sum(x[2] for x in TR[t]['n'])/len(TR[t]['n'])))
    vis={}
    for t in orde:
        if t in voz or TR[t]['f'] in 'xta':continue
        g=[]
        for s,d,n,v in TR[t]['n']:
            k=(s,n)
            if k in vis:
                w=vis[k];w[1]=max(w[1],d);w[3]=min(127,max(w[3],v)+5)
            else:vis[k]=w=[s,d,n,v];g.append(w)
        TR[t]['n']=g
    V=[];meds=[]
    ac=[t for t in orde if t not in voz and TR[t]['n'] and TR[t]['f'] not in 'xta'];D=max(s+d for t in TR for s,d,*_ in TR[t]['n'])
    carga=sum(d for t in ac for s,d,*_ in TR[t]['n'])/D   # notas simultáneas de media
    k=min(1,(4/ max(carga,1))**.5)
    for t in orde:
        ns=TR[t]['n']
        if not ns:continue
        fm=TR[t]['f'];g=GAN[fm]*(1 if t in voz else 1.35 if t==mel else k if fm not in 'xta' else .7)
        m=sum(x[3] for x in ns)/len(ns);med=sum(x[2] for x in ns)/len(ns)
        if t not in voz:g*=min(1.6,72/max(m,20))       # iguala ficheiros gravados máis forte ou máis frouxo
        else:g*=80/max(m,20)
        i=len(V);pan=0 if t in voz or t==mel else (0 if med<48 else round((-.45 if i%2 else .45)*(1 if fm!='p' else .5),2))
        V.append([('V' if t in voz else '')+fm,round(g,3),pan,codifica(ns)])
    out=dict(d=round(D/100,1),v=V);usos={}
    for sc,(ini,dur) in X.get('canta',{}).items():
        vz=sorted(tuple(x) for x in TR[voz[0]]['n']);o=seg(ini);vz=[x for x in vz if x[0]>=o-1]
        if key=='tv_brindisi':pass
        fins=[]
        for i,x in enumerate(vz):
            t=x[0]+x[1]-o;oco=(vz[i+1][0]-x[0]-x[1]) if i+1<len(vz) else 200
            if (dur-5)*100<=t<=(dur+5)*100:fins.append((abs(t-dur*100)-min(oco,120)*2.5-min(x[1],150)*1.2,t))
        DD=min(fins)[1]/100+.1 if fins else dur
        ml=[(( x[0]-o)/100,x[1]/100,x[2]) for x in vz if (x[0]-o)/100<DD]
        usos[sc]=dict(t='sing',o=round(o/100,2),d=round(DD,2),p=contorno(ml,DD))
    for sc,(ini,fin,modo) in X.get('ritmo',{}).items():
        o=seg(ini);sq=[]
        if modo=='duo':
            A={x[0]for x in notas(f,X['duo'][0],ini,fin,seg)};B={x[0]for x in notas(f,X['duo'][1],ini,fin,seg)}
            sq=[(t,2 if t in A and t in B else 0 if t in A else 1) for t in sorted(A|B)]
        elif modo=='yunque':
            y=sorted({x[0]for tr in nm if 'aambeeld' in nm[tr].lower() for x in notas(f,tr,ini,fin,seg)});sq=[(t,i%2)for i,t in enumerate(y)]
            for i in range(7,len(sq),8):sq[i]=(sq[i][0],2)
        else:
            top={}
            for s,d,n,v in notas(f,mel,ini,fin,seg):
                if s not in top or n>top[s]:top[s]=n
            al=sorted(top.values());lo,hi=al[len(al)//3],al[2*len(al)//3];sq=[(s,0 if n<=lo else 1 if n<=hi else 2)for s,n in sorted(top.items())]
        # non máis dunha pulsación cada 0,36 s: quédanse as que caen en parte forte
        pul={seg(ini//1+i) for i in range(int(fin-ini)+2)};R=[]
        for t,l in sq:
            if R and t-R[-1][0]<36:
                if t in pul and R[-1][0] not in pul and (len(R)<2 or t-R[-2][0]>=36):R[-1]=(t,l)
                continue
            R.append((t,l))
        usos[sc]=dict(t='rhythm',o=round(o/100,2),s=[[round((t-o)/100,2),l]for t,l in R])
    return out,usos,bruto,sum(len(TR[t]['n'])for t in TR),carga
def notas(f,tr,a,b,seg):
    return [(seg(i),0,n,v) for i,d,n,v,t,*_ in notes(f)[0] if t==tr and a-1e-6<=i<b]
if __name__=='__main__':
    MUS={};USO={}
    try:NIV=json.load(open('/home/claude/tools/musica_niveis.json'))
    except Exception:NIV={}
    for k in E:
        o,u,br,q,c=fai(k);o['g']=NIV.get(k,1);MUS[k]=o
        for s,x in u.items():x['k']=k;USO[s]=x
        print(f"{k:14} {o['d']:6.1f}s voces {len(o['v']):2} notas {br:5}->{q:5} densidade {c:4.1f}",' '.join(f"{s}:{x['o']}+{x.get('d',x['s'][-1][0] if 's' in x else 0)}"+(f"({len(x['s'])})" if 's' in x else '') for s,x in u.items()))
    js='/* xerado por tools/musica.py: non tocar a man */\nconst MUS='+json.dumps(MUS,separators=(',',':'))+';\nconst MUSO='+json.dumps(USO,separators=(',',':'))+';\n'
    open('/home/claude/src/31_musica_datos.js','w').write(js);print(len(js)//1024,'KB',len(MUS),'pezas',len(USO),'escenas')
