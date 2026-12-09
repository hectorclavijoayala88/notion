import zipfile,re,shutil,sys
src,dst=sys.argv[1],sys.argv[2]
zin=zipfile.ZipFile(src);zout=zipfile.ZipFile(dst,'w',zipfile.ZIP_DEFLATED)
import json; div=set(json.load(open("dividers.json")))
items=[i for i in zin.infolist() if not i.filename.endswith('/')]
items.sort(key=lambda i: i.filename!='[Content_Types].xml')
for it in items:
    d=zin.read(it.filename)
    m=re.match(r'ppt/slides/slide(\d+)\.xml$',it.filename)
    if m:
        k=int(m.group(1)); x=d.decode('utf8')
        if re.search(r'(cx|cy)="-', x): sys.exit(f'ERROR: medida negativa en la diapositiva {k} (PowerPoint pedira reparar)')
        t='<p:transition spd="slow"><p:push dir="u"/></p:transition>' if k in div else '<p:transition spd="med"><p:fade/></p:transition>'
        x=x.replace('</p:clrMapOvr>','</p:clrMapOvr>'+t,1) if '</p:clrMapOvr>' in x else x.replace('</p:sld>',t+'</p:sld>')
        d=x.encode('utf8')
    zout.writestr(it,d)
zout.close()
