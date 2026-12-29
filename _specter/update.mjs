// GitHub Actions only. Public output contains an allowlist of fields. No raw API responses.
import {getMetrics} from './metrics.mjs'
import {writeFileSync,existsSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
const previousURL='https://ap0k4l1p5.github.io/specter/badges.json'
const kinds={htb:['rank'],thm:['top','rank'],hr:['hackos']}
function valueOf(item,key,now){
 if(!item||item.key!==key||!kinds[key].includes(item.kind))return null
 const {kind,value,updated}=item
 if(!Number.isSafeInteger(updated)||updated<1||updated>now+60000)return null
 if(kind==='top' ? (!Number.isFinite(value)||value<=0||value>100) :
    (!Number.isSafeInteger(value)||value<(key==='hr'?0:1)))return null
 return {key,kind,value,updated}
}
export function publicFeed(rows,previous=[],now=Date.now()){
 return Object.keys(kinds).map(key=>{
  const row=rows.find(x=>x.key===key)
  const fresh=valueOf(row,key,now)
  if(fresh&&!row.stale)return fresh
  const old=valueOf(previous.find(x=>x?.key===key),key,now)
  // Only carry forward a known value, always labelled as a snapshot.
  return {...(old||{key,value:null}),stale:true}
 })
}
export async function update(request,options,offline=false){
 if(offline)return publicFeed([])
 let previous=[]
 try{
  const r=await request(previousURL,{redirect:'manual',signal:AbortSignal.timeout(5000)})
  if(r.ok){
   const data=await r.json()
   if(Array.isArray(data))previous=data
  }
 }catch{}
 const rows=await getMetrics(request,options)
 return publicFeed(rows,previous)
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const destination='_publish/specter/badges.json'
 if(!existsSync('_publish/specter/app.js'))throw Error('Run build.mjs before update.mjs')
 const data=await update(fetch,{htbToken:process.env.HTB_APP_TOKEN,thmId:process.env.THM_PUBLIC_ID},process.argv.includes('--offline'))
 writeFileSync(destination,JSON.stringify(data)+'\n')
 for(const row of data)console.log(row.key+' '+(row.stale?'snapshot':'synced'))
}
