(()=>{
 const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
 const en=document.documentElement.lang==='en',t=(zh,eng)=>en?eng:zh
 const units=all('.unit'),links=all('#toc nav a'),toc=$('#toc'),small=matchMedia('(max-width:800px)')
 const storeKey='blake-fde-v1-'+document.documentElement.lang
 const drafts={},done=new Set()
 let local=true
 const warn=()=>{local=false;all('.privacy').forEach(el=>el.textContent=t('浏览器无法保存，请在离开前导出作业。','Storage unavailable. Export before leaving.'))}
 try{
  const data=JSON.parse(localStorage.getItem(storeKey)||'{}')
  units.forEach(({id})=>{
   if(typeof data.drafts?.[id]==='string')drafts[id]=data.drafts[id]
   if(Array.isArray(data.done)&&data.done.includes(id))done.add(id)
  })
 }catch{warn()}
 function save(){
  try{localStorage.setItem(storeKey,JSON.stringify({drafts,done:[...done]}))}catch{warn()}
 }
 const volume=$('#volume')
 $('.lab').hidden=false
 function recalc(){
  const n=Number(volume.value),gross=n*20,balance=gross-800
  $('#batches').textContent=n+' / 80'
  $('#timevalue').textContent='¥'+gross.toLocaleString('en-US')
  $('#net').textContent=(balance<0?'−':'')+'¥'+Math.abs(balance)
  const months=balance>0?(3300/balance).toFixed(1):null
  $('#payback').textContent=balance>0?t('按当前使用量，约 '+months+' 个月抵回试点投入。','At this volume the pilot pays back in about '+months+' months.'):balance===0?t('刚好覆盖月度支出，尚无余量抵回试点投入。','Monthly costs are covered, with nothing left to offset the pilot.'):t('时间价值还不够覆盖月度支出，先查明使用障碍。','Time value falls short of monthly costs. Investigate barriers to use.')
 }
 volume.oninput=recalc;recalc()
 const written=()=>units.filter(u=>drafts[u.id]?.trim()).length
 function stats(){
  $('#summary').textContent=t('已完成 '+done.size+' / 8 课，已填写 '+written()+' / 8 份作业。',done.size+' of 8 lessons complete. '+written()+' of 8 tasks filled in.')
 }
 function refresh(){
  const next=units.find(u=>!done.has(u.id))
  const start=$('#start')
  start.href=next?'#'+next.id:'#final'
  if(!next)start.textContent=t('结课检查','Final review')+' ↓'
  else if(done.size)start.textContent=t('继续第 '+next.dataset.id+' 课','Continue lesson '+next.dataset.id)+' ↓'
  else start.textContent=t('开始第一课','Start lesson 1')+' ↓'
  $('#count').textContent=done.size+' / 8'
  $('progress').value=done.size
  units.forEach((u,i)=>{
   const v=done.has(u.id),btn=u.querySelector('.mark')
   btn.setAttribute('aria-pressed',String(v))
   btn.textContent=v?t('✓ 已完成，撤销','✓ Completed · Undo'):t('标记完成','Mark complete')
   links[i].classList.toggle('done',v)
   links[i].setAttribute('aria-label',links[i].textContent+(v?t('，已完成',', completed'):''))
  });stats()
 }
 all('.quiz,.mark,.actions,.finish,.write,progress').forEach(e=>e.hidden=false)
 for(const u of units){
  const task=u.querySelector('textarea'),buttons=u.querySelectorAll('.quiz button'),tip=u.querySelector('.saved')
  task.value=drafts[u.id]||''
  task.oninput=()=>{
   drafts[u.id]=task.value;save();stats()
   tip.textContent=local?t('已保存在此浏览器','Saved in this browser'):t('无法保存，请导出作业','Export your work before leaving')
  }
  buttons.forEach(b=>b.onclick=()=>{
   buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
   u.querySelector('.feedback').textContent=(b.dataset.ok==='1'?t('判断正确。','Correct. '):t('再想一想。','Try again. '))+b.dataset.feedback
  })
  u.querySelector('.mark').onclick=()=>{if(done.has(u.id))done.delete(u.id);else done.add(u.id);save();refresh()}
 }
 function download(){
  const lines=[$('h1').textContent,t('已填写 ','Responses ')+written()+' / 8']
  for(const u of units){
   const v=drafts[u.id]?.trim()
   lines.push('## '+u.dataset.id+' '+u.querySelector('.assignment h3 span').textContent,u.querySelector('.prompt').textContent,v||t('（待填写）','(Open)'))
  }
  const target=document.createElement('a')
  target.href=URL.createObjectURL(new Blob(['# '+lines.join('\n\n')+'\n'],{type:'text/markdown;charset=utf-8'}))
  target.download='Blake-FDE-'+(en?'workbook':'试点工作单')+'.md';target.click()
  setTimeout(()=>URL.revokeObjectURL(target.href),12000)
 }
 all('.export').forEach(b=>b.onclick=download)
 $('#print').onclick=()=>window.print()
 function menu(){toc.open=!small.matches}
 menu();small.addEventListener('change',menu)
 toc.querySelector('summary').onclick=e=>{if(!small.matches)e.preventDefault()}
 links.forEach(link=>link.addEventListener('click',()=>{if(small.matches)toc.open=false}))
 const targets=links.map(a=>$(a.hash))
 let active=-1
 function track(){
  let index=0
  targets.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.32)index=i})
  if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-5)index=links.length-1
  if(active===index)return
  active=index
  links.forEach((a,i)=>{if(i===index)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
 }
 function language(){$('.lang').hash=/^#(lesson-[1-8]|final)$/.test(location.hash)?location.hash:''}
 addEventListener('scroll',track,{passive:true});addEventListener('hashchange',language)
 refresh();track();language()
})()
