(()=>{
 const $=s=>document.querySelector(s), menu=$('.menu'), list=$('nav'), topbar=$('#nav'), light=$('dialog'), anchors=[...list.querySelectorAll('a[href^="#"]')]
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
