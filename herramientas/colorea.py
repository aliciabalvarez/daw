"""Colorea código JS o HTML con clases tipo VS Code (Dark+). Devuelve HTML escapado."""
import html, re

KW_CTRL = {'if','else','return','for','while','do','switch','case','break','continue','try','catch','finally','throw'}
KW_DECL = {'const','let','var','function','new','typeof','instanceof','class','this','true','false','null','undefined','in','of'}
BUILTIN = {'window','document','location','navigator','Math','Date','String','Number','Boolean','console','parseInt','parseFloat','self','history','screen','alert','prompt','confirm'}

JS_RE = re.compile(r'''
 (?P<com>/\*.*?\*/|//[^\n]*)
|(?P<str>"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)
|(?P<num>\b\d+(?:\.\d+)?\b)
|(?P<id>[A-Za-z_$][\w$]*)
|(?P<otro>\s+|.)
''', re.S | re.X)

def e(t): return html.escape(t, quote=False)
def sp(cls, t): return f'<span class="{cls}">{e(t)}</span>'

def js(src):
    out = []; toks = list(JS_RE.finditer(src))
    for i, m in enumerate(toks):
        k, t = m.lastgroup, m.group()
        if k == 'com': out.append(sp('c-com', t))
        elif k == 'str': out.append(sp('c-str', t))
        elif k == 'num': out.append(sp('c-num', t))
        elif k == 'id':
            prev = src[:m.start()].rstrip()[-1:] ; nxt = src[m.end():].lstrip()[:1]
            if t in KW_CTRL: out.append(sp('c-ctl', t))
            elif t in KW_DECL: out.append(sp('c-kw', t))
            elif nxt == '(' : out.append(sp('c-fn', t))
            elif t in BUILTIN and prev != '.': out.append(sp('c-obj', t))
            else: out.append(sp('c-var', t))
        else: out.append(e(t))
    return ''.join(out)

HTML_RE = re.compile(r'(?P<com><!--.*?-->)|(?P<tag><[^>]+>)|(?P<txt>[^<]+)', re.S)
ATTR_RE = re.compile(r'(\s+)([\w:-]+)(?:(=)("[^"]*"|\'[^\']*\'|[^\s>]+))?')

def tag(t):
    m = re.match(r'(</?|<!)([\w!-]+)(.*?)(/?>)$', t, re.S)
    if not m: return e(t)
    a, name, rest, b = m.groups()
    out = sp('c-pun', a) + sp('c-tag', name)
    pos = 0
    for am in ATTR_RE.finditer(rest):
        out += e(rest[pos:am.start()])
        ws, n, eq, v = am.groups()
        out += e(ws) + sp('c-att', n) + (e(eq) + sp('c-str', v) if eq else '')
        pos = am.end()
    return out + e(rest[pos:]) + sp('c-pun', b)

def htm(src):
    out = []; pos = 0
    while pos < len(src):
        m = HTML_RE.match(src, pos)
        k, t = m.lastgroup, m.group()
        if k == 'com': out.append(sp('c-com', t))
        elif k == 'tag':
            out.append(tag(t))
            low = t.lower()
            if low.startswith('<script') and 'src=' not in low:
                fin = src.lower().find('</script', m.end())
                fin = len(src) if fin < 0 else fin
                out.append(js(src[m.end():fin])); pos = fin; continue
        else: out.append(e(t))
        pos = m.end()
    return ''.join(out)
