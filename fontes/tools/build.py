import glob,os,re,shutil,json,sys
B='/home/claude/base';O='/home/claude/out'
V=open('/home/claude/src/VERSION').read().strip()
s=open(B+'/index.html').read()
parts=sorted(glob.glob('/home/claude/src/[0-9]*.js'))
js='\n'.join('/* == %s == */\n'%os.path.basename(p)+open(p).read() for p in parts)
css=''.join(open(p).read() for p in sorted(glob.glob('/home/claude/src/[0-9]*.css')))
s=s.replace("var APP_VERSION='2026.11.23';","var APP_VERSION='%s';"%V)
exec(open('/home/claude/tools/patches.py').read())
# corpo novo e contorno suave
sys.path.insert(0,'/home/claude/tools')
from corpo import corpo
from contorno import contorno,decorado
a0=s.index('const VX=(function(){');a1=s.index('/* ---------- figuras vectoriales no xogo',a0)
s=s[:a0]+contorno(corpo(s[a0:a1]))+s[a1:]
_o="const st={walking:moving,ph:moving?ph:0,face:f,act:null,actT:0};F._sing=false;";assert _o in s
s=s.replace(_o,"const st={walking:moving,ph:moving?ph:0,face:f,act:null,actT:0,pose,xesto:o.xesto};F._sing=false;")
_o="'perfil',{walking:false,ph:0,face:1,act:null,actT:0})}";assert _o in s
s=s.replace(_o,"'perfil',{walking:false,ph:0,face:1,act:null,actT:0,pose:'fallen'})}")
# arma e farol á altura das mans
for _o,_n in [("ctx.moveTo(x+f*.2*u,y-3.9*u);ctx.lineTo(x+f*1.7*u,y-4.0*u)","ctx.moveTo(x+f*.3*u,y-4.12*u);ctx.lineTo(x+f*1.95*u,y-4.3*u)"),("y-2.6*u,1.1*u","y-2.85*u,1.1*u"),("y-2.9*u,.4*u,.55*u","y-3.15*u,.4*u,.55*u"),("y-2.82*u,.26*u","y-3.07*u,.26*u")]:
    assert _o in s,_o;s=s.replace(_o,_n)
# quen fala xesticula en vez de dar choutos
_o="GY+(c[4]||0)-(sp?Math.abs(Math.sin(T*6))*4:0),c[0],{f:c[2]||1,pose:c[3],";assert _o in s
s=s.replace(_o,"GY+(c[4]||0),c[0],{f:c[2]||1,pose:c[3]||(sp?'sing':undefined),")
js=decorado(js)
i=s.rfind("<script>if('serviceWorker'")
s=s[:i]+'<style>\n'+css+'\n</style>\n<script>\n'+js+'\n</script>\n'+s[i:]
os.makedirs(O,exist_ok=True)
open(O+'/index.html','w').write(s)
for f in ['sastreria.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','favicon.png','README.md']:
    shutil.copy(B+'/'+f,O+'/'+f)
# cabezas en sastreria: a mesma figura ca no xogo
t=open(O+'/sastreria.html').read();q=open(O+'/index.html').read();q=q[q.index('const VX=(function(){'):];q=q[:q.index('/* ---------- figuras vectoriales no xogo')]
fig=q[q.index('const OL='):q.index('const SK={')]+q[q.index('/* ===== CABEZAS NOVAS'):q.index('function draw(c,F,x,y,sc,view,st){')]
a=t.index("const OL='#2b1c1a'");b=t.index('const SK={',a)
t=t[:a]+'let T=0;'+fig+t[b:].replace('</script>','</script>\n<style>#fs{display:none}</style>',1)
open(O+'/sastreria.html','w').write(t)
w=open(B+'/sw.js').read();w=re.sub(r"const VERSION='[^']*'","const VERSION='ibal-%s'"%V,w);open(O+'/sw.js','w').write(w)
open(O+'/version.json','w').write(json.dumps({"v":V})+'\n')
print('BUILT',V,len(parts),'js',len(s))
