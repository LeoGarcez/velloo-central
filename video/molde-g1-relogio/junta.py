# põe cada mov/<cena>.js dentro de compositions/<cena>.html (o HyperFrames lê o script embutido na cena). Rode depois de mexer num mov/*.js.
import re, os
for c in ['relogio', 'celular', 'fecho']:
    p = 'compositions/%s.html' % c; m = 'mov/%s.js' % c
    if not (os.path.exists(p) and os.path.exists(m)): continue
    s = open(p).read(); j = open(m).read()
    i = s.rindex('<script'); f = s.rindex('</script>') + 9
    open(p, 'w').write(s[:i] + '<script>\n' + j + '</script>' + s[f:])
