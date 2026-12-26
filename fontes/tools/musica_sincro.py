"""Proba final sobre os datos do xogo: a voz contra o acompañamento, no seu sitio e desprazada. No sitio ten que soar mellor."""
import re,json,base64,sys;sys.path.insert(0,'/tmp/mus')
from lib import W
s=open('/home/claude/src/31_musica_datos.js').read();M=json.loads(re.search(r'const MUS=(.*);\nconst',s).group(1))
def dec(x):
    b=base64.b64decode(x);p=0;t=0;o=[]
    def vi():
        nonlocal p;n=h=0
        while 1:
            c=b[p];p+=1;n|=(c&127)<<h;h+=7
            if c<128:return n
    while p<len(b):
        t+=vi();d=vi();o.append((t,d,b[p]));p+=2
    return o
def d(A,B,sh,D):
    s=n=0
    import collections
    G=collections.defaultdict(list)
    for t,l,m in B:
        for k in range(t//10,(t+l)//10):G[k].append(m)
    for t,l,m in A:
        for k in range((t+sh)//10,(t+l+sh)//10):
            for q in G.get(k,()):s+=W[abs(m-q)%12];n+=1
    return s/max(n,1)
for k,m in M.items():
    V=[(v[0],dec(v[3])) for v in m['v'] if v[0] not in 'xta'];
    if len(V)<2:continue
    V.sort(key=lambda v:-sum(x[2]for x in v[1])/len(v[1]));V.sort(key=lambda v:v[0][0]!='V')
    A=V[0][1];B=[x for v in V[1:] for x in v[1]];z=d(A,B,0,0);o=sorted(d(A,B,h,0) for h in(-100,-75,-50,-35,-20,20,35,50,75,100))
    print(f"{k:14} no sitio {z:.2f} · desprazada: mín {o[0]:.2f} media {sum(o)/len(o):.2f}",'' if z<=o[0]*1.08 else '  <-- mirar')
