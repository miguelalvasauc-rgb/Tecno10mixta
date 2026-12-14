import re,os,html,glob,sys
BASE="/home/claude/tecno10mixta/contenido-temas"
KEEP=set("✅❌⚠✔☐🔴🟡🟢")
def isemoji(c):
    o=ord(c)
    if c in KEEP: return False
    return (0x1F300<=o<=0x1FAFF) or (0x2600<=o<=0x27BF) or o in(0x2B50,0x2B1B,0x2B1C,0xFE0F,0x200D,0x23F1,0x23F2,0x23F0,0x2B06,0x2B07) or (0x1F1E6<=o<=0x1F1FF)
def strip_emoji(s):
    s=''.join(c for c in s if not isemoji(c))
    s=s.replace('️','')
    return re.sub(r'  +',' ',s)
def inline(s):
    s=html.escape(s,quote=False)
    s=re.sub(r'`([^`]+)`',lambda m:'<code>'+m.group(1)+'</code>',s)
    s=re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',s)
    s=re.sub(r'(?<![\w*])\*([^*\s][^*]*?)\*(?![\w*])',r'<em>\1</em>',s)
    return s
def svgfile(name):
    for sec in('S4','S5','S6'):
        p=os.path.join(BASE,'ilustraciones',sec,name+'.svg')
        if os.path.exists(p): return open(p,encoding='utf-8').read().strip()
    raise Exception(name)
def svgtitle(svg):
    m=re.search(r'<title[^>]*>(.*?)</title>',svg); return m.group(1) if m else ''
def figure(name):
    s=svgfile(name)
    return '<figure class="tema-figura">'+s+'<figcaption class="sr-only">'+svgtitle(s)+'</figcaption></figure>'
def portada(name):
    return '<div class="tema-portada">'+svgfile(name)+'</div>'
def slug(t):
    t=strip_emoji(t).lower()
    t=re.sub(r'^parte \d+ · ','',t)
    for a,b in [('á','a'),('é','e'),('í','i'),('ó','o'),('ú','u'),('ñ','n'),('ü','u')]: t=t.replace(a,b)
    return re.sub(r'[^a-z0-9]+','-',t).strip('-')[:40]
def table(rows):
    cells=lambda r:[c.strip() for c in r.strip().strip('|').split('|')]
    head=cells(rows[0]); body=[cells(r) for r in rows[2:]]
    o='<div class="tema-tabla"><table><thead><tr>'+''.join('<th scope="col">'+inline(strip_emoji(c))+'</th>' for c in head)+'</tr></thead><tbody>'
    for r in body: o+='<tr>'+''.join('<td>'+inline(strip_emoji(c))+'</td>' for c in r)+'</tr>'
    return o+'</tbody></table></div>'
def block(lines,figmap_after=None):
    out=[];i=0
    while i<len(lines):
        l=lines[i]
        if not l.strip() or l.strip()=='---': i+=1;continue
        if l.lstrip().startswith('📸'):
            nums=re.findall(r'\*\*Figura (\d+)',l)
            out.append(('fig',nums)); i+=1;continue
        if l.startswith('|'):
            rows=[]
            while i<len(lines) and lines[i].startswith('|'): rows.append(lines[i]);i+=1
            out.append(('html',table(rows)));continue
        if re.match(r'^(- |\* )',l):
            items=[]
            while i<len(lines) and re.match(r'^(- |\* )',lines[i]):
                items.append(lines[i][2:]);i+=1
            out.append(('html','<ul>'+''.join('<li>'+inline(strip_emoji(x))+'</li>' for x in items)+'</ul>'));continue
        if re.match(r'^\d+\. ',l):
            items=[]
            while i<len(lines) and re.match(r'^\d+\. ',lines[i]):
                items.append(re.sub(r'^\d+\. ','',lines[i]));i+=1
            out.append(('html','<ol>'+''.join('<li>'+inline(strip_emoji(x))+'</li>' for x in items)+'</ol>'));continue
        if l.startswith('> '):
            q=[]
            while i<len(lines) and lines[i].startswith('>'): q.append(lines[i][1:].strip());i+=1
            out.append(('html','<blockquote><p>'+inline(strip_emoji(' '.join(q)))+'</p></blockquote>'));continue
        para=[]
        while i<len(lines) and lines[i].strip() and not lines[i].startswith(('|','- ','* ','> ','#','📸')) and not re.match(r'^\d+\. ',lines[i]) and lines[i].strip()!='---':
            para.append(lines[i].strip());i+=1
        if para:
            t=' '.join(para)
            if '📸' in t:
                pre,post=t.split('📸',1)
                nums=re.findall(r'\*\*Figura (\d+)',post)
                pre=re.sub(r'\s*[—-]\s*$','',pre.strip())
                if pre: out.append(('html','<p>'+inline(strip_emoji(pre))+'</p>'))
                out.append(('fig',nums))
            else: out.append(('html','<p>'+inline(strip_emoji(t))+'</p>'))
    return out
S4FIG={'¿qué es un algoritmo?':['t2-receta-algoritmo'],'cómo decide netflix qué recomendarte':['t2-netflix'],'el filtro burbuja':['t2-filtro-burbuja'],
 'de dato a conocimiento (la pirámide)':['t1-piramide'],'los 5 pasos de los datos':['t1-cinco-pasos'],'cuando los datos son enormes: big data':['t1-cinco-v'],
 '¿qué tipo de gráfica uso?':['t3-guia-graficas'],'mala vs. buena visualización':['t3-mala-vs-buena'],'cuidado: gráficas que engañan':['t3-grafica-enganosa'],'infografía: una historia con datos':['t3-infografia']}
S4POR={'tm2-1':'t1-portada','tm2-2':'t2-portada','tm2-3':'t3-portada'}
def figfiles(seq):
    d={}
    for p in glob.glob(os.path.join(BASE,'ilustraciones','S%d'%seq,'s%d-f*.svg'%seq)):
        n=os.path.basename(p)[:-4]; d[int(re.match(r's\d-f(\d+)',n).group(1))]=n
    return d
def process(path,seq):
    txt=open(path,encoding='utf-8').read()
    parts=re.split(r'^## 🧩 ',txt,flags=re.M)[1:]
    ff=figfiles(seq) if seq!=4 else {}
    res=[]
    for pi,part in enumerate(parts):
        part=part.split('\n---\n\n## ')[0] if False else part
        lines=part.split('\n')
        # cut at next top-level ## (non Tema)
        cut=[k for k,l in enumerate(lines) if k>0 and l.startswith('## ')]
        if cut: lines=lines[:cut[0]]
        title=strip_emoji(lines[0]).strip()
        m=re.match(r'Tema (\d+) · (.*)',title); tnum,ttl=m.group(1),m.group(2)
        meta=' '.join(lines[:3])
        tid=re.search(r'`(tm2-\d+)`',meta).group(1)
        lect=int(re.search(r'~(\d+) min',meta).group(1))
        # sections
        secs=[];cur=None
        for l in lines[1:]:
            if l.startswith('### '):
                cur=[re.sub(r'[⚠✅❌✔]','',strip_emoji(l[4:].replace('🔶',''))).strip(),[]];secs.append(cur)
            elif cur is None: continue
            else: cur[1].append(l)
        gl=[];html_parts=[];idea='';words=0
        okset=False
        for h,ls in secs:
            hl=h.lower()
            ls=[x for x in ls if not x.startswith('- **Palabras clave') and not x.startswith('- **Navegación') and not x.startswith('- **Trabajos')]
            body=block([x.replace('🔶','').replace(' (Confirmar.)','').replace('🔶 ','') for x in ls])
            if hl.startswith('idea clave'):
                idea='<aside class="tema-idea"><h2>Idea clave</h2>'+''.join(b[1] for b in body if b[0]=='html')+'</aside>';continue
            if hl.startswith('palabras clave'):
                gl+=re.findall(r'gl-b2-\d+',''.join(ls));continue
            if hl.startswith('navegaci'): continue
            cls='tema-parte'
            if hl.startswith('para recordar'): cls+=' tema-recordar'
            elif hl.startswith('piensa'): cls+=' tema-piensa'
            elif hl.startswith('errores comunes'): cls+=' tema-errores'
            elif hl.startswith('un ejemplo de tu vida'): cls+=' tema-ejemplo'
            gl+=re.findall(r'gl-b2-\d+',' '.join(ls)) if False else []
            inner=''
            for kind,v in body:
                if kind=='html': inner+=v
                else:
                    for n in v: inner+=figure(ff[int(n)])
            for f in S4FIG.get(hl,[]) if seq==4 else []: inner+=figure(f)
            words+=len(re.sub(r'<[^>]+>',' ',inner).split())
            sid=slug(h)
            if hl.startswith('palabras clave'): continue
            html_parts.append('<section class="%s" id="%s"><h2>%s</h2>%s</section>'%(cls,sid,html.escape(h,quote=False),inner))
        # glosario from palabras clave lines anywhere in part
        allp=' '.join(lines)
        pk=re.findall(r'(?:Palabras clave[^\n]*|Palabras clave \(Glosario\)\n[^\n]*)',part)
        gl=[]
        m2=re.search(r'Palabras clave[^\n]*\n([^\n]*)',part) if seq==4 else re.search(r'\*\*Palabras clave[^\n]*',part)
        if m2: gl=re.findall(r'gl-b2-\d+',m2.group(0))
        por=portada(S4POR[tid]) if seq==4 else portada('s%d-portada-%s'%(seq,tnum))
        wordsall=words+len(re.sub(r'<[^>]+>',' ',idea).split())
        mins=max(1,round(wordsall/130))
        frag='<article class="tema" data-tema="%s" data-secuencia="%d" data-numero="%s" data-lectura="%d" data-glosario="%s">'%(tid,seq,tnum,mins,' '.join(dict.fromkeys(gl)))
        frag+=por+idea+''.join(html_parts)+'</article>\n'
        res.append((tid,ttl,frag,lect,mins,wordsall))
    return res
os.makedirs(BASE+'/temas',exist_ok=True)
for seq,f in [(4,'Secuencia-4.md'),(5,'Secuencia-5.md'),(6,'Secuencia-6.md')]:
    for tid,ttl,frag,lect,mins,w in process(os.path.join(BASE,f),seq):
        open(BASE+'/temas/%s.html'%tid,'w',encoding='utf-8').write(frag)
        print(tid,ttl,'md~',lect,'calc',mins,'palabras',w,'bytes',len(frag),'gl',re.search(r'data-glosario="([^"]*)"',frag).group(1))
