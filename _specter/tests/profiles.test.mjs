import test from 'node:test'
import assert from 'node:assert/strict'
import {metric,getMetrics,publicResult} from '../metrics.mjs'
test('validates account and metric without confusing a level with a rank',()=>{
 assert.equal(metric('htb','105032',{profile:{rank:'Pro Hacker',ranking:44,id:105032}}),44)
 assert.equal(metric('htb','105032',{profile:{id:111,ranking:22}}),null)
 assert.equal(metric('thm','Ap0k4L1p5',{data:{username:'ap0k4l1p5',rank:'#1,000'}}),1000)
 assert.equal(metric('thm','Ap0k4L1p5',{data:{points:27,rank:0}}),null)
 assert.equal(metric('hr','aliferfan',{model:{username:'aliferfan',hackos:0}}),0)
 assert.equal(metric('hr','aliferfan',{model:{username:'aliferfan',points:107}}),null)
})
test('refreshes independently and preserves previous successful values on failure',async t=>{
 t.mock.timers.enable({apis:['Date'],now:10000000})
 const sample=async url=>url.includes('tryhackme')?new Response('Ap0k4L1p5 Rank #2'):url.includes('hackerrank')?Response.json({model:{hackos:13}}):new Response('Ap0k4L1p5 Global Rank #76')
 const rows=await getMetrics(sample)
 assert.deepEqual(rows.map(r=>r.value),[76,2,13])
 assert.deepEqual(await getMetrics(()=>{throw Error()}),rows)
 t.mock.timers.tick(16*60*1000)
 const next=await getMetrics(async url=>url.includes('tryhackme')?new Response('Ap0k4L1p5 World rank #1'):new Response(null,{status:403}))
 assert.deepEqual(next.map(r=>r.value),[76,1,13])
 assert.deepEqual(next.map(r=>!!r.stale),[true,false,true])
})
test('only sends a token to the configured HTB profile and never follows a redirect',async()=>{
 const {getMetrics}=await import('../metrics.mjs?token-test')
 const calls=[]
 const rows=await getMetrics(async(url,config)=>{
  calls.push([url,config.headers.Authorization,config.redirect])
  if(url.includes('hackthebox'))return new Response(null,{status:302})
  return Response.json({model:{score:9999}})
 },{htbToken:'test-only'})
 assert.equal(calls.length,3)
 assert.deepEqual(calls[0],['https://labs.hackthebox.com/api/v4/user/profile/basic/105032','Bearer test-only','manual'])
 assert.ok(calls.slice(1).every(([,auth])=>auth===undefined))
 assert.equal(rows[0].reason,'redirect')
 assert.equal(rows[2].reason,'missing-field')
 assert.ok(!JSON.stringify(rows).includes('test-only'))
})
test('validates the identity and rank on a public TryHackMe badge',async()=>{
 const {badgeRank,getMetrics}=await import('../metrics.mjs?embed-test')
 const page='<h3>Ap0k4L1p5</h3><div>Rank: <strong>#10,599</strong></div>'
 assert.equal(badgeRank(page,'Ap0k4L1p5'),10599)
 assert.equal(badgeRank(page,'another'),null)
 assert.equal(badgeRank(page.replace('#10,599','5%'),'Ap0k4L1p5'),null)
 const rows=await getMetrics(async url=>url.includes('userPublicId=123')?new Response(page):Response.json({data:{}}),{platform:'thm',thmId:'123'})
 assert.equal(rows.length,1)
 assert.equal(rows[0].value,10599)
})
test('missing access and network errors are distinguished without inventing scores',async()=>{
 const {getMetrics}=await import('../metrics.mjs?status-test')
 const rows=await getMetrics(async url=>{
  if(url.includes('hackthebox'))return new Response(null,{status:401})
  if(url.includes('tryhackme'))return new Response(null,{status:429})
  throw Error('network unavailable')
 })
 assert.deepEqual(rows.map(({reason})=>reason),['token-needed','rate-limited','unreachable'])
 assert.ok(rows.every(v=>v.value===null))
})
test('a profile percentile stays distinct from a rank and from the adjacent streak',()=>{
 const page='<h1>Ap0k4L1p5</h1><div>Top 55%</div><span>Ranking</span><strong>2</strong> Highest streak'
 assert.deepEqual(publicResult('thm',page),{value:55,kind:'top'})
 assert.deepEqual(publicResult('thm',page.replace('55%','0.5%')),{value:.5,kind:'top'})
 assert.equal(publicResult('thm',page.replace('55%','101%')).value,undefined)
 assert.equal(publicResult('thm',page.replace('Ap0k4L1p5','other')).value,undefined)
 assert.equal(publicResult('htb','Ap0k4L1p5 Total XP 554 Rank Hacker').reason,'token-needed')
 assert.equal(publicResult('htb','Ap0k4L1p5 <script>Global rank #543</script>').value,undefined)
})
test('public requests use the supplied links without credentials or tracking parameters',async()=>{
 const {getMetrics}=await import('../metrics.mjs?public-page-test')
 const calls=[]
 const rows=await getMetrics(async(url,config)=>{
  calls.push([url,config.headers.Authorization])
  return new Response('Ap0k4L1p5 Top 55% Ranking 2 Highest streak')
 })
 assert.equal(calls[0][0],'https://profile.hackthebox.com/profile/019fcfbd-0ba6-7277-bd48-499315bcd77c')
 assert.equal(calls[1][0],'https://tryhackme.com/p/Ap0k4L1p5')
 assert.ok(calls.every(([,header])=>!header))
 assert.equal(rows[1].kind,'top')
 assert.equal(rows[0].reason,'token-needed')
})
test('a rate limit respects Retry-After without a second request to the provider',async t=>{
 const {getMetrics}=await import('../metrics.mjs?backoff-test')
 t.mock.timers.enable({apis:['Date'],now:100000})
 let calls=0
 const limited=async()=>{calls++;return new Response(null,{status:429,headers:{'Retry-After':'7200'}})}
 await getMetrics(limited,{platform:'thm'})
 t.mock.timers.tick(69*60*1000)
 await getMetrics(limited,{platform:'thm'})
 assert.equal(calls,1)
})
