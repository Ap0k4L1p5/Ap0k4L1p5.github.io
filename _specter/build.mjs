// Run from the repository root after Jekyll. Never edit the source or _site.
import {cpSync,existsSync,readFileSync,writeFileSync,readdirSync} from 'node:fs'
import {join,relative,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
const kit=fileURLToPath(new URL('.',import.meta.url))
const site=resolve('_site'), out=resolve('_publish')
const read=file=>readFileSync(file,'utf8')
if(!existsSync(join(site,'index.html')))throw Error('Expected a Jekyll build at _site/index.html. Run the Pages build first.')
if(existsSync(out))throw Error('_publish already exists. Inspect and move it before building again.')
if(existsSync(join(site,'specter')))throw Error('Existing /specter/ folder. Rename the theme asset path before installing.')
function copy(source,target){
 cpSync(source,target,{recursive:true,filter:filename=>{
  const name=relative(source,filename)
  if(name.split('/').some(part=>/^(\.git|\.github|\.env.*|\.dev\.vars|_specter|node_modules)$/.test(part)))return false
  return true
 }})
}
function* pages(dir){
 for(const item of readdirSync(dir,{withFileTypes:true})){
  const file=join(dir,item.name)
  if(item.isSymbolicLink())throw Error('Refusing a symlink in generated output: '+file)
  if(item.isDirectory())yield* pages(file)
  else if(item.isFile()&&item.name.endsWith('.html'))yield file
 }
}
copy(site,out)
const template=read(join(kit,'public/index.html'))
const scripts=template.slice(template.indexOf('<script src='))
const styles=template.match(/<link rel="stylesheet"[^>]+>/g).join('\n')
const shell=template.slice(template.indexOf('<dialog'),template.indexOf('<script src='))
const originalHome=read(join(out,'index.html'))
const metadata=originalHome.match(/<!-- Begin Jekyll SEO tag[\s\S]*?<!-- End Jekyll SEO tag[^>]*-->/i)?.[0]
let home=template
if(metadata)home=home.replace(/<title>.*?<\/title>/i,()=>metadata)
const expected=['eft.html','me.html','ms.html','content/pages/folder/walkthrough/reminiscent/reminiscent.html','content/pages/folder/walkthrough/USBRipper/usbripper.html']
for(const name of expected)if(!existsSync(join(out,name)))console.warn('::warning::Jekyll did not generate '+name+'. Check its source and permalink.')
const instrument='/content/pages/folder/musichack/index.html'
let count=0
for(const file of [...pages(out)]){
 const path='/'+relative(out,file).replaceAll('\\','/')
 if(path==='/index.html'||path==='/404.html')continue
 let html=read(file)
 const isInstrument=path===instrument
 const jekyll=/\bid\s*=\s*["']main_content["']/i.test(html)
 const known=expected.includes(path.slice(1))||/^\/content\/pages\/(r|m|writeup)\.html$/.test(path)
 if(!jekyll&&!known&&!isInstrument)continue
 // Preserve each document's head, including title, SEO and canonical URL.
 const head=html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1]||''
 const heading=head.replace(/<link\b[^>]*\brel\s*=\s*["']stylesheet["'][^>]*>/gi,'')
   .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'')
   .replace(/<script\b(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/gi,'')
 let body=html.match(/<body\b[^>]*>([\s\S]*?)<\/body\s*>/i)?.[1]??html
 if(isInstrument){
  // Keep scripts and relative assets in their original directory, in a separate frame.
  const sibling=join(out,path.slice(0,-10),'specter-instrument.html')
  if(existsSync(sibling))throw Error('Instrument output collision')
  const skin='<style>html,body{background:#07121b!important;color:#f5faff!important;font-family:system-ui,sans-serif!important}a{color:#63c3f6!important}h1,h2,h3{color:#f5faff!important}input{accent-color:#5ee6ae}</style>'
  const embedded = join(out, path.slice(0,-10), 'specter-keys.html')
  if (existsSync(embedded)) throw Error('Instrument output collision')
  const solo = html.replace(/<\/head>/i, skin + '</head>')
  writeFileSync(sibling, solo)

  let context = ''
  const keys = solo
    .replace(/<head\b[^>]*>/i, '$&<base target="_blank">')
    .replace(/<a\b[^>]*\bhref=["']([^"']+)["'][^>]*>\s*(Back|Home|Context)\s*<\/a>/gi,
      (_, url, label) => {
        if (/^context$/i.test(label) && /^https:\/\/(www\.)?linkedin\.com\//i.test(url))
          context = '<a href="' + url + '" target="_blank" rel="noopener noreferrer">Context ↗</a>'
        return ''
      })
    .replace(/(<br>\s*){3,}(?=<a class="collapsible")/i, '<br><br>')
  writeFileSync(embedded, keys)

  body = '<iframe sandbox="allow-scripts allow-popups" src="./specter-keys.html" title="Musichack synthesizer"></iframe>' +
    '<div role="navigation" aria-label="Synthesizer links" style="display:flex;align-items:center;gap:12px 24px;flex-wrap:wrap;font:1rem var(--mono)">' +
    '<a href="/">Home</a>' + context +
    '<a style="margin-left:auto" href="./specter-instrument.html">Open synthesizer</a></div>'
 }else{
  // The stock theme's own scripts would compete with the new header and styles.
  body=body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')
 }
 if(/\bid=["'](?:app|archive|chooser|specter-original)["']/i.test(body)){
  console.warn('::warning::Existing element ID conflicts with theme, kept original '+path)
  continue
 }
 const safePath=path.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
 const viewport=/name=["']viewport["']/i.test(heading)?'':'<meta name="viewport" content="width=device-width,initial-scale=1">'
 writeFileSync(file,'<!doctype html>\n<html lang="en"><head><meta charset="utf-8">'+heading+viewport+styles+
  '</head><body data-design="Specter"><div id="specter-original">'+body+
  '</div><div id="app" data-article="'+safePath+'"></div>\n'+shell+scripts)
 count++
}
copy(join(kit,'public/specter'),join(out,'specter'))
writeFileSync(join(out,'index.html'),home)
writeFileSync(join(out,'.nojekyll'),'')
console.log('Built Specter homepage and '+count+' inner pages. Original files unchanged.')

