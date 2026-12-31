(()=>{
 const $=s=>document.querySelector(s), menu=$('.menu'), list=$('nav'), topbar=$('#nav'), light=$('#lightbox'), anchors=[...list.querySelectorAll('a[href^="#"]')]
 function openMenu(open){list.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
 menu.onclick=()=>openMenu(!list.classList.contains('open'))
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&list.classList.contains('open')){openMenu(false);menu.focus()}})
 document.addEventListener('click',e=>{if(!e.target.closest('.menu'))openMenu(false)})
 const sections=anchors.map(a=>$(a.hash))
 function refresh(){
  const box=$('#about').getBoundingClientRect()
  topbar.classList.toggle('dark',box.top<=38&&box.bottom>topbar.offsetHeight+20)
  const sheet=$('.sheet').getBoundingClientRect()
  topbar.classList.toggle('over-paper',sheet.top<=topbar.offsetHeight+24&&sheet.bottom>38)
  const honors=$('#honors').getBoundingClientRect()
  topbar.classList.toggle('over-honors',honors.top<=90&&honors.bottom>=0)
  const coaching=$('#coaching')?.getBoundingClientRect()
  topbar.classList.toggle('over-coaching',!!coaching && coaching.top<=90 && coaching.bottom>0)
  const line=innerHeight*.29
  anchors.forEach((a,i)=>{let r=sections[i].getBoundingClientRect();a.classList.toggle('on',r.top<=line&&r.bottom>line||a.hash==='#about'&&$('#bio').getBoundingClientRect().top<=line&&$('#bio').getBoundingClientRect().bottom>line)})
 }
 addEventListener('scroll',refresh,{passive:true});addEventListener('resize',refresh);refresh()
 const viewer=$('.viewer'), target=$('.viewer img'), zoom=$('.zoom'), en=document.documentElement.lang==='en'
 let current=0,photos=[],origin=null,swipe=null
 const closeButton=light.querySelector('.close')
 // A non-modal dialog can otherwise focus the end of the document on mobile.
 function openPhoto(button){
  if(origin)return
  origin={button,x:scrollX,y:scrollY,width:innerWidth,top:button.getBoundingClientRect().top}
  document.documentElement.classList.add('viewing-photo')
  if(typeof light.showModal==='function'){
   try{light.showModal()}catch{light.setAttribute('open','')}
  }else light.setAttribute('open','')
  closeButton.focus({preventScroll:true})
 }
 function restorePage(){
  if(!origin||light.hasAttribute('open'))return
  const {button,x,y,width,top}=origin
  origin=swipe=null
  light.classList.remove('view-project')
  document.documentElement.classList.remove('viewing-photo')
  button.focus({preventScroll:true})
  // When the phone rotated, follow the thumbnail through the layout change.
  const returnY=width===innerWidth?y:scrollY+button.getBoundingClientRect().top-Math.min(top,innerHeight*.4)
  if(scrollX!==x||scrollY!==returnY)window.scrollTo({left:x,top:returnY,behavior:'instant'})
 }
 function closePhoto(){
  if(typeof light.close==='function')light.close()
  else light.removeAttribute('open')
  restorePage()
 }
 light.addEventListener('close',restorePage)
 light.addEventListener('cancel',e=>{e.preventDefault();closePhoto()})
 function magnify(on){
  viewer.classList.toggle('zoomed',on)
  zoom.setAttribute('aria-pressed',String(on))
  zoom.textContent=on?(en?'Fit':'还原'):(en?'Zoom':'放大')
  viewer.scrollLeft=on?(viewer.scrollWidth-viewer.clientWidth)/2:0
  viewer.scrollTop=on?(viewer.scrollHeight-viewer.clientHeight)/2:0
 }
 function change(i){
  current=(i+photos.length)%photos.length
  const source=photos[current].querySelector('img')
  magnify(false)
  zoom.hidden=photos[current].classList.contains('pic')
  target.hidden=false;$('.viewer p').hidden=true
  target.src=source.src;target.alt=source.alt
  $('#caption').textContent=source.alt+'  '+(current+1)+' / '+photos.length
 }
 target.onerror=()=>{magnify(false);target.hidden=zoom.hidden=true;$('.viewer p').hidden=false}
 zoom.onclick=()=>magnify(!viewer.classList.contains('zoomed'))
 target.onclick=()=>{if(viewer.classList.contains('zoomed'))magnify(false)}
 for(const selector of ['.pic','.certificate']){
  const group=[...document.querySelectorAll(selector)]
  group.forEach((p,i)=>{
   p.onclick=()=>{photos=group;change(i);openPhoto(p)}
   const img=p.querySelector('img')
   img.onerror=()=>{
    img.hidden=true
    if(selector==='.certificate')img.nextElementSibling.hidden=false
    else p.classList.add('photo-missing')
   }
   if(img.complete&&!img.naturalWidth)img.onerror()
  })
 }
 document.querySelectorAll('.work').forEach(link=>{
  link.addEventListener('blake-preview',()=>{
   photos=[...document.querySelectorAll('.work')].filter(item=>item.querySelector('img'))
   if(!photos.includes(link))return
   light.classList.add('view-project')
   change(photos.indexOf(link))
   openPhoto(link.closest('.project-housing')?.querySelector('.expand')||link)
  })
 })
 closeButton.onclick=closePhoto
 $('.next').onclick=()=>change(current+1)
 $('.prev').onclick=()=>change(current-1)
 light.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();closePhoto()}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault()
   change(current+(e.key==='ArrowLeft'?-1:1))
  }
  if(e.key==='Tab'){
   const edge=light.querySelector('.next')
   if(e.shiftKey&&e.target===closeButton){e.preventDefault();edge.focus()}
   else if(!e.shiftKey&&e.target===edge){e.preventDefault();closeButton.focus()}
  }
 })
 light.addEventListener('click',e=>{if(e.target===light||e.target===viewer)closePhoto()})
 viewer.addEventListener('touchstart',e=>{
  swipe=e.touches.length===1&&!viewer.classList.contains('zoomed')?e.touches[0]:null
 },{passive:true})
 viewer.addEventListener('touchcancel',()=>{swipe=null})
 viewer.addEventListener('touchend',e=>{
  if(!swipe)return
  const t=e.changedTouches[0],dx=t.clientX-swipe.clientX,dy=t.clientY-swipe.clientY
  swipe=null
  if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.4){
   if(e.cancelable)e.preventDefault()
   change(current+(dx<0?1:-1))
  }
 },{passive:false})
})()
;(()=>{
 const section=document.getElementById('coaching')
 if(!section)return
 const button=section.querySelector('.copy-brief'),fallback=section.querySelector('.brief-fallback'),field=fallback.querySelector('textarea'),message=section.querySelector('.copy-status')
 const en=document.documentElement.lang==='en'
 button.hidden=false
 button.addEventListener('click',async()=>{
  try{
   await navigator.clipboard.writeText(field.value)
   message.textContent=en?'Copied. Paste into WeChat and fill in your details.':'已复制，粘贴到微信后补充你的需求。'
   fallback.hidden=true
  }catch{
   message.textContent=''
   fallback.hidden=false
   field.focus()
   field.select()
  }
 })
 const lang=document.querySelector('.lang')
 const base=lang.getAttribute('href')
 function keepSection(){
  lang.setAttribute('href',base+(['#case-team','#case-creator','#case-office','#case-build','#bio','#team-projects','#coaching','#start-coaching','#training','#contact','#about','#projects','#library','#honors','#workbench'].includes(location.hash)?location.hash:''))
 }
 keepSection()
 window.addEventListener('hashchange',keepSection)
})()
;(()=>{
 const card=document.getElementById('wechat')
 if(!card)return
 const en=document.documentElement.lang==='en'
 const codes=document.querySelectorAll('.wx-code')
 function unavailable(img){
  const container=img.closest('figure')
  if(!container || container.classList.contains('unavailable'))return
  container.classList.add('unavailable')
  const p=document.createElement('p')
  p.textContent=en?'QR code unavailable. Please use the GitHub link.':'二维码暂时无法加载，请用 GitHub 联系我。'
  container.replaceChildren(p)
  if(card.contains(container)){
   card.querySelector('.wx-save').hidden=true
   card.querySelector('#wx-instructions').hidden=true
  }
 }
 codes.forEach(img=>{
  img.addEventListener('error',()=>unavailable(img))
  if(img.complete&&!img.naturalWidth)unavailable(img)
 })
 if(!card.showModal)return
 const dismiss=card.querySelector('.wx-dismiss')
 document.querySelectorAll('.wx-open').forEach(el=>{
  el.setAttribute('aria-haspopup','dialog')
  el.setAttribute('aria-controls','wechat')
  el.addEventListener('click',event=>{
   if(event.shiftKey||event.metaKey||event.ctrlKey||event.altKey)return
   event.preventDefault()
   if(!card.open)card.showModal()
   card.scrollTop=0
   dismiss.focus({preventScroll:true})
  })
 })
 dismiss.addEventListener('click',()=>card.close())
 card.addEventListener('click',e=>{
  if(e.target!==card)return
  const box=card.getBoundingClientRect()
  if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)card.close()
 })
})()
;(()=>{
const clock=document.querySelector('.local-time time')
if(!clock)return
const format=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Asia/Shanghai'})
function tick(){clock.textContent=clock.dateTime=format.format(Date.now());setTimeout(tick,60020-Date.now()%60000)}
tick()
const hero=document.querySelector('.hero')
function inRoom(){document.body.classList.toggle('studio-nav',hero.getBoundingClientRect().bottom>106)}
inRoom();addEventListener('scroll',inRoom,{passive:true});addEventListener('resize',inRoom)
})()

;(()=>{
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 const paused=()=>document.body.classList.contains('paused')||reduce.matches
 for(const shot of document.querySelectorAll('#projects .work .shot')){
  const image=shot.querySelector('img'),link=shot.closest('a')
  const holder=document.createElement('div')
  holder.className='project-housing'
  link.before(holder)
  holder.append(link)
  const enlarge=document.createElement('button')
  enlarge.type='button'
  enlarge.className='expand'
  enlarge.setAttribute('aria-label',(document.documentElement.lang==='en'?'Enlarge preview of ':'放大预览 · ')+image.alt)
  enlarge.setAttribute('aria-haspopup','dialog')
  enlarge.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="M15.5 15.5 21 21M7 10h6m-3-3v6"/></svg>'
  holder.append(enlarge);enlarge.onclick=()=>link.dispatchEvent(new Event('blake-preview'))
  const computer=document.createElement('div')
  computer.className='notebook'
  computer.innerHTML='<div class="lid"><div class="display"></div></div><div class="deck" aria-hidden="true"><div></div><i></i></div>'
  const screen=computer.querySelector('.display')
  screen.append(image)
  shot.append(computer)
  function offline(){
   enlarge.hidden=true;screen.replaceChildren()
   const label=document.createElement('span')
   label.textContent=image.alt
   label.setAttribute('aria-hidden','true')
   screen.append(label)
  }
  image.addEventListener('error',offline)
  if(image.complete&&!image.naturalWidth)offline()
  link.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||paused())return
    const b=shot.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=Math.min(1,(e.clientY-b.top)/b.height)
    computer.style.setProperty('--yaw',((x-.5)*23).toFixed(1)+'deg')
    computer.style.setProperty('--pitch',(y*9+3).toFixed(1)+'deg')
    computer.style.setProperty('--highlight',(115*x).toFixed(1)+'%')
  })
  link.addEventListener('pointerleave',()=>computer.removeAttribute('style'))
 }
})()

;(()=>{
 const shelf=document.querySelector('#library .fresh.topics')
 if(!shelf||shelf.classList.contains('bookcase'))return
 // Each plate is printed in three inks, with the paper colour left visible.
 const plates={
  growth:'<path fill="var(--pop)" stroke="none" d="M25 61A35 35 0 1 1 95 61Z"/><path fill="var(--stock)" d="M11 57q28-7 49 5 22-12 49-5v19q-28-5-49 5-22-10-49-5Z"/><path d="M16 62q25-5 44 6 20-11 44-6M16 70q26-4 44 5 18-9 44-5M60 64V35"/><path fill="var(--stock)" d="M60 47Q40 51 34 32q22-3 26 15Zm0-10Q60 14 86 13q-3 22-26 24Z"/><path d="m70 28 7-7M49 41l-6-4M19 29v11m-5-5h10m65 4h10m-5-5v10"/>',
  'creator-ip':'<circle cx="60" cy="43" r="35" fill="var(--pop)" stroke="none"/><g transform="rotate(12 60 42)"><rect fill="var(--stock)" x="44" y="8" width="32" height="49" rx="16"/><path d="M44 22h10m-10 7h10m-10 7h10m22-14H66m10 7H66m10 7H66M36 35v7a24 24 0 0 0 48 0v-7M60 66v14m-16 0h32"/></g><path d="M16 31v16m7-11v6m-14-5v4m92 0v16m7-11v6m-14-5v4M99 11v14m-7-7h14"/>',
  business:'<path fill="var(--pop)" stroke="none" d="M19 77a41 41 0 0 1 82 0Z"/><path d="M13 77h95M21 77V63h12v14m8 0V55h12v22m8 0V46h12v31m8 0V33h12v44" fill="var(--stock)"/><path d="M20 52Q56 45 89 14" stroke-dasharray="4 6"/><path fill="var(--stock)" d="m57 15 49-8-19 33-6-16Z"/><path d="m81 24 25-17M32 11v16m-8-8h16m-23 9v10m-5-5h10"/>',
  development:'<path fill="var(--pop)" stroke="none" d="M10 75q0-66 56-66 44 0 44 66Z"/><rect x="23" y="13" width="74" height="56" rx="7" fill="var(--stock)"/><rect x="29" y="19" width="62" height="40" rx="4" fill="var(--book)"/><path d="m48 32-8 7 8 6m24-13 8 7-8 6m-9-18-6 24M79 64h8M51 69l-3 9m21-9 3 9M39 79h42M10 28v12m-6-6h12m91 12v12m-6-6h12"/>',
  fde:'<circle cx="60" cy="46" r="37" fill="var(--pop)" stroke="none"/><g transform="rotate(-9 60 43)"><rect x="31" y="13" width="56" height="66" rx="5" fill="var(--stock)"/><path d="M46 10h8a5 5 0 0 1 10 0h8v10H46Z" fill="var(--book)"/><path d="m39 32 4 4 6-7m7 4h20m-37 14 4 4 6-7m7 4h12m-29 14 4 4 6-7"/></g><path fill="var(--pop)" d="M61 71 88 47c-2-11 6-19 17-17l-10 9 7 8 10-9c2 12-7 19-17 17L70 80c-7 6-15-3-9-9Z"/><path d="M15 19v10m-5-5h10"/>',
  web3:'<circle cx="60" cy="44" r="37" fill="var(--pop)" stroke="none"/><g fill="var(--stock)"><path d="m60 6 20 11v22L60 50 40 39V17Zm0 44V28l20-11M60 28 40 17"/><path d="m36 38 20 11v22L36 82 16 71V49Zm0 44V60l20-11M36 60 16 49"/><path d="m84 38 20 11v22L84 82 64 71V49Zm0 44V60l20-11M84 60 64 49"/></g><path d="M23 16v14m-7-7h14m64 4h10m-5-5v10"/>'
 }
 const books=[...shelf.querySelectorAll(':scope > a')]
 if(books.length!==6)return
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 for(const link of books){
  const key=link.getAttribute('href').split('.')[0]
  const title=link.firstChild, count=link.querySelector('i')
  if(!plates[key]||title.nodeType!==3||!count)return
 }
 for(const link of books){
  const key=link.getAttribute('href').split('.')[0]
  const title=link.firstChild,count=link.querySelector('i')
  const volume=document.createElement('span')
  volume.className='volume'
  volume.innerHTML='<span class="folio-edge" aria-hidden="true"></span><span class="folio-top" aria-hidden="true"></span><span class="jacket"><span class="book-title"></span><svg aria-hidden="true" viewBox="0 0 120 88" fill="none" stroke="currentColor" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round">'+plates[key]+'</svg></span>'
  volume.querySelector('.book-title').append(title)
  volume.querySelector('.jacket').append(count)
  link.append(volume)
  link.addEventListener('pointermove',e=>{
   if(e.pointerType!=='mouse'||reduce.matches||document.body.classList.contains('paused'))return
   const b=link.getBoundingClientRect()
   volume.style.setProperty('--turn',(-13+10*(e.clientX-b.left)/b.width)+'deg')
   volume.style.setProperty('--pitch',(-10+8*(e.clientY-b.top)/b.height)+'deg')
  })
  link.addEventListener('pointerleave',()=>{volume.style.removeProperty('--turn');volume.style.removeProperty('--pitch')})
 }
 shelf.classList.add('bookcase')
})()

// The still studio can answer taps even before the 3D bundle is available.
;(()=>{
 const bot=document.querySelector('.bot-play')
 if(!bot)return
 const stage=document.querySelector('.stage'),bubble=bot.querySelector('span')
 const en=document.documentElement.lang==='en'
 const hints=en?['A heart for you!','Try the guitar!','Tap the skyline!','Say cheese!','Tap the plant!']:['嗨，给你比个心！','试试拨动吉他！','点点窗外的上海！','对着镜头笑一个！','戳戳旁边的盆栽！']
 const still=en?['Hi there! ♥','Dot → projects']:['嗨，找到我啦！♥','点橙色圆点看项目']
 let count=0,timer
 bot.addEventListener('click',()=>{
  const lines=stage.classList.contains('ready')?hints:still
  bubble.textContent=lines[count++%lines.length]
  bot.classList.add('hi')
  clearTimeout(timer)
  timer=setTimeout(()=>{bot.classList.remove('hi');bubble.textContent=''},2400)
 })
 bot.parentElement.hidden=false
})()
