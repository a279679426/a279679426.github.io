// An illustrated keepsake. Draw only on demand. All type and artwork are local.
;(()=>{
 const en=document.documentElement.lang==='en'
 const t=(zh,english)=>en?english:zh
 const wishes=en?[
  ['A little less busy. A little more curious.', 'Thanks for playing along.','Let a script take the boring shift.','You’ve got a city to explore.'],
  ['Some bugs turn into fireflies.', 'That little robot had a bug.','It kept giving everyone hearts.','I decided to keep it.'],
  ['You got me to put the guitar down.', 'I’m glad you came by.','Next time you visit Shanghai,','let’s trade ideas over coffee.'],
  ['Today counts as an adventure.', 'Four tiny discoveries!','If you’re still curious, I’ve left','a whole bookshelf to explore.']
 ]:[
  ['把重复的事交给代码，把好奇心留给自己。','谢谢你来我的工作室玩！','今天就让脚本替你值班，','我们去江边吹吹风。'],
  ['有些小毛病，改着改着就成了彩蛋。','小机器人有个小毛病，','见谁都要比心。','我想了想，决定不修了。'],
  ['代码写累了，就去街上找找灵感。','平时我拿着话筒，','问路人想用 AI 做什么。','今天，换你来问我吧。'],
  ['你发现了四个彩蛋，我发现你很有趣。','吉他、相机、窗景、盆栽，','你竟然一个都没漏。','下次我要藏得更好一点！']
 ]
 const paper='#fff4d9',ink='#152e56',sun='#ffd474'
 const width=1200,height=800
 function surface(){
  const canvas=document.createElement('canvas')
  canvas.width=1800; canvas.height=1200
  const c=canvas.getContext('2d')
  if(!c)throw Error('canvas')
  c.scale(1.5,1.5)
  c.lineCap=c.lineJoin='round'
  return c
 }
 function pen(c){
  const fill=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
  const path=(color,d,weight=0)=>{
   const p=new Path2D(d)
   if(weight){c.strokeStyle=color;c.lineWidth=weight;c.stroke(p)}
   else{c.fillStyle=color;c.fill(p)}
  }
  const oval=(color,x,y,w,h=w,weight=0)=>{
   c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2)
   if(weight){c.strokeStyle=color;c.lineWidth=weight;c.stroke()}
   else{c.fillStyle=color;c.fill()}
  }
  const curve=(color,x,y,w,h,r)=>{
   c.fillStyle=color;c.beginPath()
   if(c.roundRect)c.roundRect(x,y,w,h,r)
   else{c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
   c.fill()
  }
  const grad=(y,to,...stops)=>{
   const g=c.createLinearGradient(0,y,0,to)
   stops.forEach((color,i)=>g.addColorStop(i/(stops.length-1),color))
   return g
  }
  const text=(s,x,y,font,color=ink,align='left',max=1100)=>{
   c.textAlign=align;c.font=font;c.fillStyle=color;c.fillText(s,x,y,max)
  }
  return {fill,path,oval,curve,grad,text}
 }
 function signature(c,x,y,size){
  c.save();c.translate(x,y);c.scale(size,size);c.rotate(-.09)
  const {path}=pen(c)
  path(ink,'M15 43 Q28 1 35 3 Q40 4 12 48 M2 23 C22 -8 86 -2 27 24 C83 9 39 58 9 49 Q-3 43 23 34 M47 37 Q75 3 68 1 Q60 -1 49 35 Q42 57 71 32 C65 20 51 58 77 29 Q66 47 84 34 Q101 18 102 11 Q97 6 82 42 Q105 22 105 30 L93 36 Q98 46 111 36 C139 17 102 28 110 39 Q118 45 142 29 M31 55 Q71 44 147 53',3.8)
  c.restore()
 }
 function stamp(c,x,y,scale,date){
  c.save();c.translate(x,y);c.scale(scale,scale);c.rotate(-.19)
  const {path,oval,text}=pen(c),red='#af3f42'
  c.globalAlpha=.92
  for(let i=-1;i<=1;i++)path(red,'M66 '+(i*10)+' q18 -12 34 0t32 0t32 0',2.6)
  oval(red,0,0,69,69,3);oval(red,0,0,62,62,1.5)
  path(red,'M-60 -16H60 M-60 16H60',2)
  text('上 海',0,-27,'800 24px sans-serif',red,'center')
  text('SHANGHAI',0,40,'800 16px Outfit,sans-serif',red,'center')
  text(date,0,6,'700 17px Space,monospace',red,'center',115)
  c.restore()
 }
 function bot(c,x,y,size){
  c.save();c.translate(x,y);c.scale(size,size);c.rotate(-.11)
  const {oval,path,curve,grad}=pen(c)
  const coat=grad(-46,53,'#fffde5','#ffe6c6','#ec9c7e')
  path('#f49449','M0 -54v-26',6)
  oval('#fb7742',0,-81,12);oval('#ffeaa5',-3,-84,5)
  oval('#c87869',0,46,37,29)
  oval(coat,-4,40,38,29)
  oval('#ff6839',-7,57,6)
  for(const s of [-1,1]){
   oval('#ef563a',s*74,-1,17,22)
   oval('#ffa035',s*74-3,-5,14,18)
   c.save();c.translate(s*48,46);c.rotate(s>0?.87:-.5)
   oval(coat,s>0?18:0,s>0?-33:6,15,s>0?33:26);c.restore()
  }
  curve(coat,-78,-56,156,104,39)
  curve('#d78874',-68,-37,132,77,29)
  curve(grad(-36,35,'#203f63','#10253f'),-70,-40,132,76,28)
  path('#5a7194','M-60 -20q4 -12 14 -12h40',4)
  for(const s of [-1,1]){
   c.save();c.translate(-5+s*27,-3)
   path('#ff7a80','M0 -5C-10 -19 -25 -4 0 13C25 -4 10 -19 0 -5')
   c.restore()
  }
  path('#86fff1','M-12 17Q-6 23 2 16',4)
  for(let i=0;i<2;i++)oval('#6af8e9',0,80+i*11,22-i*7,4,3)
  c.restore()
 }
 // A fixed seed keeps the light in every window and the printed grain stable.
 function printScene(c){
  const {fill,path,oval,curve,grad,text}=pen(c)
  let seed=913
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  fill(grad(0,535,'#102d67','#395caa','#ae82bc','#fb9490','#ffcf80','#ffe3a1'),0,0,width,height)
  const glow=c.createRadialGradient(412,456,80,412,456,320)
  glow.addColorStop(0,'#ffdc73ce');glow.addColorStop(1,'#ffa07600')
  fill(glow,0,0,800,530)
  oval('#fff6ba',412,452,102)
  for(let n=0;n<90;n++){
   const x=rand()*1200,y=rand()*240
   oval('#ffefc7cd',x,y,rand()*1.7+.4)
  }
  for(const [x,y,r] of [[583,142,15],[95,285,10],[1120,120,13],[749,71,8],[498,87,8],[843,189,5]]){
   c.save();c.translate(x,y);c.scale(r,r)
   path('#ffecbd','M0 -1.5Q0 0 .92 0Q0 0 0 1.5Q0 0 -.92 0Q0 0 0 -1.5');c.restore()
  }
  for(const [x,y,s] of [[450,278,.82],[1064,269,1.15],[67,369,1.3],[859,340,.78],[460,395,.59],[-13,298,.47]]){
   c.save();c.translate(x,y);c.scale(s,s)
   path('#ffcbacb5','M-158 2 Q-120 -1 -104 0 Q-97 -15 -65 -10 Q-46 -33 -17 -31 Q-4 -53 12 -44 Q29 -60 69 -20 Q96 -27 119 -4 L202 2Z')
   path('#ffeed089','M-122 9h158l-46 3Z M52 9h126l-43 3Z')
   c.restore()
  }
  // Custom script for the cover.
  c.save();c.translate(74,176);c.rotate(-.12);c.scale(1.13,1.13)
  text(t('来自上海的问候','Greetings from'),38,-45,'700 24px Outfit, sans-serif',paper)
  const letters='M85 -5C127 -47 16 -21 26 8C31 32 104 31 80 62 C58 90 -15 74 3 51Q11 39 35 44M90 64 Q126 -28 141 -18 C150 -10 113 24 101 39 Q143 5 130 34 C115 66 131 64 151 43 M179 32 C178 10 135 46 145 59 Q155 71 180 31 Q161 78 199 38 M203 29 L190 60 C220 18 236 19 225 42 Q213 73 243 46 M270 32 C262 9 226 52 236 60 Q251 69 271 30 Q244 125 224 105 C209 88 264 69 292 39 M286 60Q317 -26 331 -18 Q341 -9 297 35 Q337 3 321 39 Q308 70 342 43 M366 31 C364 10 320 50 334 60 Q345 68 367 31 Q350 78 389 33 Q367 85 414 40 M396 10l3 -6'
  c.save();c.translate(0,5);path('#51346766',letters,10);c.restore()
  path('#fff6dc',letters,9)
  path('#ffd16e','M13 108 Q80 76 195 80 Q30 89 13 108 M271 83Q356 72 421 79Q360 63 271 83')
  c.restore()
  // A paper plane tails off over the waterfront.
  c.save();c.translate(-47,30);c.save();c.setLineDash([9,9])
  path('#fff0cb','M549 246Q629 221 615 199C592 173 555 229 626 206L664 180',2.5)
  c.restore()
  path('#ffe7aa','M638 171L717 144 690 196 674 179 659 189 662 177Z')
  path('#fff8de','M638 171L717 144 662 177Z M674 179L717 144 690 196Z')
  path('#f89960','M660 190L674 179 717 144 663 177Z')
  c.restore()
  // Layered distant blocks.
  for(const [hue,base] of [['#ca7182',473],['#8d6590',500],['#5b5687',517]]){
   for(let x=0;x<1200;){
    const w=10+rand()*36, y=base-rand()*98*Math.min(1,Math.abs(x-412)/250)
    fill(hue,x,y,w,530-y)
    fill(hue,x+w*.22,y-8,w*.6,12)
    if(rand()>.7)fill(hue,x+w*.35,y-25,2,27)
    x+=w+rand()*8
   }
  }
  function office(x,y,w,color,base=518){
   fill(color,x,y,w,base-y)
   fill('#fa9893',x,y,w*.1,base-y)
   fill('#ffffff35',x+w*.1,y,w*.22,base-y)
   for(let i=x+6;i<x+w-6;i+=8)for(let j=y+7;j<base;j+=10){
    if(rand()>.31)fill(rand()>.54?'#ffcb7f':'#6ba8c7',i,j,4,4)
   }
  }
  // Shanghai Tower, Jin Mao and the World Financial Center.
  const mask=(outline,x,y,w,color)=>{
   c.save();c.clip(new Path2D(outline));office(x,y,w,color);c.restore()
  }
  mask('M1037 506L1053 170H1127L1145 509Z',1037,170,108,'#243b70')
  path('#a37cae','M1061 183H1119L1111 222H1068Z')
  path('#ffcd70','M1037 508L1053 170H1127L1145 508 M1059 181H1119L1111 223H1068Z',4)
  path('#8dd6e7','M1059 231L1132 441 M1125 231L1054 444',2.5)
  const tower='M849 517Q958 271 913 94Q955 69 988 95Q1036 242 1016 517Z'
  mask(tower,848,81,189,'#23497e')
  path('#f4c98366','M849 517Q958 271 913 94Q946 89 973 99Q992 300 849 517')
  path('#6bafd6','M913 94Q955 109 988 95 M972 100Q991 302 849 517',5)
  path('#fee188','M849 517Q958 271 913 94Q955 69 988 95',5)
  path('#689bc8','M981 105Q1021 322 947 517',3)
  fill('#38366b',823,171,4,90)
  for(let i=0;i<10;i++)office(815-i*4,206+i*22,20+i*8,'#38366b')
  for(const [x,y,w] of [[537,419,50],[573,369,69],[1185,251,40],[1130,305,60],[888,416,71],[1001,369,52],[1048,438,76],[737,385,83],[461,460,53],[517,399,35]])office(x,y,w,ink)
  // Oriental Pearl Tower.
  const pearl=(x,y,r)=>{
   oval('#792d64',x,y,r)
   oval(grad(y-r,y+r,'#ffd075','#ff7447','#b03867'),x-3,y-3,r-2)
   for(let j=-1;j<2;j++)oval('#f7b084',x,y+r*j*.3,r*(j?.86:.97),r*.105,2)
   for(let n=0;n<3;n++)oval(n===1?'#293460':'#fff190',x,y-6+n*4,r+3,5)
   oval('#ffdf98',x-r*.42,y-r*.57,r*.16,r*.14)
  }
  for(const x of [647,707,766]){
   path('#312f60','M'+x+' 517L707 407',20)
   path('#ff9172','M'+(x-6)+' 517L702 407',6)
  }
  for(let i=-1;i<=1;i++){
   fill('#473769',702+14*i,242,11,167)
   fill('#ffdb8f',702+14*i,242,4,167)
  }
  fill('#fac177',704,112,6,148)
  fill('#ff6559',700,158,14,69)
  for(let i=0;i<3;i++)oval('#ff8258',707,296+i*29,22,8)
  pearl(707,394,52);pearl(707,238,35);pearl(707,166,14)
  oval('#fff4bd',707,109,6)
  fill(ink,0,507,1200,23)
  for(let i=0;i<1200;i+=9)oval(rand()>.25?sun:'#fff',i,515,3)
  fill(grad(530,703,'#7866a0','#26528a','#17355f'),0,529,1200,191)
  for(let i=0;i<950;i++){
   const x=rand()*1200,y=rand()*180
   fill(rand()>.47?'#71b8db66':'#132a5b55',x,529+y,rand()*58+9,rand()*4+1)
  }
  for(const x of [418,573,707,901,1112]){
   for(let i=0;i<100;i++){
    const d=rand(),y=530+d*170
    c.globalAlpha=.8-d*.63
    fill(x===418?'#ffdf83':x===707?'#ff6e69':'#9dd9e8',x+(rand()-.5)*(35+d*80),y,rand()*54,3)
   }
  }
  c.globalAlpha=1
  // The Bund on the nearer bank, including the clock tower.
  function facade(x,y,w,bottom){
   fill('#9d5066',x,y,w,bottom-y)
   fill('#ed8a67',x+w*.6,y,w*.4,bottom-y)
   fill('#ffcf80',x-4,y-6,w+8,7)
   fill('#532f59',x-4,y+1,w+8,5)
   for(let j=y+14;j<bottom-8;j+=25)for(let i=x+3;i<x+w-8;i+=13){
    curve(ink,i,j,9,18,4)
    if(rand()>.19)fill('#ffe080',i+2,j+6,5,10)
   }
  }
  oval(ink,83,405,52,60)
  oval('#447684',88,405,46,58)
  for(let i=-2;i<=2;i++)oval('#f5c479',83,405,Math.abs(i)*21,58,3)
  fill('#98466a',76,330,14,23)
  oval(sun,83,330,8)
  facade(0,407,174,558)
  facade(174,445,100,560)
  facade(202,354,52,526)
  fill('#ffba74',197,397,62,7)
  path(ink,'M197 350L204 339 210 334 221 300 235 300 245 334 252 339 259 350Z')
  path('#47878c','M259 350L252 339 245 334 235 300 226 300 226 350Z')
  fill('#fee3a3',225,285,5,21)
  oval(ink,228,375,19);oval('#ffdf92',228,375,15)
  path(ink,'M228 365V375L236 380',3.5)
  facade(275,465,50,544)
  facade(325,492,40,531)
  path(ink,'M0 503 L393 526 390 540 0 634Z')
  for(let n=0;n<25;n++){
   const q=n/25,x=q*389
   oval('#22455b',x,496+31*q,21-13*q)
   oval(ink,x-4,498+31*q,19-14*q)
   oval('#ffc885',x,545-13*q,4-2*q)
  }
  path('#f69b68','M0 592L389 533 0 614Z')
  // River ferry and wake.
  path('#a9dfdf','M693 643L1033 645 1001 649 1164 654 736 654Z M757 666H927L849 669Z M673 649H550L609 652Z')
  path(ink,'M633 605L911 617 894 646 689 646Z')
  path('#ff6343','M654 621L902 630 898 640 681 640Z')
  fill('#fee8bc',705,575,177,40)
  fill('#fff6d2',736,551,117,25)
  fill('#ff8652',695,572,196,8)
  fill('#ff9b53',730,547,131,6)
  fill('#263063',762,530,21,17)
  fill('#ff6c42',762,529,21,7)
  fill('#ffdd88',817,509,3,38)
  path('#ff6229','M820 509L847 516 820 523Z')
  for(let n=0;n<12;n++){
   fill(ink,711+n*14,585,10,20)
   fill(sun,712+n*14,593,7,11)
   if(n<8)fill('#29497f',741+n*14,557,10,11)
  }
  for(let n=0;n<12;n++)oval(paper,714+14*n,622,2.5)
  // Foreground waterside railing.
  path('#0e2451','M0 627L459 698H0Z')
  for(let i=0;i<6;i++)fill(ink,i*79,579+i*18,13,130)
  path('#eca476','M0 577L463 685',14);path('#10254b','M0 584L463 691',12)
  bot(c,239,593,1.06)
  // Poster texture.
  for(let i=0;i<51000;i++){
   fill(rand()>.5?'#faecd629':'#19093222',rand()*1200,rand()*700,1.65,.92)
  }
  fill(paper,0,698,1200,102)
  c.strokeStyle=paper;c.lineWidth=43;c.strokeRect(0,0,1200,800)
 }
 function front(c,base,lines,date){
  c.drawImage(base.canvas,0,0,width,height)
  const {oval,text}=pen(c)
  oval('#ff8051',62,744,13)
  text(lines[0],95,758,'800 39px Outfit, sans-serif',ink,'left',785)
  signature(c,936,731,1.13)
  c.save();c.translate(1057,631);c.rotate(-.13)
  oval(paper,0,0,84)
  for(let n=0;n<38;n++)oval(paper,82*Math.cos(n*Math.PI/19),82*Math.sin(n*Math.PI/19),6)
  c.restore()
  stamp(c,1057,631,1.13,date)
 }
 function back(c,lines,date){
  const {fill,path,oval,text,grad}=pen(c)
  fill(paper,0,0,1200,800)
  c.save();c.translate(36,36);c.rotate(-.18)
  for(let i=-200;i<1400;i+=104){
   fill('#eb6041',i,-100,52,1320)
   fill(ink,i+52,-100,52,1320)
  }
  c.restore()
  fill(paper,18,18,1164,764)
  text(t('给好奇的你','To a curious soul'),78,148,'800 62px Outfit, sans-serif',ink,'left',600)
  path('#ecaa56','M79 182Q243 170 454 180',6)
  for(let i=0;i<3;i++){
   fill('#dcb888',81,320+i*102,603,2)
   text(lines[i+1],84,299+i*102,'600 47px Outfit, sans-serif',ink,'left',599)
  }
  signature(c,404,612,1.67)
  fill('#d5b287',727,87,2,628)
  c.save();c.translate(1011,195);c.rotate(.07)
  fill('#f4c690',-103,-120,206,240)
  for(const sign of [-1,1]){
   for(let i=-90;i<=90;i+=18)oval(paper,i,sign*120,6)
   for(let i=-108;i<=108;i+=18)oval(paper,sign*103,i,6)
  }
  fill(grad(-100,99,'#1b458c','#6794c2','#ffa467'),-88,-105,176,208)
  oval('#fff0b8',-42,-51,28);bot(c,0,-15,.77)
  text('Blake',0,90,'800 31px Outfit, sans-serif',paper,'center')
  c.restore()
  stamp(c,865,264,1.13,date)
  text(t('上海 · 黄浦江','Huangpu River'),789,436,'800 39px Outfit, sans-serif',ink,'left',330)
  text('Shanghai, China',789,497,'700 29px Space, monospace',ink,'left',330)
  for(let k=0;k<3;k++)fill('#d5b287',789,528+k*51,328,2)
  text('a279679426.github.io',789,704,'700 24px Space, monospace',ink,'left',339)
 }
 const icons={
  close:'M6 6l12 12M18 6 6 18',
  flip:'M2 10c0-3 5-5 10-5s10 2 10 5-5 5-10 5c-3 0-6-.8-8-2.3m5-1-5 1 .5 5',
  new:'M3 11a9 9 0 0 1 15-6l3 3M21 3v5h-5M21 13a9 9 0 0 1-15 6l-3-3m5 0H3v5',
  save:'M12 3v12M7 10l5 5 5-5M4 15v5h16v-5'
 }
 const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'
 let trail=[],session=0,dlg,base,index=0,isBack=false,previous
 const $=s=>dlg.querySelector(s)
 function paint(){
  const parts=new Intl.DateTimeFormat('en',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts()
  const date=['year','month','day'].map(key=>parts.find(p=>p.type===key).value).join('.')
  const lines=wishes[index]
  try{
   if(!base){const art=surface(); printScene(art);base=art}
   const a=surface(),b=surface()
   front(a,base,lines,date);back(b,lines,date)
   $('.pc-front').src=a.canvas.toDataURL()
   $('.pc-back').src=b.canvas.toDataURL()
   $('.pc-art').hidden=$('.pc-save').hidden=false
   $('.pc-error').hidden=true
  }catch{
   $('.pc-art').hidden=$('.pc-save').hidden=true
   $('.pc-error').hidden=false
  }
  showSide()
 }
 function showSide(){
  const lines=wishes[index]
  $('.pc-art').setAttribute('aria-pressed',isBack)
  $('.pc-turn').innerHTML=icon('flip')+(isBack?t('看正面','Front'):t('翻面','Flip'))
  $('.pc-save').download='Blake-Shanghai-'+(isBack?'letter':'view')+'.png'
  if(!$('.pc-save').hidden)$('.pc-save').href=$(isBack?'.pc-back':'.pc-front').src
  $('.pc-say').textContent=isBack?lines.slice(1).join(' '):lines[0]
 }
 function create(){
  dlg=document.createElement('dialog')
  dlg.id='blake-postcard';dlg.setAttribute('aria-labelledby','pc-title')
  dlg.innerHTML=`
   <header><h2 id="pc-title" tabindex="-1" autofocus>${t('一张来自上海的明信片','A postcard from Shanghai')}</h2>
    <button type="button" class="pc-x" aria-label="${t('关闭','Close')}">${icon('close')}</button>
   </header>
   <button type="button" class="pc-art" aria-label="${t('翻转明信片','Turn the postcard over')}" aria-describedby="pc-description"><span>
    <img class="pc-front" alt="" draggable="false"><img class="pc-back" alt="" draggable="false">
   </span></button>
   <p class="pc-error" hidden>${t('当前浏览器画不出明信片，但你仍可以读到留言。','This browser cannot draw the postcard. You can still read the note.')}</p>
   <p id="pc-description">${t('小机器人在黄浦江边看落日，东方明珠亮起了灯。','The studio robot watches the last light on the Huangpu as the Oriental Pearl Tower lights up.')}</p>
   <p class="pc-say" aria-live="polite"></p>
   <section>
    <button type="button" class="pc-turn"></button>
    <button type="button" class="pc-next">${icon('new')}${t('换一句','New note')}</button>
    <button type="button" class="pc-ai">✦ ${t('AI 寄语','AI note')}</button>
    <a class="pc-save">${icon('save')}${t('保存此面','Save side')}</a>
   </section><p class="pc-info" role="status"></p>`
  document.body.append(dlg)
  const turn=()=>{isBack=!isBack;showSide()}
  $('.pc-art').onclick=$('.pc-turn').onclick=turn
  $('.pc-next').onclick=()=>{index=(index+1)%wishes.length;paint()}
  const info=$('.pc-info'),btn=$('.pc-ai')
  btn.onclick=async()=>{
   const id=session
   btn.disabled=true
   info.textContent=t('正在写明信片…','Writing your postcard…')
   try{
    const data=await studioAI.run('postcard',trail.join(' → '))
    if(id!==session)return
    const lines=data.answer.split(/\n+/).map(x=>x.trim()).filter(Boolean)
    if(lines.length!==4||lines.some(s=>s.length>(en?47:21)))throw Error(t('这段寄语装不下，请再试一次。','That note did not fit. Try again.'))
    index=4;wishes[index]=lines;isBack=true;paint()
    info.textContent=t('寄语已印到明信片两面。','Your note is printed on both sides.')
   }catch(e){if(id===session)info.textContent=e.message}
   finally{if(id===session)btn.disabled=false}
  }
  $('.pc-x').onclick=()=>dlg.close()
  dlg.addEventListener('click',e=>{
   if(e.target!==dlg)return
   const b=dlg.getBoundingClientRect()
   if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dlg.close()
  })
  dlg.addEventListener('close',()=>{
   if(dlg.open)return
   session++
   if(previous?.isConnected)previous.focus({preventScroll:true})
   previous=null
   for(const el of dlg.querySelectorAll('img'))el.removeAttribute('src')
   $('.pc-save').removeAttribute('href')
   base=null
  })
 }
 document.addEventListener('blake-postcard',e=>{
  if(!dlg)create()
  if(dlg.open)return
  session++;trail=e.detail||[]
  $('.pc-ai').disabled=false
  $('.pc-info').textContent=t('点「AI 寄语」仅把集章顺序发送给 Agnes。','AI note sends only your stamp order to Agnes.')
  previous=document.activeElement
  isBack=false
  paint()
  dlg.showModal()
  dlg.scrollTop=0
 })
})()
