(()=>{
 const $=s=>document.querySelector(s), menu=$('.menu'), list=$('nav'), topbar=$('#nav'), light=$('#lightbox'), anchors=[...list.querySelectorAll('a[href^="#"]')]
 function openMenu(open){list.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
 menu.onclick=()=>openMenu(!list.classList.contains('open'))
 document.addEventListener('click',e=>{if(!e.target.closest('.menu'))openMenu(false)})
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&list.classList.contains('open')){openMenu(false);menu.focus()}})
 const sections=anchors.map(a=>$(a.hash))
 function refresh(){
  const box=sections[0].getBoundingClientRect()
  topbar.classList.toggle('dark',box.top<=38&&box.bottom>38)
  const honors=$('#honors').getBoundingClientRect()
  topbar.classList.toggle('over-honors',honors.top<=90&&honors.bottom>=0)
  const coaching=$('#coaching')?.getBoundingClientRect()
  topbar.classList.toggle('over-coaching',!!coaching && coaching.top<=90 && coaching.bottom>0)
  const line=innerHeight*.29
  anchors.forEach((a,i)=>{let r=sections[i].getBoundingClientRect();a.classList.toggle('on',r.top<=line&&r.bottom>line||i===0&&$('#bio').getBoundingClientRect().top<=line&&$('#bio').getBoundingClientRect().bottom>line)})
 }
 addEventListener('scroll',refresh,{passive:true});addEventListener('resize',refresh);refresh()
 const viewer=$('.viewer'), target=$('.viewer img'), zoom=$('.zoom'), en=document.documentElement.lang==='en'
 let current=0,photos=[]
 function magnify(on){
  viewer.classList.toggle('zoomed',on)
  zoom.setAttribute('aria-pressed',String(on))
  zoom.textContent=on?(en?'Fit':'还原'):(en?'Zoom':'放大')
  viewer.scrollTo(on?(viewer.scrollWidth-viewer.clientWidth)/2:0,on?(viewer.scrollHeight-viewer.clientHeight)/2:0)
 }
 function change(i){
  current=(i+photos.length)%photos.length
  const source=photos[current].querySelector('img')
  magnify(false)
  zoom.hidden=!photos[current].classList.contains('certificate')
  target.hidden=false;$('.viewer p').hidden=true
  target.src=source.src;target.alt=source.alt
  $('#caption').textContent=source.alt+'  '+(current+1)+' / '+photos.length
 }
 target.onerror=()=>{target.hidden=zoom.hidden=true;$('.viewer p').hidden=false}
 zoom.onclick=()=>magnify(!viewer.classList.contains('zoomed'))
 target.onclick=()=>{if(viewer.classList.contains('zoomed'))magnify(false)}
 for(const selector of ['.pic','.certificate']){
  const group=[...document.querySelectorAll(selector)]
  group.forEach((p,i)=>{
   p.onclick=()=>{photos=group;change(i);light.showModal()}
   if(selector==='.certificate'){
    const img=p.querySelector('img')
    img.onerror=()=>{img.hidden=true;img.nextElementSibling.hidden=false}
    if(img.complete&&!img.naturalWidth)img.onerror()
   }
  })
 }
 $('.close').onclick=()=>light.close()
 $('.next').onclick=()=>change(current+1)
 $('.prev').onclick=()=>change(current-1)
 light.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')change(current-1);if(e.key==='ArrowRight')change(current+1)})
 light.addEventListener('click',e=>{if(e.target===light)light.close()})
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
  lang.setAttribute('href',base+(['#coaching','#start-coaching','#training','#contact'].includes(location.hash)?location.hash:''))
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
