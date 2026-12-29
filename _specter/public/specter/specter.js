// Fallback snapshots from the supplied badges and the TryHackMe public profile (2026-12-29).
const results=[
 ['Ap0k4L1p5','Rank','#994'],
 ['Ap0k4L1p5','Ranking','Top 55%'],
 ['Pr0f. Ap0k4L1p5','Hackos','101'],
 ['Bug bounty','Rank','Undisclosed'],
 ['Bug bounty','Rank','Undisclosed']
]
const badgeMarks=[
 '<path d="M20 3 35 11.5V29L20 37 5 29V11.5ZM5 11.5l15 8.7 15-8.7M20 20v17"/>',
 '<path d="M10 26a7 7 0 0 1-1-14 10 10 0 0 1 19 1 6.5 6.5 0 1 1 2 13H18m-3-5 3-4m3 15 3-4m-13 4 3-4m13 7 1-1m-11 2 1-1"/>',
 '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M20 2 36 11V29L20 38 4 29V11ZM12 14l3-4 4 4h-2v4h6v-6h4v14h2l-4 4-4-4h2v-5h-6v7h-4V14Z"/>',
 '<path stroke="none" fill="currentColor" d="M6 2h5v4l9 8 9-8V2h5v6l-11 10v3h-6v-3L6 8zm0 11 6 5v12l5-4v-3h6v3l5 4V18l6-5v24h-6l-8-7-8 7H6z"/>',
 '<g stroke-width="2.8" stroke-linejoin="miter"><path d="M10 3q6 0 14 10M30 3q-6 0-14 10M10 22Q0 21 5 10l13 6m12 6q10-1 5-12L12 21q0 10 8 16 8-6 8-16l-6-3"/></g>'
]
const awardsList=[...profiles,['YesWeHack','https://www.yeswehack.com/'],['Intigriti','https://www.intigriti.com/']]
function achievements(){
 return '<div class="awards" role="group" aria-label="Profile achievements">'+awardsList.map(([name,url],i)=>{
  const [alias,label,score]=results[i]
  return `<a href="${url}" class="award" ${i<3?'data-feed="'+['htb','thm','hr'][i]+'"':''} target="_blank" rel="noopener noreferrer" title="${name} · ${i<3?"Checking profile…":"Rank undisclosed"}">
   <svg class="medal" aria-hidden="true" viewBox="0 0 72 78" fill="none" stroke="currentColor">
   <path d="M36 2 67 19V57L36 76 5 57V19Z" fill="currentColor" fill-opacity=".075" stroke-opacity=".65"/>
   <path d="M36 7 63 22V55L36 70 9 55V22Z" stroke-opacity=".38"/>
   <path d="M5 34V19L20 11M52 11 67 19V34M6 49v8l30 18 30-18v-8" stroke-width="2.5"/>
   <path d="m28 59 8 5 8-5m-13-3 5 3 5-3" stroke-width="2"/>
   <g transform="translate(16 14)" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round">${badgeMarks[i]}</g></svg>
   <span class="account"><strong>${name}</strong><span>${alias}</span></span>
   <span class="metric"><span>${label}</span><strong>${score}</strong>${i<3?'<small class="sync">Snapshot</small>':''}</span>
  </a>`
 }).join('')+'</div>'
}
function specterTop(){
 return `<header><div class="container">${brand}
 <div class="system" aria-label="System monitor">
 <span>SYS.MON</span><svg viewBox="0 0 74 24" aria-hidden="true"><polyline points="0,15 74,15" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
 <span class="fps">– FPS</span><time></time>
 </div>
 <div class="quick"><button data-replay aria-label="Replay boot log" title="Replay boot log">${icon('term')}</button>
 <button data-motion class="motion" title="Pause animations" aria-label="Pause animations">${icon('pause')}</button>${mail}</div>
 </div></header>`
}
function specter(){
 return specterTop()+`<div class="hero"><div class="container"><div class="art"><img src="/specter/professor.png" decoding="async" alt="Professor Apokalips in a gold plague doctor mask, tipping his hat" fetchpriority="high"><div class="slice"></div>${dust()}</div>
 <div class="copy">${tag}<h1 aria-label="WELCOME COMRADE! 🐱‍💻">${lettering('WELCOME')}${lettering('COMRADE!')}</h1>${quote}${specterActions()}</div>
 </div></div>`+body(achievements()+section('home',stack)+posts+who)+bootOverlay()
}
function bootOverlay(){
 return `<button class="boot" hidden aria-label="Skip boot log">
 <span class="boot-inner"><span class="brand">${logo}<span>prof<span class="dot">.</span>apokalips</span></span>
 <span class="boot-text" aria-hidden="true"></span><span class="meter"></span>
 <span class="skip">Click to skip</span></span></button>`
}
let cleanup=()=>{}
function startSpecter(){
 const boot=$('.boot'),motion=$('.motion'),monitor=$('.system')
 const heads=reading?[]:[...document.querySelectorAll('#app section h2')]
 const targets=[$('.tag'),...heads]
 const caret=$('.tag i')
 caret.setAttribute('aria-hidden','true')
 const seen=new Set(),stops=new Set()
 let lastSection,observer,scrollFrame,frames=0,monitorFrame=0,lastFrame=0,clockTimer,bootTimer,bootDone=false

 const key='prof.apokalips.specter.first-visit.v1'
 const wide=matchMedia('(min-width:1050px)')
 const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kuala_Lumpur',hourCycle:'h23',hour:'2-digit',minute:'2-digit',second:'2-digit'})
 const graph=[]
 function measure(t){
  if(!lastFrame){lastFrame=t;monitorFrame=requestAnimationFrame(measure);return}
  frames++
  if(t-lastFrame>=650){
   const fps=Math.round(1000*frames/(t-lastFrame))
   monitor.querySelector('.fps').textContent=fps+' FPS'
   graph.push(fps)
   if(graph.length>25)graph.shift()
   const max=Math.max(2,...graph),min=Math.min(...graph)
   const delta=Math.max(4,max-min)
   monitor.querySelector('polyline').setAttribute('points',graph.map((y,i)=>(72-(graph.length-1-i)*3)+','+(12-17*(y-(max+min)/2)/delta)).join(' '))
   lastFrame=t;frames=0
  }
  monitorFrame=requestAnimationFrame(measure)
 }
 function clockTick(){monitor.querySelector('time').textContent=clock.format(new Date())+' MYT'}
 function syncMonitor(){
  clearInterval(clockTimer);cancelAnimationFrame(monitorFrame)
  lastFrame=0;frames=0;graph.length=0
  if(!wide.matches||document.hidden)return
  clockTick();monitor.querySelector('.fps').textContent='– FPS'
  if(!paused){
   clockTimer=setInterval(clockTick,1000)
   monitorFrame=requestAnimationFrame(measure)
  }else monitor.querySelector('.fps').textContent='PAUSED'
 }
 function type(el,str,rate,delay=0,decrypt=false){
  el.textContent=''
  const alphabet='01<>/!#%*+-'
  let count=-delay
  function end(){clearInterval(handle);el.textContent=str;stops.delete(end)}
  function next(){
   if(count>=str.length||paused){end();return}
   if(count>=0){
    const prefix=str.slice(0,count)
    const scrambled=decrypt?[...str.slice(count)].map(()=>alphabet[Math.floor(Math.random()*alphabet.length)]).join(''):''
    el.textContent=prefix+scrambled
   }
   count++
  }
  const handle=setInterval(next,rate)
  stops.add(end);next()
 }
 function reveal(h){
  if(!h||seen.has(h))return
  seen.add(h)
  const name=h.closest('section').id.toUpperCase()
  h.setAttribute('aria-label',name+':~$')
  h.innerHTML='<b aria-hidden="true"></b><span aria-hidden="true"></span>'
  if(h===lastSection)h.append(caret)
  if(paused){h.firstChild.textContent=name;h.children[1].textContent=':~$';return}
  type(h.firstChild,name,62,0,true)
  type(h.children[1],':~$',74,Math.ceil(name.length*.62))
 }
 function focusSection(){
  scrollFrame=0
  const bottom=document.documentElement.scrollHeight-innerHeight
  // When the whole lower stack fits, let each prompt own part of the remaining scroll.
  if(!heads.length)return
  const lastTop=heads.at(-1).getBoundingClientRect().top+scrollY
  const line=Math.max(innerHeight*.48,lastTop-bottom+Math.min(42,bottom*.07))
  let current=targets[0]
  for(const h of heads){
   if(scrollY>0&&h.getBoundingClientRect().top<=line)current=h
  }
  if(scrollY>0&&bottom-scrollY<5)current=heads.at(-1)
  if(current===targets[0]&&current.getBoundingClientRect().bottom<0&&heads[0].getBoundingClientRect().top<innerHeight*.92)current=heads[0]
  if(current!==lastSection){
   if(current!==targets[0])reveal(current)
   current.append(caret);lastSection=current
  }
 }
 function onScroll(){
  if(!scrollFrame&&bootDone)scrollFrame=requestAnimationFrame(focusSection)
 }
 function startContent(){
  if(bootDone)return
  bootDone=true
  if(!paused)type($('.typed'),reading?$('.typed').textContent:tagline,29,0,reading)
  observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){reveal(entry.target);observer.unobserve(entry.target)}
  }),{rootMargin:'0px 0px -4% 0px'})
  heads.forEach(h=>observer.observe(h))
  focusSection()
 }
 function finishBoot(){
  clearInterval(bootTimer)
  boot.hidden=true
  document.body.classList.remove('booting')
  document.querySelectorAll('#app > :not(.boot)').forEach(el=>el.inert=false)
  if(bootDone)$('[data-replay]').focus({preventScroll:true})
  startContent()
 }
 function launch(){
  if(!boot.hidden)return
  const lines=['Loading display','Mounting profile','Indexing '+Object.values(library).flat().length+' entries','Starting interface','Welcome, Comrade!']
  const log=boot.querySelector('.boot-text')
  log.replaceChildren()
  document.body.classList.add('booting')
  document.querySelectorAll('#app > :not(.boot)').forEach(el=>el.inert=true)
  boot.hidden=false;boot.focus({preventScroll:true})
  try{localStorage.setItem(key,'seen')}catch{}
  let i=0
  function step(){
   if(i===lines.length){finishBoot();return}
   const row=document.createElement('span')
   row.innerHTML='<b>[ OK ]</b> '+lines[i++]
   log.append(row)
   boot.style.setProperty('--progress',i/lines.length)
  }
  if(paused){while(i<lines.length)step();bootTimer=setTimeout(finishBoot,2800)}
  else {step();bootTimer=setInterval(step,440)}
 }
 function escape(e){if(e.key==='Escape'&&!boot.hidden)finishBoot()}
 function syncMotion(){
  const label=paused?'Play animations':'Pause animations'
  motion.title=label;motion.setAttribute('aria-label',label)
  motion.innerHTML=icon(paused?'play':'pause')
  if(paused)for(const stop of stops)stop()
  syncMonitor()
 }
 $('[data-replay]').onclick=launch
 boot.onclick=finishBoot
 document.addEventListener('keydown',escape)
 document.addEventListener('visibilitychange',syncMonitor)
 wide.addEventListener('change',syncMonitor)
 window.addEventListener('scroll',onScroll,{passive:true})
 window.addEventListener('resize',onScroll)
 const mutation=new MutationObserver(syncMotion)
 mutation.observe(document.body,{attributes:true,attributeFilter:['class']})
 syncMotion()
 let show=!embedded&&!paused
 try{if(localStorage.getItem(key))show=false}catch{}
 if(show)launch();else startContent()
 cleanup=()=>{
  clearInterval(bootTimer);clearInterval(clockTimer);cancelAnimationFrame(monitorFrame)
  cancelAnimationFrame(scrollFrame);observer?.disconnect();mutation.disconnect()
  for(const stop of stops)stop()
  wide.removeEventListener('change',syncMonitor)
  document.removeEventListener('keydown',escape)
  document.removeEventListener('visibilitychange',syncMonitor)
  window.removeEventListener('scroll',onScroll)
  window.removeEventListener('resize',onScroll)
  document.body.classList.remove('booting')
  cleanup=()=>{}
 }
}

function specterActions(){
 const symbols=[
  '<path d="M6 2h13l7 7v20H6zM18 2v8h8"/><path d="M11 15h10m-10 5h10m-10 5h5"/>',
  '<g stroke="none" fill="currentColor"><ellipse cx="8.5" cy="16" rx="8" ry="9"/><ellipse cx="22" cy="16" rx="4.25" ry="8.6"/><ellipse cx="29.5" cy="16" rx="1.9" ry="7.7"/></g>',
  '<path d="M10 3h12m-10 0v9L4.3 25a2.5 2.5 0 0 0 2.2 4h19a2.5 2.5 0 0 0 2.2-4L20 12V3M8.4 19h15.2"/><circle cx="13" cy="24" r="1" fill="currentColor"/><circle cx="18" cy="22" r=".7" fill="currentColor"/>'
 ]
 return '<div class="actions glyphs" role="group" aria-label="Content shortcuts">'+categories.map((k,i)=>
  `<button type="button" data-open="${k}" aria-label="${k}" aria-haspopup="dialog" style="--delay:${i*1.3}s">
   <svg width="32" height="32" viewBox="0 0 32 32" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbols[i]}</svg>
   <span aria-hidden="true">${k}</span></button>`
 ).join('<i aria-hidden="true"></i>')+'</div>'
}
