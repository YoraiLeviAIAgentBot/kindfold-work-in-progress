import re,os
from html import escape as e
def inl(s):
    s=e(s,quote=False).replace('"','&quot;')
    s=re.sub(r'`([^`]+)`',r'<span style="font-family:ui-monospace,Menlo,monospace;background:#f1f1f5">\1</span>',s)
    s=re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',s)
    s=re.sub(r'\[([^\]]+)\]\(((?:https?://|[\w./-]+\.html)[^)\s]*)\)',r'<a href="\2" style="color:#1f5fbf">\1</a>',s)
    return s.replace('&lt;br&gt;','<br>').replace('\\|','|')
def md(txt,base,root=None):
    """-> list of (title, html): each '## ' is a box of its own"""
    B=[['',[]]]; L=txt.split('\n'); i=0
    while i<len(L):
        l=L[i]
        if l.startswith('```'):
            j=i+1
            while j<len(L) and not L[j].startswith('```'): j+=1
            B[-1][1].append('<pre style="margin:6px 0;padding:8px;font:14px/1.4 ui-monospace,Menlo,monospace;white-space:pre-wrap;background:#fbfbfd;color:#16161a;border:1px solid #d5d9e2;border-radius:6px">'+e('\n'.join(L[i+1:j]),quote=False)+'</pre>'); i=j+1; continue
        m=re.match(r'(#{1,6}) (.*)',l)
        if m:
            if len(m[1])<=2: B.append([m[2],[]])
            else: B[-1][1].append(f'<div style="font-weight:800;margin-top:8px">{inl(m[2])}</div>')
        elif re.match(r'\s*\|.*\|\s*$',l):
            j=i; T=[]
            while j<len(L) and re.match(r'\s*\|.*\|\s*$',L[j]): T.append([x.strip() for x in re.split(r'(?<!\\)\|',L[j].strip()[1:-1])]); j+=1
            hd=len(T)>1 and all(re.fullmatch(r':?-+:?',x or '-') for x in T[1])
            b=lambda r,g: '<tr>'+''.join(f'<{g} style="border-top:1px solid #d5d9e2;padding:4px 8px 4px 0;text-align:left;vertical-align:top">{inl(x)}</{g}>' for x in r)+'</tr>'
            B[-1][1].append('<table style="border-collapse:collapse;width:100%;color:#16161a">'+(b(T[0],'th')+''.join(b(r,'td') for r in T[2:]) if hd else ''.join(b(r,'td') for r in T))+'</table>'); i=j; continue
        elif (m:=re.match(r'!\[[^\]]*\]\(([^)]+)\)\s*$',l)):
            f=os.path.realpath(os.path.join(base,m[1])); home=os.path.realpath(root or base)      # only pictures out of the drawn folder
            v=''
            if f.startswith(home+os.sep) and f.endswith('.svg') and os.path.isfile(f):      # ask first, then open: a pipe would never end
                try:
                    with open(f,encoding='utf8') as o: v=o.read()
                except (OSError,UnicodeDecodeError): pass
            if '<svg' in v: B[-1][1].append('<div style="margin:6px 0">'+re.sub(r'<svg\b','<svg style="max-width:100%;height:auto"',v[v.index('<svg'):],count=1)+'</div>')
            else: B[-1][1].append(f'<div style="background:#b3261e;color:#fff;padding:4px 8px"><b>can’t be drawn:</b> {e(m[1])}</div>')
        elif re.match(r'\s*[-*] ',l): B[-1][1].append(f'<div style="padding-left:14px">· {inl(re.sub(r"^ *[-*] ","",l))}</div>')
        elif l.strip(): B[-1][1].append(f'<div style="margin:4px 0">{inl(l)}</div>')
        i+=1
    return [(t,''.join(h)) for t,h in B if h]
