import zipfile,re,shutil,sys
src,dst=sys.argv[1],sys.argv[2]
zin=zipfile.ZipFile(src);zout=zipfile.ZipFile(dst,'w',zipfile.ZIP_DEFLATED)
import json; div=set(json.load(open("dividers.json")))
for it in zin.infolist():
    d=zin.read(it.filename)
    m=re.match(r'ppt/slides/slide(\d+)\.xml$',it.filename)
    if m:
        k=int(m.group(1)); x=d.decode('utf8')
        t='<p:transition spd="slow"><p:push dir="u"/></p:transition>' if k in div else '<p:transition spd="med"><p:fade/></p:transition>'
        x=x.replace('</p:clrMapOvr>','</p:clrMapOvr>'+t,1) if '</p:clrMapOvr>' in x else x.replace('</p:sld>',t+'</p:sld>')
        d=x.encode('utf8')
    zout.writestr(it,d)
zout.close()
