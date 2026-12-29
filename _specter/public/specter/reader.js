const reading=document.getElementById('app').hasAttribute('data-article')
const collectionPaths={'/content/pages/r.html':'Research','/content/pages/m.html':'Medium','/content/pages/writeup.html':'WriteUp'}
function themedURL(url){
 if(!url.startsWith(site))return url
 const u=new URL(url)
 if(collectionPaths[u.pathname])return '/?collection='+collectionPaths[u.pathname]
 if(u.pathname==='/'||u.pathname==='/index.html')return '/'+u.search+u.hash
 return /\.(html?|md)$/i.test(u.pathname)?u.pathname+u.search+u.hash:url
}
// Jekyll has already rendered these pages. Reuse their DOM, including original ids,
// figure paths and tables. No fetch to this page or dependency on a private API.
function readArticle(){
 const path=app.dataset.article
 const source=site.slice(0,-1)+path
 const kind=categories.find(k=>library[k].some(([,url])=>url===source))||collectionPaths[path]||(path==='/me.html'?'Whoami':'Content')
 const back=categories.includes(kind)?'/?collection='+kind:kind==='Whoami'?'/?section=whoami':'/'
 const content=document.getElementById("main_content")||document.querySelector('main, [role="main"]')||document.getElementById("specter-original")
 if(!content)return
 const links=[...content.querySelectorAll('a[href]')]
 for(const link of links){
  if(link.textContent.trim().toUpperCase()==='BACK')link.href=back
  else if(link.hostname==='ap0k4l1p5.github.io')link.href=themedURL(link.href.replace(/^http:/,'https:'))
 }
 const nodes=[...content.childNodes]
 document.body.replaceChildren(app,archive,dock)
 document.body.dataset.design='Specter'
 document.body.classList.toggle('paused',paused)
 dock.hidden=true
 app.innerHTML=specterTop()+body('<div class="reading"><div class="trail"><a class="return" href="'+back+'">Back to '+kind+'</a><span class="tag"><b>&gt;_</b><span class="typed">'+kind.toLowerCase()+'</span><i></i></span></div><div class="document"></div></div>')+bootOverlay()
 $('header .brand').href='/'
 const doc=$('.document')
 if(content.id&&content.id!=='specter-original')doc.id=content.id
 doc.append(...nodes)
 startSpecter()
 if(location.hash){
  try{document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()}catch{}
 }
 if(!paused)doc.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:330})
}
