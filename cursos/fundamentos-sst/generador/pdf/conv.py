import re, json, sys, html, markdown

def extract(path):
    t = open(path).read()
    props = json.loads(re.search(r'<properties>\n(.*?)\n</properties>', t, re.S).group(1))
    body = re.search(r'<content>\n(.*?)\n</content>', t, re.S).group(1)
    return props, body

def clean(body):
    # bloque del PDF antiguo
    body = re.sub(r'<callout icon="📄"[^>]*>.*?</callout>\s*', '', body, count=1, flags=re.S)
    body = re.sub(r'<pdf [^>]*/>\s*', '', body)
    body = re.sub(r'^\s*<callout icon="📋"[^>]*>.*?</callout>\s*', '', body, count=1, flags=re.S)
    body = re.sub(r'<table-of-contents[^>]*/>\s*', '', body)
    # respuestas del instructor: nunca en la versión del alumno
    body = re.sub(r'<toggle[^>]*>\s*🔒.*?</toggle>\s*', '', body, flags=re.S)
    # notas internas de verificación
    body = re.sub(r'<callout[^>]*>\s*<b>Pendiente de verificación:</b>.*?</callout>\s*', '', body, flags=re.S)
    assert 'Nota para el instructor' not in body
    # escapes de Notion que python-markdown no maneja
    body = body.replace('\\<', '&lt;').replace('\\~', '~').replace('\\[', '&#91;').replace('\\]', '&#93;')
    # callouts
    def co(m):
        icon, color, inner = m.group(1), m.group(2), m.group(3)
        return (f'\n<div class="callout {color}" markdown="1">\n<div class="ic">{icon}</div>\n'
                f'<div class="cb" markdown="1">\n\n{inner.strip()}\n\n</div>\n</div>\n')
    body = re.sub(r'<callout icon="([^"]*)" color="([^"]*)">\n?(.*?)</callout>', co, body, flags=re.S)
    body = body.replace('<columns>', '\n<div class="cols" markdown="1">\n').replace('</columns>', '\n</div>\n')
    body = body.replace('<column>', '\n<div class="col" markdown="1">\n\n').replace('</column>', '\n\n</div>\n')
    # otros toggles (si los hubiera): mostrarlos abiertos
    body = re.sub(r'<toggle[^>]*>\n?(.*?)\n(.*?)</toggle>',
                  lambda m: f'\n<div class="tog" markdown="1">\n\n### {m.group(1)}\n\n{m.group(2)}\n\n</div>\n', body, flags=re.S)
    return body

def slug(s): return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')

def build(path, n, banner, out):
    props, body = extract(path)
    body = clean(body)
    md = markdown.Markdown(extensions=['tables', 'md_in_html', 'sane_lists'])
    h = md.convert(body)
    # quitar emojis de encabezados h2 para el índice, añadir ids
    toc = []
    def h2(m):
        txt = m.group(1)
        plain = re.sub(r'<[^>]+>', '', txt)
        i = f's{len(toc)}'
        toc.append((i, html.unescape(plain)))
        return f'<h2 id="{i}">{txt}</h2>'
    h = re.sub(r'<h2>(.*?)</h2>', h2, h)
    # tablas: clase según nº de columnas
    tochtml = '\n'.join(f'<li><a href="#{i}">{html.escape(t)}</a></li>' for i, t in toc)
    title = props['Módulo']
    sub = title.split(' — ', 1)[1]
    norm = ' · '.join(x.replace('Ecuador · ', '').replace('DE 255', 'D.E. 255') for x in props.get('Normativa', []))
    tpl = open('template.html').read()
    page = (tpl.replace('{{BANNER}}', banner).replace('{{TITLE}}', html.escape(title))
               .replace('{{N}}', str(n)).replace('{{SUB}}', html.escape(sub))
               .replace('{{OBJ}}', html.escape(props.get('Objetivo general', '')))
               .replace('{{HORAS}}', str(props.get('Duración (h)', '')))
               .replace('{{NORM}}', html.escape(norm))
               .replace('{{TOC}}', tochtml).replace('{{BODY}}', h))
    open(out, 'w').write(page)

if __name__ == '__main__':
    n = sys.argv[1]
    build(f'm{n}.md', n, f'banner_m0{n}.png', f'm{n}.html')
