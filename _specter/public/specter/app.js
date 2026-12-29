const $=s=>document.querySelector(s),app=$('#app'),archive=$('#archive'), dock=$('#chooser')
const themes=['Specter','Nightshift','Orbit','Blueprint','Shell'],categories=Object.keys(library)
let design=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,animation,time=0,selected='',mobile=false
const anchor=(url,label,cls='',href=themedURL(url))=>`<a class="${cls}" href="${href}" ${href.startsWith('https:')?'target="_blank" rel="noopener noreferrer"':''}>${label}</a>`
const brand=`<a class="brand" href="#home">${logo}<span>prof<span class="dot">.</span>apokalips</span></a>`
const nav=`<nav aria-label="Sections">${['Home','Content','Whoami'].map((v,i)=>`<a href="#${v.toLowerCase()}" ${i?'':'class="active"'}>${v}</a>`).join('')}</nav>`
const mail=anchor(socials[4][2],icon('mail')+'Contact','mail')
const header=`<header><div class="container">${brand}${nav}${mail}</div></header>`
const tag=`<div class="tag"><b>&gt;_</b><span class="typed">${tagline}</span><i></i></div>`
const greeting=`<h1>WELCOME <span>COMRADE!</span> <small>🐱‍💻</small></h1>`
const quote=`<p class="intro">${intro}</p>`
const actions=(folder=false)=>`<div class="actions">${categories.map(k=>`<button data-open="${k}">${icon(folder?'folder':k)}${k}</button>`).join('')}</div>`
const stack=`<div class="stack">${skills.map(([label,img,list])=>`<article><h3>${icon(img)}${label}</h3><div class="logos">${list.map(([name,id])=>`<span data-name="${name}" tabindex="0"><img class="${id}" src="/specter/icons/${id}.png" alt="${name}"><em>${name}</em></span>`).join('')}</div></article>`).join('')}</div>`
const badges=`<div class="badges">${profiles.map(([name,url,img])=>anchor(url,icon(img)+name)).join('')}</div>`
const section=(id,body)=>`<section id="${id}"><h2>${id.toUpperCase()}<span>:~$</span></h2>${body}</section>`
const skillsBlock=section('home',stack+badges)
const posts=section('content',`<div class="collections">${categories.map(k=>`<button data-open="${k}">${icon(k)}<strong>${k}</strong><span>${library[k].length}</span></button>`).join('')}</div>`)
const who=section('whoami',`<p>Anything connected to me.</p><div class="links">${socials.map(([label,name,url])=>anchor(url,'<span>'+label+':</span> '+name)).join('')}</div>`)
const body=(html)=>`<main class="container">${html}</main>`
const dust=(n=45)=>'<div class="dust" aria-hidden="true">'+Array.from({length:n},(_,i)=>`<i style="left:${(i*41.53)%100}%;top:${(i*23.73)%100}%;animation-delay:-${i*.73}s;animation-duration:${4+i%7}s"></i>`).join('')+'</div>'
function night(){return header+`<div class="hero"><div class="rain">${dust(120)}</div><div class="container">
<div class="window"><div class="bar">${icon('term')}prof.apokalips<span></span><button aria-label="Minimize" data-min>−</button><button aria-label="Maximize" data-max>□</button></div>
<div class="copy">${tag}${greeting}${quote}${actions(true)}</div></div>
<div class="shortcuts"><a href="#home">${icon('monitor')}Home</a><a href="#content">${icon('folder')}Content</a><a href="#whoami">${icon('user')}Whoami</a></div>
</div></div>`+body(posts+skillsBlock+who)}
function orbit(){return header+`<div class="hero">${dust(115)}<canvas aria-hidden="true"></canvas><div class="copy">${tag}${greeting}${quote}${actions()}</div></div>`+body(posts+skillsBlock+who)}
function blueprint(){return `<div class="paper">${header}<div class="sheet"><div class="hero"><div class="copy">${tag}${greeting}${quote}</div>${chip()}</div>${body(posts+skillsBlock+who)}</div></div>`}
function shell(){return header+body(`<div class="terminal"><div class="hero">${pixelCat()}<div class="copy">${tag}${greeting}${quote}</div></div>
<form id="cli"><label for="cmd">prof.apokalips:~$</label><input id="cmd" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Type help" maxlength="70"><button aria-label="Run command">Enter</button></form>
<output aria-live="polite"></output></div><div class="panes">${skillsBlock}<div>${posts}${who}</div></div>`)}
function controls(){
 dock.innerHTML=`<div class="select" role="group" aria-label="Choose design">${themes.map((n,i)=>`<button data-choice="${i}" aria-label="${i+1} ${n}" aria-pressed="${design===i}"><span>0${i+1}</span><strong>${n}</strong></button>`).join('')}</div><div class="tools"><button data-motion aria-label="${paused?'Play':'Pause'} animations" title="${paused?'Play':'Pause'} animations">${icon(paused?'play':'pause')}</button><button data-mobile title="${mobile?'Desktop':'Phone'} preview" aria-label="${mobile?'Desktop':'Phone'} preview">${icon(mobile?'desktop':'phone')}</button><button data-hide title="Hide design picker" aria-label="Hide design picker">${icon('hide')}</button></div><button class="show" data-hide aria-label="Show design picker">${icon('layers')} 0${design+1} ${themes[design]}</button>`
}
function render(n){
 cleanup()
 design=n
 if(archive.open)archive.close()
 cancelAnimationFrame(animation)
 document.body.dataset.design=themes[design]
 document.body.classList.toggle('paused',paused)
 controls()
 selected=''
 if(mobile){
 app.innerHTML='<iframe title="Phone preview" src="?embedded=1&design='+(design+1)+'&pause='+Number(paused)+'"></iframe>'
 }else{
 app.innerHTML=[specter,night,orbit,blueprint,shell][design]()
 document.querySelectorAll('.logos img').forEach(i=>i.onerror=()=>i.parentElement.classList.add('missing'))
 if($('#cli'))$('#cli').onsubmit=command
 if($('canvas'))runGlobe()
 if(!design){startSpecter();refreshBadges()}
 if(!paused&&design){
 app.animate([{opacity:.5},{opacity:1}],{duration:260})
 let label=$('.typed')
 label.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:650,easing:'steps(22)'})
 }
 }
 window.scrollTo({top:0,behavior:'instant'})
}
function runGlobe(){
 const draw=globe($('canvas'))
 let prev=0
 function tick(t){
  if(!paused&&prev&&scrollY<innerHeight)time+=Math.min(100,t-prev)
  if(!prev||!paused&&scrollY<innerHeight)draw(time)
  prev=t
  animation=requestAnimationFrame(tick)
 }
 tick(performance.now())
}
function showPage(page){
 if(!categories.includes(page))return
 selected=page
 archive.innerHTML=`<div class="modalHead"><span>${icon('folder')}CONTENT:~$</span><button autofocus data-close aria-label="Close">${icon('close')}</button></div><div class="modalbody"><div class="tabs">${categories.map(k=>`<button data-open="${k}" aria-pressed="${page===k}">${k}</button>`).join('')}</div><h2 id="pageTitle">${page}.</h2><div class="entries">${library[page].map(([title,url])=>anchor(url,icon('WriteUp')+'<span>'+title+'</span>')).join('')}</div><p>Soon!</p><button class="back" data-close>BACK</button></div>`
 if(!archive.open)archive.showModal()
 else { archive.querySelector('[aria-pressed=true]').focus(); if(!paused)archive.querySelector('.entries').animate([{opacity:.3,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:240}) }
 archive.scrollTop=0
}
function jump(id){
 const el=document.getElementById(id)
 el.scrollIntoView({behavior:paused?'instant':'smooth'})
 if(!paused)el.animate([{opacity:.5,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:680})
}
function command(e){
 e.preventDefault()
 const q=$('#cmd').value.trim().toLowerCase(),out=$('output')
 $('#cmd').value=''
 const page=categories.find(k=>q===k.toLowerCase())
 out.textContent=''
 if(page)showPage(page)
 else if(['home','content','whoami'].includes(q))jump(q)
 else if(q==='help')out.textContent='home  ·  content  ·  writeup  ·  medium  ·  research  ·  whoami  ·  clear'
 else if(q&&q!=='clear')out.textContent='Unknown command. Type help for commands.'
}
const params=new URLSearchParams(location.search),embedded=params.has('embedded')&&parent!==window
if(!params.has("design"))dock.hidden=true
if(embedded){
 dock.hidden=true
 document.body.classList.add('embedded')
 paused=params.get('pause')==='1'
 window.addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==parent||typeof e.data.paused!=='boolean')return
 paused=e.data.paused
 document.body.classList.toggle('paused',paused)})
}
function choose(index){
 history.replaceState(null,'','?design='+(index+1))
 render(index)
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button,a')
 if(e.target===archive){
 let box=archive.getBoundingClientRect()
 if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)archive.close()
 }
 if(!b)return
 if(b.matches('[data-choice]'))choose(+b.dataset.choice)
 if(b.matches('[data-open]'))showPage(b.dataset.open)
 if(b.matches('[data-close]'))archive.close()
 if(b.matches('[data-hide]'))dock.classList.toggle('hidden')
 if(b.matches('[data-motion]')){
 paused=!paused;document.body.classList.toggle('paused',paused);controls()
 $('iframe')?.contentWindow.postMessage({paused},location.origin)
 }
 if(b.matches('[data-mobile]')){
 mobile=!mobile;document.body.classList.toggle('mobile',mobile);render(design)
 }
 if(b.matches('[data-min]')){
 const minimized=$('.window').classList.toggle('minimized')
 b.setAttribute('aria-label',minimized?'Restore':'Minimize');b.textContent=minimized?'+':'−'
 }
 if(b.matches('[data-max]')){
 let win=$('.window');win.classList.remove('minimized');win.classList.toggle('maximized')
 $('[data-min]').textContent='−';$('[data-min]').setAttribute('aria-label','Minimize')
 b.setAttribute('aria-label',win.classList.contains('maximized')?'Restore size':'Maximize')
 }
 if(!reading&&b.matches('a[href^="#"]')){
 e.preventDefault()
 if(b.classList.contains('brand')||b.closest('nav')&&b.hash==='#home')window.scrollTo({top:0,behavior:paused?'instant':'smooth'})
 else jump(b.hash.slice(1))
 }
})
document.addEventListener('keydown',e=>{
 if(dock.hidden||document.body.classList.contains('booting')||embedded||e.altKey||e.metaKey||e.ctrlKey||e.target.matches('input')||archive.open)return
 if(/^[1-5]$/.test(e.key))choose(+e.key-1)
})
document.addEventListener('scroll',()=>{
 if(mobile)return
 let current='home'
 for(const s of document.querySelectorAll('section'))if(s.id!=='home'&&s.getBoundingClientRect().top<innerHeight*.35)current=s.id
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-2&&scrollY>20)current='whoami'
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+current))
},{passive:true})
document.addEventListener('pointermove',e=>{
 if(design!==0||paused||mobile||!$('.art')||e.pointerType!=='mouse')return
 $('.art').style.translate=((e.clientX/innerWidth-.5)*14)+'px '+((e.clientY/innerHeight-.5)*8)+'px'
})
if(reading)readArticle()
else render([1,2,3,4,5].includes(+params.get('design'))?+params.get('design')-1:0)


if(!reading&&params.has('collection'))showPage(params.get('collection'))
if(!reading&&params.get("section")==="whoami")jump("whoami")
