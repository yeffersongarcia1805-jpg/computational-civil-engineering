import sys,re,json
THREE='<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>'
def parts(html):
  h=html[:html.index('<body>')]
  b=html[html.index('<body>')+6:html.index(THREE)]
  rest=html[html.index(THREE)+len(THREE):]
  js=rest[rest.index('<script>')+8:rest.rindex('</script>')]
  title=re.search(r'<title>(.*?)</title>',h).group(1)
  return h,b,js,title
CSS='.lng{font:700 12px/1 var(--fm,ui-monospace,monospace);letter-spacing:.06em;border:1px solid var(--topline,#8886);background:transparent;color:var(--topink,inherit);border-radius:999px;padding:7px 11px;cursor:pointer;margin-left:10px;flex:none}.lng:hover{border-color:var(--acc,#888)}.lng.fx{position:absolute;top:14px;right:16px;z-index:20;color:#fff;border-color:#fff6;background:#0004;backdrop-filter:blur(6px)}'
def combine(en,es,out,back=None):
  he,be,je,te=parts(open(en).read());hs,bs,js_,ts=parts(open(es).read())
  if back is not None:
    for old in ['href="https://claude.ai/artifact/X4q5CPhSJjsHFxVpbskVWg" target="_blank" rel="noopener"']:
      be=be.replace(old,back);bs=bs.replace(old,back)
  for x in (be,bs,je,js_): assert '</script' not in x.lower() and '</template' not in x.lower()
  head=he.replace('<html lang="en">','<html lang="en">').replace('</style>',CSS+'\n</style>',1)
  loader="""<script>
(function(){var L='en';try{var m=location.hash.match(/lang=(en|es)/);L=m?m[1]:(sessionStorage.getItem('ccl')||((navigator.language||'').toLowerCase().indexOf('es')===0?'es':'en'))}catch(e){}
var T=%s;document.documentElement.lang=L;document.title=T[L];
var tp=document.getElementById('b-'+L);document.body.insertBefore(tp.content.cloneNode(true),document.body.firstChild);
var b=document.createElement('button');b.type='button';b.className='lng';b.textContent=L==='es'?'EN':'ES';
b.setAttribute('aria-label',L==='es'?'Read this page in English':'Ver esta página en español');b.title=b.getAttribute('aria-label');
b.addEventListener('click',function(){var o=L==='es'?'en':'es';try{sessionStorage.setItem('ccl',o)}catch(e){}location.hash='lang='+o;location.reload()});
var tn=document.querySelector('.top .tn');if(tn){tn.after(b)}else{b.classList.add('fx');(document.querySelector('header')||document.body).appendChild(b)}
var s=document.createElement('script');s.text=document.getElementById('s-'+L).textContent;document.body.appendChild(s)})();
</script>"""%json.dumps({'en':te,'es':ts},ensure_ascii=False)
  html=head+'<body>\n<template id="b-en">'+be+'</template>\n<template id="b-es">'+bs+'</template>\n'+THREE+'\n<script type="text/plain" id="s-en">'+je+'</script>\n<script type="text/plain" id="s-es">'+js_+'</script>\n'+loader+'\n</body>\n</html>\n'
  open(out,'w').write(html);print(out,len(html))
if __name__=='__main__':
  combine(sys.argv[1],sys.argv[2],sys.argv[3],sys.argv[4] if len(sys.argv)>4 else None)
