const feeds=new Map()
function validRecord(key,item){
 if(item?.key!==key||!Number.isSafeInteger(item.updated)||item.updated<1||item.updated>Date.now()+60000)return false
 if(item.kind==='top')return key==='thm'&&Number.isFinite(item.value)&&item.value>0&&item.value<=100
 return Number.isSafeInteger(item.value)&&item.value>=(key==='hr'?0:1)
}
function cachedStats(key){
 try{
  const saved=JSON.parse(localStorage.getItem('specter.profile.'+key))
  if(validRecord(key,saved))return saved
 }catch{}
 return null
}
function displayFeed(key,state){
 const badge=document.querySelector('.award[data-feed="'+key+'"]')
 if(!badge)return
 const {record,checking,reason}=state
 const current=record&&Date.now()-record.updated<45*60000&&!reason
 if(record){
  const top=record.kind==='top'
  badge.querySelector('.metric span').textContent=top?'Ranking':key==='hr'?'Hackos':'Rank'
  badge.querySelector('.metric strong').textContent=top?'Top '+record.value+'%':(key==='hr'?'':'#')+record.value.toLocaleString('en-US')
 }
 const status=checking?'Syncing':current?'Synced':'Snapshot'
 const date=record?' · '+new Date(record.updated).toLocaleString():key==='thm'?' · Public profile, 29 Dec 2026':''
 const note=reason?' · No recent public update':''
 badge.querySelector('.sync').textContent=status
 badge.dataset.sync=status.toLowerCase()
 badge.title=badge.querySelector('.account strong').textContent+' · '+status+date+note
 badge.setAttribute('aria-label',badge.querySelector('.account').innerText+' · '+badge.querySelector('.metric').innerText+date+note)
}
let busy=false,checkAt=0
async function refreshBadges(){
 if(document.hidden||!document.querySelector('.award[data-feed]'))return
 for(const key of ['htb','thm','hr']){
  if(!feeds.has(key))feeds.set(key,{record:cachedStats(key),reason:'cached'})
  displayFeed(key,feeds.get(key))
 }
 if(busy||Date.now()<checkAt)return
 busy=true
 for(const [key,s] of feeds){s.checking=true;displayFeed(key,s)}
 try{
  const response=await fetch('/specter/badges.json',{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(8000)})
  if(!response.ok)throw Error('No published badge file')
  const rows=await response.json()
  if(!Array.isArray(rows))throw Error('Bad data')
  for(const [key,s] of feeds){
   const row=rows.find(x=>x?.key===key)
   s.reason='snapshot'
   if(validRecord(key,row)&&row.updated>=(s.record?.updated||0)){
    s.record=row
    s.reason=row.stale? 'snapshot':null
    try{localStorage.setItem('specter.profile.'+key,JSON.stringify(row))}catch{}
   }
  }
 }catch{for(const s of feeds.values())s.reason='unavailable'}
 finally{
  busy=false;checkAt=Date.now()+15*60000
  for(const [key,s] of feeds){s.checking=false;displayFeed(key,s)}
 }
}
document.addEventListener('visibilitychange',refreshBadges)
window.addEventListener('pageshow',refreshBadges)
setInterval(refreshBadges,60000)
