// Custom angular display lettering, with a text equivalent in the heading.
const glyphs={
 W:[116,'M0 0H24L34 70 49 11H67L82 70 92 0H116L98 100H71L58 50 45 100H18Z'],
 E:[76,'M0 0H76V21H24V39H70V59H24V79H76V100H0Z'],
 L:[70,'M0 0H24V78H70V100H0Z'],
 C:[86,'M15 0H71L86 15V36H62V25L58 21H28L24 25V75L28 79H58L62 75V64H86V85L71 100H15L0 85V15Z'],
 O:[87,'M15 0H72L87 15V85L72 100H15L0 85V15ZM28 21L24 25V75L28 79H59L63 75V25L59 21Z'],
 M:[105,'M0 0H31L53 56 74 0H105V100H82V38L61 92H44L23 38V100H0Z'],
 R:[85,'M0 0H70L84 14V50L71 63 87 100H60L46 67H24V100H0ZM24 21V46H56L60 42V25L56 21Z'],
 A:[97,'M0 100L32 0H65L97 100H71L66 82H31L26 100ZM37 62H60L48.5 22Z'],
 D:[87,'M0 0H69L87 18V82L69 100H0ZM24 21V79H56L63 72V28L56 21Z'],
 '!':[26,'M0 0H26L23 67H3ZM1 76H25V100H1Z']}
function lettering(s){
 let x=0,d=[...s].map(l=>{let [w,p]=glyphs[l];x+=w+9;return '<path transform="translate('+(x-w-9)+' 0)" fill="'+(l==='!'?'var(--blue)':'currentColor')+'" fill-rule="evenodd" d="'+p+'"/>'}).join('')
 return '<svg aria-hidden="true" viewBox="0 0 '+(x-9)+' 100" preserveAspectRatio="none">'+d+'</svg>'
}
function chip(){
 let tracks='', pins=''
 for(let i=0;i<17;i++){
   let v=11+i*11
   pins+='<path d="M'+v+' 0v-12M0 '+v+'h-12M200 '+v+'h12M'+v+' 200v12"/>'
   let x=15+(i*37%67),dy=[-22,29,39,-18][i%4]
   tracks+='<path d="M'+v+' 0v-'+x+'l'+dy+' -'+Math.abs(dy)+'v-32"/><circle cx="'+(v+dy)+'" cy="'+(-x-Math.abs(dy)-32)+'" r="2"/>'
 }
 return `<svg aria-hidden="true" viewBox="0 0 520 460" class="chip" fill="none" stroke="currentColor">
 <defs><g id="paths">${tracks}</g><pattern id="die" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0H6V6" stroke-width=".8"/></pattern></defs>
 <g transform="matrix(1 .53 -1 .53 260 160)">
 <g opacity=".64">${[0,90,180,270].map(a=>'<use href="#paths" transform="rotate('+a+' 100 100)"/>').join('')}</g>
 ${[0,-18,-39,-61].map((z,i)=>`<g transform="translate(${z} ${z})"><g style="--k:${i}" class="plate">
 <path d="M0 0H200V200H0Z" fill="white" stroke-width="2"/>${pins}
 <path d="M9 9H191V191H9Z M15 15H185V185H15Z M33 33H167V167H33Z" fill="url(#die)"/>
 ${i===3?'<path fill="currentColor" d="M43 43H157V157H43Z"/><path stroke="white" stroke-width="7" d="M63 80l23 21-23 21M97 121h39"/>':''}
 </g></g>`).join('')}</g></svg>`
}
function pixelCat(){
 const rows=['  XX             XX  ','  XBX           XBX  ','  XBBXXXXXXXXXXXBBX  ','  XBBBBBBBBBBBBBBBX  ',' XXBBWWBBBBBBBWWBBXX ',' XBBWWWWBBBBBWWWWBBX ',' XBBBBBBBBBBBBBBBBBX ','XXBBWWWWWWWWWWWWWBBXX',' XBWBBBBBBBBBBBBBWBX ',' XXWBBWWBBBBBWWBBWXX ','   WBBBWBBBBBWBBBW   ','   WBBBBBBBBBBBBBW   ','    WWWWWWWWWWWWW    ','   XBBXBBBBBBBXBBX   ','  XXBBXBBBBBBBXBBXX  ',' XBBBBBBBBBBBBBBBBBX ',' XWWWWWWWWWWWWWWWWWX ',' XWBBBBBBBBBBBBBBBWX ',' XWBBBBBBWWWBBBBBBWX ',' XWBBBBBBWWWBBBBBBWX ',' XWBBBBBBBBBBBBBBBWX ','WWWWWWWWWWWWWWWWWWWWW']
 return '<svg class="pixel" aria-hidden="true" viewBox="0 0 21 22" shape-rendering="crispEdges">'+rows.map((r,y)=>[...r].map((v,x)=>v===' '?'':'<rect width="1" height="1" x="'+x+'" y="'+y+'" fill="'+({X:'#3975ff',B:'#143b97',W:'#e2f4ff'}[v])+'"/>').join('')).join('')+'</svg>'
}
const land=[
 [[-168,65],[-145,72],[-123,70],[-100,76],[-82,69],[-60,54],[-80,41],[-81,25],[-96,28],[-84,10],[-90,14],[-105,20],[-125,47],[-131,56],[-156,60]],
 [[-81,10],[-63,10],[-43,-1],[-34,-7],[-48,-27],[-69,-55],[-75,-44],[-70,-23],[-81,-5]],
 [[-60,60],[-73,78],[-35,83],[-18,74],[-44,60]],
 [[-18,15],[-9,34],[10,37],[34,31],[44,12],[51,11],[42,-6],[35,-24],[19,-35],[10,-22],[8,0],[-9,5]],
 [[-10,36],[-8,44],[5,49],[11,55],[6,59],[27,71],[45,64],[63,71],[98,77],[115,71],[152,70],[180,66],[162,57],[158,48],[139,54],[123,39],[130,35],[118,21],[105,12],[101,3],[95,20],[88,21],[78,7],[68,24],[60,28],[49,15],[36,31],[24,39],[13,44],[16,37],[4,43],[-1,36]],
 [[112,-23],[116,-15],[137,-12],[143,-9],[154,-26],[146,-38],[133,-32],[116,-35]],
 [[95,6],[116,-5],[125,-9],[110,-8]],[[109,7],[120,6],[116,-5],[110,-2]],[[129,31],[141,43],[145,45],[141,35]],[[-8,51],[-5,59],[2,51]],[[44,-23],[48,-13],[50,-23]],[[135,-3],[150,-5],[147,-10],[137,-8]]]
function globe(canvas){
 const ctx=canvas.getContext('2d'),tau=2*Math.PI,rad=Math.PI/180
 const points=[]
 for(const poly of land){
  const xx=poly.map(p=>p[0]),yy=poly.map(p=>p[1])
  for(let y=Math.min(...yy);y<Math.max(...yy);y+=1.35)
   for(let x=Math.min(...xx);x<Math.max(...xx);x+=1.35/Math.cos(y*rad)){
    let inside=false
    for(let i=0,j=poly.length-1;i<poly.length;j=i++)
     if((yy[i]>y)!=(yy[j]>y)&&x<(xx[j]-xx[i])*(y-yy[i])/(yy[j]-yy[i])+xx[i])inside=!inside
    if(inside)points.push([x*rad,Math.cos(y*rad),Math.sin(y*rad)])
   }
 }
 let last=-1
 canvas.width=canvas.height=1400
 return function draw(t){
 if(t-last<40&&last>=0)return
 last=t
 ctx.setTransform(1.4,0,0,1.4,700,700);ctx.clearRect(-500,-500,1000,1000)
 let r=374,a=t*.000075-1.38
 ctx.rotate(-.23)
 for(let i=0;i<360;i++){
 ctx.rotate(tau/360);ctx.fillStyle=i%10?'#3964a7':'#9ebfff';ctx.fillRect(0,402,1,i%10?4:12)}
 ctx.strokeStyle='#477fdf70';ctx.lineWidth=.8
 for(let k=-6;k<=6;k++){
 ctx.beginPath();ctx.ellipse(0,0,Math.abs(r*Math.cos(k*.26)),r,0,0,tau);ctx.stroke()
 let y=r*Math.sin(k*.24),w=Math.sqrt(r*r-y*y)
 ctx.beginPath();ctx.moveTo(-w,y);ctx.lineTo(w,y);ctx.stroke()
 }
 for(let [x,c,s] of points){
 let u=x+a,z=Math.cos(u)*c
 ctx.fillStyle=z<0?'#16438688':'#72b5ff'
 ctx.fillRect(Math.sin(u)*r*c,-s*r,2.9,2.9)
 }
 ctx.lineWidth=1.4
 for(let i=0;i<5;i++){
 ctx.rotate(1.23)
 const d=437-i*9,f=120+i*21
 ctx.strokeStyle='#80bbff7a';ctx.beginPath();ctx.ellipse(0,0,d,f,0,0,tau);ctx.stroke()
 let h=t*.00045*(i%2?-1:1)+i*3.6
 ctx.beginPath();ctx.arc(d*Math.cos(h),f*Math.sin(h),4,0,tau)
 ctx.shadowColor='#7ceaff';ctx.shadowBlur=16;ctx.fillStyle='#fff';ctx.fill();ctx.shadowBlur=0
 }
 }
}
