import mido,collections
from mido.midifiles import meta as _m
class _D(dict):
    def __missing__(s,k):return 'C'
_m._key_signature_decode=_D(_m._key_signature_decode)
def notes(f):
    """[(ini,dur,alt,vel,pista,prog,canle,nome)] en negras + mapa de tempo. Cada pista vai por separado: ningunha nota pisa outra."""
    m=mido.MidiFile(f,clip=True);tp=m.ticks_per_beat;N=[];tem=[];ts=[];names={};last=0
    for i,t in enumerate(m.tracks):
        k=0;op=collections.defaultdict(list);pr={}
        for e in t:
            k+=e.time
            if e.type=='track_name' and i not in names:names[i]=e.name.strip()
            elif e.type=='program_change':pr[e.channel]=e.program
            elif e.type=='set_tempo':tem.append((k/tp,60e6/e.tempo))
            elif e.type=='time_signature':ts.append((k/tp,e.numerator,e.denominator))
            elif e.type=='note_on' and e.velocity:op[e.channel,e.note].append((k,e.velocity))
            elif e.type in('note_off','note_on'):
                q=op[e.channel,e.note]
                if q:
                    a,v=q.pop(0)
                    if k>a:N.append((a/tp,(k-a)/tp,e.note,v,i,pr.get(e.channel,0),e.channel))
        last=max(last,k/tp)
    N.sort();return N,sorted(tem),sorted(ts),names,last
W={0:0,1:3,2:1.4,3:.2,4:.2,5:.6,6:2,7:0,8:.3,9:.3,10:1,11:2.6}
def diss(A,B,sh,a,b,st=.5):
    s=n=0;t=a
    ga=[x for x in A if x[0]<b and x[0]+x[1]>a];gb=[x for x in B if x[0]+sh<b and x[0]+x[1]+sh>a]
    while t<b:
        p=[x[2] for x in ga if x[0]<=t+.02<x[0]+x[1]];q=[x[2] for x in gb if x[0]+sh<=t+.02<x[0]+x[1]+sh]
        for i in p:
            for j in q:s+=W[abs(i-j)%12];n+=1
        t+=st
    return s/n if n>7 else None
def sinc(A,B,a,b,bar):
    """en cada fiestra: posto que ocupa o desprazamento 0 entre ±1,±2 partes e ±1 compás"""
    bad=[];ok=tot=0;t=a;w=max(8,bar*4)
    while t+w<=b+.01:
        d0=diss(A,B,0,t,t+w)
        if d0 is not None:
            al=[d for d in(diss(A,B,k,t,t+w) for k in(-bar,-2,-1,-.5,.5,1,2,bar)) if d is not None]
            tot+=1
            if not al or d0<=min(al)*1.12+.02:ok+=1
            else:bad.append((round(t),round(d0,2),round(min(al),2)))
        t+=w
    return ok,tot,bad
