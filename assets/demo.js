;(()=>{
 const panel=document.getElementById('demo')
 const en=document.documentElement.lang==='en'
 const filters=panel.querySelectorAll('[data-filter]')
 const records=Array.from(panel.querySelectorAll('li'))
 for(const f of filters) f.onclick=()=>{
  for (const b of filters)b.setAttribute('aria-pressed',String(b===f))
  for(const row of records)row.hidden=f.dataset.filter!=='all'&&!row.classList.contains(f.dataset.filter)
  const n=records.filter(x=>!x.hidden).length
  const m=records.filter(x=>!x.hidden&&x.classList.contains('review')).length
  panel.querySelector('[role=status]').textContent=en?n+' records shown, '+m+' pending review':'显示 '+n+' 条记录，其中 '+m+' 条待复核'
 }
 const slider=panel.querySelector('input')
 if(!slider)return
 const out=panel.querySelector('output')
 const bars=Array.from(panel.querySelectorAll('[data-amplitude]'))
 const paint=()=>{
  const v=Number(slider.value)
  out.value=v+'%'
  slider.setAttribute('aria-valuetext',out.value)
  for(const bar of bars){
   const h=Math.max(1,Number(bar.dataset.amplitude)*v/100)
   bar.setAttribute('height',h)
   bar.setAttribute('y',60-h/2)
  }
 }
 slider.addEventListener('input',paint)
 paint()
})()
