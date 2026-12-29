import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {join} from 'node:path'
import {Script,runInNewContext} from 'node:vm'
const root='_publish',assets=join(root,'specter')
const get=path=>readFileSync(path,'utf8')
const html=get(join(root,'index.html'))
assert.match(html,/\/specter\/specter\.css/)
assert.match(html,/id="app"/)
for(const [,path] of html.matchAll(/(?:href|src)="(\/specter\/[^"]+)"/g))assert.ok(existsSync(join(root,path)),path)
for(const file of readdirSync(assets)){
 const path=join(assets,file)
 if(file.endsWith('.js')||file.endsWith('.css')){
  const src=get(path)
  assert.doesNotMatch(src,/\/api\/profiles|\/api\/article|HTB_APP_TOKEN|Authorization:\s*Bearer|eyJ[A-Za-z0-9_-]{16,}\.[A-Za-z0-9_-]{10,}\./)
  if(file.endsWith('.js'))new Script(src,{filename:file})
  else for(const [,url] of src.matchAll(/url\(([^)]+)\)/g))assert.ok(existsSync(join(assets,url)),url)
 }
}
const icons=runInNewContext(get(join(assets,'content.js'))+'\nskills.flatMap(row=>row[2].map(pair=>pair[1]))',{}, {timeout:1000})
for(const icon of icons)assert.ok(existsSync(join(assets,'icons',icon+'.png')),icon)
for(const folder of ['_specter','.github','.git','.env'])assert.ok(!existsSync(join(root,folder)))
const data=JSON.parse(get(join(assets,'badges.json')))
assert.deepEqual(data.map(r=>r.key),['htb','thm','hr'])
for(const row of data){
 assert.ok(Object.keys(row).every(k=>['key','value','kind','updated','stale'].includes(k)))
 assert.ok(row.value===null||Number.isFinite(row.value))
 assert.ok(row.kind===undefined||['rank','hackos','top'].includes(row.kind))
 assert.ok(row.updated===undefined||Number.isSafeInteger(row.updated))
 assert.ok(row.stale===undefined||row.stale===true)
}
for(const path of ['eft.html','content/pages/folder/walkthrough/reminiscent/reminiscent.html']){
 if(existsSync(join('_site',path)))assert.ok(get(join(root,path)).includes('data-article="/'+path+'"'),path)
}
console.log('Verified homepage, assets, JavaScript, article hooks and badge schema.')
