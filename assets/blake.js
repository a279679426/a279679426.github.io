(()=>{
 const $=s=>document.querySelector(s), menu=$('.menu'), list=$('nav'), topbar=$('#nav'), light=$('dialog'), photos=[...document.querySelectorAll('.pic')], anchors=[...list.querySelectorAll('a')]
 function openMenu(open){list.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
 menu.onclick=()=>openMenu(!list.classList.contains('open'))
 document.addEventListener('click',e=>{if(!e.target.closest('.menu'))openMenu(false)})
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&list.classList.contains('open')){openMenu(false);menu.focus()}})
 const sections=anchors.map(a=>$(a.hash))
 function refresh(){
  const box=sections[0].getBoundingClientRect()
  topbar.classList.toggle('dark',box.top<=38&&box.bottom>38)
  const line=innerHeight*.29
  anchors.forEach((a,i)=>{let r=sections[i].getBoundingClientRect();a.classList.toggle('on',r.top<=line&&r.bottom>line||i===0&&$('#bio').getBoundingClientRect().top<=line&&$('#bio').getBoundingClientRect().bottom>line)})
 }
 addEventListener('scroll',refresh,{passive:true});addEventListener('resize',refresh);refresh()
 let current=0
 function change(i){
  current=(i+photos.length)%photos.length
  let source=photos[current].querySelector('img'),target=$('dialog img')
  target.src=source.src;target.alt=source.alt
  $('dialog div span').textContent=source.alt+'  '+(current+1)+' / '+photos.length
 }
 photos.forEach((p,i)=>p.onclick=()=>{change(i);light.showModal()})
 $('.close').onclick=()=>light.close()
 $('.next').onclick=()=>change(current+1)
 $('.prev').onclick=()=>change(current-1)
 light.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')change(current-1);if(e.key==='ArrowRight')change(current+1)})
 light.addEventListener('click',e=>{if(e.target===light)light.close()})
})()
