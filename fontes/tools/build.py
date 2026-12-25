import glob,os,re,shutil,json,sys
B='/home/claude/base';O='/home/claude/out'
V=open('/home/claude/src/VERSION').read().strip()
s=open(B+'/index.html').read()
parts=sorted(glob.glob('/home/claude/src/[0-9]*.js'))
js='\n'.join('/* == %s == */\n'%os.path.basename(p)+open(p).read() for p in parts)
css=''.join(open(p).read() for p in sorted(glob.glob('/home/claude/src/[0-9]*.css')))
s=s.replace("var APP_VERSION='2026.11.23';","var APP_VERSION='%s';"%V)
exec(open('/home/claude/tools/patches.py').read())
i=s.rfind("<script>if('serviceWorker'")
s=s[:i]+'<style>\n'+css+'\n</style>\n<script>\n'+js+'\n</script>\n'+s[i:]
os.makedirs(O,exist_ok=True)
open(O+'/index.html','w').write(s)
for f in ['sastreria.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','favicon.png','README.md']:
    shutil.copy(B+'/'+f,O+'/'+f)
w=open(B+'/sw.js').read();w=re.sub(r"const VERSION='[^']*'","const VERSION='ibal-%s'"%V,w);open(O+'/sw.js','w').write(w)
open(O+'/version.json','w').write(json.dumps({"v":V})+'\n')
print('BUILT',V,len(parts),'js',len(s))
