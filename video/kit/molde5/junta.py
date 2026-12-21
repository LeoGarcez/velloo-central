# põe movimento.js dentro de compositions/corpo.html (o HyperFrames lê o script embutido na cena). Rode depois de mexer no movimento.js.
import re;p='compositions/corpo.html';s=open(p).read();j=open('movimento.js').read()
i=s.rindex('<script');f=s.rindex('</script>')+9
open(p,'w').write(s[:i]+'<script>\n'+j+'</script>'+s[f:])
