(()=>{
 const $=s=>document.querySelector('.showcase '+s)
 const tabs=[...document.querySelectorAll('.tabs a')],link=$('.main-shot'),shot=$('.main-shot img')
 const dialog=$('dialog'),pan=$('.pan'),large=$('.pan img')
 let active=0
 function zoom(on){
  pan.classList.toggle('zoom',on)
  pan.scrollTo(on?(pan.scrollWidth-pan.clientWidth)/2:0,on?(pan.scrollHeight-pan.clientHeight)/2:0)
 }
 function select(n){
  active=(n+tabs.length)%tabs.length
  const tab=tabs[active]
  tabs.forEach(a=>a.setAttribute('aria-current',String(a===tab)))
  shot.hidden=false
  link.hidden=false
  shot.alt=large.alt=$('.caption').textContent=tab.dataset.note
  link.href=shot.src=$('.panel a').href=tab.href
  if(dialog.open)large.src=tab.href
  $('.panel b').textContent=(active+1)+' / '+tabs.length
  zoom(false)
 }
 shot.onerror=()=>{link.hidden=true;$('.caption').textContent=document.documentElement.lang==='en'?'Screenshot unavailable. Choose another view.':'这张截图暂时无法显示，请切换其他界面。'}
 if(shot.complete&&!shot.naturalWidth)shot.onerror()
 tabs.forEach((a,i)=>a.onclick=e=>{if(!e.metaKey&&!e.ctrlKey){e.preventDefault();select(i)}})
 link.onclick=e=>{
  if(!dialog.showModal||e.ctrlKey||e.metaKey)return
  e.preventDefault()
  dialog.showModal();select(active)
 }
 large.onclick=()=>zoom(!pan.classList.contains('zoom'))
 $('.prev').onclick=()=>select(active-1)
 $('.next').onclick=()=>select(active+1)
 $('.close').onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
 dialog.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();select(active+(e.key==='ArrowLeft'?-1:1))}}
})()
