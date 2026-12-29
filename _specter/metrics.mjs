// Server-only adapters. Never accept a URL, handle or credential from the browser.
const accounts = [
 ['htb','105032','https://labs.hackthebox.com/api/v4/user/profile/basic/105032'],
 ['thm','Ap0k4L1p5','https://tryhackme.com/api/v2/public-profile?username=Ap0k4L1p5'],
 ['hr','aliferfan','https://www.hackerrank.com/rest/contests/master/hackers/aliferfan/profile']
]
function integer(x,allowZero=false){
 if(typeof x==='string'&&/^#?(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(x.trim()))x=Number(x.trim().replace(/[# ,]/g,''))
 return Number.isSafeInteger(x)&&x>=(allowZero?0:1)?x:null
}
export function metric(key,handle,p){
 if(!p||p.success===false||p.error||p.status===false)return null
 const u=p.model??p.data?.profile??p.profile??p.data??p
 const id=key==='htb'?u.id:u.username??u.userName??u.user?.username??(typeof u.hacker==='string'?u.hacker:null)
 if(id!=null&&String(id).toLowerCase()!==handle.toLowerCase())return null
 if(u.isPrivateProfile===true)return null
 const fields=key==='htb'?[u.ranking,u.global_ranking,u.globalRanking]:
  key==='hr'?[u.hackos,u.hackos_count,u.hackosCount,u.total_hackos,u.totalHackos,u.hackos_balance]:
  [u.ranking?.rank,u.ranking,u.userRank,u.globalRank,u.rank?.current,u.rank,u.leaderboardRank,u.user?.rank,u.user?.ranking]
 for(const field of fields){
  const n=integer(field,key==='hr')
  if(n!==null)return n
 }
 return null
}
const publicLinks={
 htb:'https://profile.hackthebox.com/profile/019fcfbd-0ba6-7277-bd48-499315bcd77c',
 thm:'https://tryhackme.com/p/Ap0k4L1p5'
}
function readable(html){
 return html.replace(/<!--[\s\S]*?-->/g,' ').replace(/<(script|style|template|noscript|svg|head)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,' ')
  .replace(/<[^>]*>/g,' ').replace(/&nbsp;|&#160;|&#xA0;/gi,' ').replace(/&#37;/g,'%').replace(/\s+/g,' ').trim()
}
function profileText(html,handle){
 const text=readable(html)
 if(!text.toLowerCase().split(/[^a-z0-9_]+/).includes(handle.toLowerCase()))return ''
 return text.split(/\b(?:Rooms|Learning|Privacy & Legal)\b/)[0]
}
function exactRank(text,globalOnly=false){
 const label=globalOnly?'(?:world|global|worldwide)\\s+rank(?:ing)?':'(?:(?:world|global|worldwide)\\s+)?rank(?:ing)?'
 const right=new RegExp('\\b'+label+'\\s*:?\\s*#?\\s*(\\d[\\d,]*)(?=\\s|$)(?!\\s*%)','i')
 const left=new RegExp('#(\\d[\\d,]*)\\s*'+label+'\\b','i')
 return integer((text.match(right)||text.match(left))?.[1])
}
export function badgeRank(html,handle){
 return exactRank(profileText(html,handle))
}
export function publicResult(key,html){
 const text=profileText(html,'Ap0k4L1p5')
 if(key==='htb'){
  const rank=exactRank(text,true)
  return rank?{value:rank,kind:'rank'}:{reason:'token-needed'}
 }
 const m=text.match(/\btop\s*(\d{1,3}(?:\.\d+)?)\s*%\s*ranking\b/i)||
  text.match(/\branking\s*:?\s*top\s*(\d{1,3}(?:\.\d+)?)\s*%/i)
 const percent=Number(m?.[1])
 if(m)return percent>0&&percent<=100?{value:percent,kind:'top'}:{reason:'missing-field'}
 const exact=exactRank(text,true)??integer(text.match(/\brank(?:ing)?\s*:?\s*#(\d[\d,]*)(?=\s|$)/i)?.[1])
 if(exact)return {value:exact,kind:'rank'}
 return {reason:'missing-field'}
}
const cache=new Map()
async function readProfile(key,handle,url,request,token='',format='json'){
 const headers={accept:format==='json'?'application/json':'text/html'}
 if(key==='htb'&&url===accounts[0][2]&&token)headers.Authorization='Bearer '+token
 try{
  const r=await request(url,{headers,redirect:'manual',signal:AbortSignal.timeout(5500)})
  if(!r.ok){
   const code=r.status===401?(key==='htb'&&!token?'token-needed':'authentication'):
    r.status===403?'denied':r.status===404?'not-found':r.status===429?'rate-limited':r.status>=300&&r.status<400?'redirect':'service'
   const retry=r.headers.get('retry-after')
   const wait=retry?(/^\d+$/.test(retry)?Number(retry)*1000:Date.parse(retry)-Date.now()):0
   return {reason:code,wait:Number.isFinite(wait)?Math.max(0,wait):0}
  }
  if(format==='page')return publicResult(key,await r.text())
  let value
  if(format==='badge')value=badgeRank(await r.text(),handle)
  else{
   let json
   try{json=await r.json()}catch{return {reason:'non-json'}}
   value=metric(key,handle,json)
  }
  return value===null?{reason:'missing-field'}:{value,kind:key==='hr'?'hackos':'rank'}
 }catch(e){return {reason:e?.name==='TimeoutError'?'timeout':'unreachable'}}
}
async function lookup([key,handle,url],request,options){
 const last=cache.get(key)
 if(last?.until>Date.now())return last.entry
 const token=key==='htb'?options.htbToken?.trim():''
 let result
 if(key==='htb'&&!token){
  result=await readProfile(key,handle,publicLinks.htb,request,'','page')
 }else if(key==='thm'){
  // Prefer an explicit public badge ID when configured. Use the shared
  // profile page for a public ranking without polling the throttled API.
  if(/^\d{1,12}$/.test(options.thmId||'')){
   result=await readProfile(key,handle,'https://tryhackme.com/api/v2/badges/public-profile?userPublicId='+options.thmId,request,'','badge')
  }
  if(!result||['missing-field','not-found'].includes(result.reason)){
   result=await readProfile(key,handle,publicLinks.thm,request,'','page')
  }
 }else result=await readProfile(key,handle,url,request,token)
 const fresh=result.value!=null
 const ttl=fresh?15:result.reason==='rate-limited'?60:30
 const retryAt=Date.now()+Math.max(ttl*60000,result.wait||0)
 const entry=fresh?{key,value:result.value,kind:result.kind,updated:Date.now(),retryAt}:
  {...(last?.entry??{key,value:null}),stale:true,reason:result.reason,retryAt}
 cache.set(key,{entry,until:retryAt})
 console.info('profile-sync '+key+' '+(fresh?'ok-'+result.kind:result.reason))
 return entry
}
export async function getMetrics(request=fetch,options={}){
 return Promise.all(accounts.filter(([key])=>!options.platform||key===options.platform).map(a=>lookup(a,request,options)))
}
