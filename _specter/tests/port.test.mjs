import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,mkdirSync,writeFileSync,readFileSync,existsSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {fileURLToPath} from 'node:url'
import {join,dirname} from 'node:path'
import {execFileSync} from 'node:child_process'
import {publicFeed,update} from '../update.mjs'

test('omit credentials, headers, private fields and raw API payloads',async()=>{
 const calls=[]
 const rows=await update(async (url,init)=>{
  calls.push([url,init.headers?.Authorization])
  if(url.endsWith('badges.json'))return Response.json([])
  if(url.includes('hackthebox'))return Response.json({profile:{id:105032,ranking:271,private:'private-field'}})
  if(url.includes('tryhackme'))return new Response('<h1>Ap0k4L1p5</h1>Top 8% Ranking')
  return Response.json({model:{username:'aliferfan',hackos:31}})
 },{htbToken:'test-fixture'})
 assert.deepEqual(rows.map(x=>x.value),[271,8,31])
 assert.doesNotMatch(JSON.stringify(rows),/test-fixture|private-field|Bearer/)
 assert.deepEqual(calls.filter(pair=>pair[1]),[['https://labs.hackthebox.com/api/v4/user/profile/basic/105032','Bearer test-fixture']])
})
test('retain only validated last-known values and mark snapshots',()=>{
 const old=[{key:'htb',kind:'rank',value:271,updated:1801,debug:'omit'},{key:'thm',kind:'top',value:105,updated:1801}]
 const rows=publicFeed([],old,2000)
 assert.deepEqual(rows[0],{key:'htb',kind:'rank',value:271,updated:1801,stale:true})
 assert.equal(rows[1].value,null)
 assert.equal(rows[2].value,null)
})
test('build an isolated site with original links, headings, media, custom domain and articles',t=>{
 const cwd=mkdtempSync(join(tmpdir(),'specter-fixture-'))
 t.after(()=>rmSync(cwd,{recursive:true,force:true}))
 const put=(name,contents)=>{const path=join(cwd,'_site',name);mkdirSync(dirname(path),{recursive:true});writeFileSync(path,contents)}
 const get=name=>readFileSync(join(cwd,'_publish',name),'utf8')
 const run=(file,...args)=>execFileSync(process.execPath,[fileURLToPath(new URL('../'+file,import.meta.url)),...args],{cwd})
 const nested='content/pages/folder/walkthrough/reminiscent/reminiscent.html'
 const synth='content/pages/folder/musichack/index.html'
 const article='<html><head><title>Original</title><link rel="stylesheet" href="old.css"></head><body><header>Brand</header><section id="main_content"><h2 id="post">Article title</h2><p>Original words</p><a href="#post">Jump</a><img src="pic.png"></section></body></html>'
 for(const path of ['index.html','eft.html','me.html','ms.html',nested,'content/pages/folder/walkthrough/USBRipper/usbripper.html'])put(path,article)
 put(synth,'<html><head><title>Instrument</title></head><body><script src="local.js"></script></body></html>')
 put('CNAME','example.test')
 put('pic.png','unchanged')
 put('_specter/private.js','fixture')
 put('.env','fixture')
 run('build.mjs')
 run('update.mjs','--offline')
 run('check.mjs')
 assert.match(get('index.html'),/\/specter\/specter.js/)
 assert.match(get('eft.html'),/data-article="\/eft.html"/)
 assert.match(get(nested),/Original words/)
 assert.match(get(nested),/id="post"/)
 assert.match(get(nested),/src="pic.png"/)
 assert.doesNotMatch(get(nested),/old\.css/)
 assert.match(get(synth),/specter-instrument.html/)
 assert.match(get(synth.replace('index.html','specter-instrument.html')),/local\.js/)
 assert.equal(get('CNAME'),'example.test')
 assert.equal(get('pic.png'),'unchanged')
 assert.equal(readFileSync(join(cwd,'_site','index.html'),'utf8'),article)
 assert.equal(existsSync(join(cwd,'_publish','.env')),false)
 assert.equal(existsSync(join(cwd,'_publish','_specter')),false)
})
