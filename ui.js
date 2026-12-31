const get=id=>document.getElementById(id),en=document.documentElement.lang==='en'
if(get('q')){
 const q=get('q'),group=get('group'),check=get('demoOnly'),rows=[...document.querySelectorAll('.row')]
 const toggle=get('clear-projects'),lang=document.querySelector('header a[hreflang]'),alt=lang.getAttribute('href')
 const norm=v=>v.normalize('NFKC').toLowerCase().replace(/[\s，。、？！,.!?]+/g,'')
 // A smaller rendering of the companion in the studio.
 const surprise=document.createElement('button')
 surprise.className='robot-pick'
 surprise.type='button'
 surprise.innerHTML=`<svg viewBox="0 0 66 67" width="56" height="56" fill="none" stroke="#202f4e" stroke-linejoin="round" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
 <path d="M9 22l-4-1m6-5-4-5m48 9 5-3m-5 8 6 1"/>
 <g class="robot-head"><path d="M33 18V9"/><circle cx="33" cy="7" r="4.2" fill="#ff8611"/>
 <rect x="5" y="26" width="56" height="15" rx="6" fill="#ff8611"/>
 <path d="M20 43q-8 6-4 10 4 2 9-5m21-5q8 6 4 10-4 2-9-5" fill="#fffbf4"/>
 <rect x="23" y="40" width="20" height="16" rx="8" fill="#fff7e8"/><circle cx="33" cy="51" r="2.7" fill="#ff8611" stroke="none"/>
 <rect x="10" y="15" width="46" height="32" rx="12" fill="#fffbf4"/>
 <rect x="14" y="20" width="38" height="23" rx="9" fill="#203553"/>
 <g stroke="#64ffe2"><path class="robot-eyes" d="M24 29v5m18-5v5" stroke-width="4"/><path class="robot-smile" d="M30 35q3 3 6 0"/></g></g>
 <ellipse cx="33" cy="61" rx="8" ry="1.8" fill="#75d8cd" stroke="none"/></svg>`+(en?'Pick a project for me':'帮我挑个项目')
 surprise.onclick=()=>{
  const list=rows.filter(row=>!row.hidden)
  if(list.length)list[Math.floor(Math.random()*list.length)].click()
 }
 document.querySelector('.intro>div').append(surprise)
 const index=rows.map(row=>[row,norm([row.dataset.search,row.textContent].join(' '))])
 function filter(sync=true){
  const terms=q.value.trim().toLowerCase().split(/[\s，。、？！,.!?]+/).filter(Boolean).map(norm)
  const active=!!(terms.length||group.value||check.checked)
  let seen=0
  for(const [row,text] of index){
   const d=row.dataset
   row.hidden=!!((group.value&&group.value!==d.g)||(check.checked&&d.demo==='0')||!terms.every(t=>text.includes(t)))
   if(!row.hidden)seen++
  }
  surprise.disabled=!seen
  if(seen)surprise.removeAttribute('title')
  else surprise.title=en?'No projects in this selection':'当前筛选没有匹配的项目'
  for(const b of document.querySelectorAll('.quick button'))b.classList.toggle('selected',norm(b.textContent)===norm(q.value))
  get('count').textContent=seen
  get('empty').hidden=seen>0
  toggle.hidden=!active||seen===0
  get('features').hidden=active
  document.querySelector('.bar h2').firstChild.textContent=active?(en?'Results ':'筛选结果 '):(en?'Browse projects ':'全部项目 ')
  const params=new URLSearchParams()
  if(terms.length)params.set('q',q.value.trim())
  if(group.value)params.set('group',group.value)
  if(check.checked)params.set('demo','1')
  const search=params.size?'?'+params.toString():''
  lang.setAttribute('href',alt+search)
  if(sync&&location.protocol!=='file:'){
   const url=new URL(location.href)
   for(const key of ['q','demo','group']){
    if(params.has(key))url.searchParams.set(key,params.get(key))
    else url.searchParams.delete(key)
   }
   url.hash=''
   try{history.replaceState(history.state,'',url)}catch{}
  }
 }
 function restore(){
  const p=new URLSearchParams(location.search)
  q.value=p.get('q')||''
  group.value=p.get('group')||''
  if(group.selectedIndex<0)group.value=''
  check.checked=p.get('demo')==='1'
  filter(false)
 }
 for(const elem of [q,group,check])elem.addEventListener('input',()=>filter())
 addEventListener('pageshow',e=>{if(e.persisted)filter(false)})
 addEventListener('popstate',restore)
 restore()
 function choose(t){group.value='';check.checked=false;q.value=t;filter();q.focus()}
 document.querySelectorAll('.quick button').forEach(b=>b.onclick=()=>choose(b.textContent))
 get('reset').onclick=toggle.onclick=()=>choose('')
}
if(get('slider')){
 const update=()=>{const n=Number(get('slider').value);get('n').textContent=n;get('out').textContent=n>=5?(en?'2 selected, 0 excluded':'2 条入选，0 条排除'):(en?'1 selected, 1 excluded':'1 条入选，1 条排除')}
 get('slider').oninput=update;update()
}
if(get('tools')){
 const update=()=>document.querySelectorAll('[data-cat]').forEach(p=>p.hidden=p.dataset.cat!==get('tools').value)
 get('tools').onchange=update; update()
}

;(()=>{
 const detail=document.querySelector('main.detail')
 const create=(tag,cls,txt='')=>{
  const el=document.createElement(tag)
  el.className=cls
  el.textContent=txt
  return el
 }
 // Keep commands intact for selection, including browsers without clipboard permission.
 for(const code of document.querySelectorAll('.detail pre>code')){
  const pre=code.parentElement
  const block=create('div','commands'),copy=create('button','copy-command')
  copy.type='button'
  const label=en?'Copy':'复制'
  copy.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 5q0-2-2-2H5Q3 3 3 5v10q0 2 2 2"/></svg><span aria-live="polite">'+label+'</span>'
  const status=copy.lastChild
  let timer
  copy.onclick=async()=>{
   clearTimeout(timer)
   try{
    await navigator.clipboard.writeText(code.textContent)
    status.textContent=en?'Copied':'已复制'
   }catch{
    const range=document.createRange()
    range.selectNodeContents(code)
    const selection=getSelection()
    selection.removeAllRanges();selection.addRange(range)
    status.textContent=en?'Select and copy':'请手动复制'
   }
   timer=setTimeout(()=>{status.textContent=label},3200)
  }
  pre.before(block)
  block.append(copy,pre)
 }
 if(!document.querySelector('header .brand'))return
 const top=create('button','back-top')
 top.type='button'
 top.setAttribute('aria-label',en?'Back to top':'回到顶部')
 top.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M5 11l7-7 7 7M12 4v16"/></svg>'
 top.hidden=true
 top.onclick=()=>{
  document.querySelector('header .brand').focus({preventScroll:true})
  scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
 }
 document.body.append(top)
 const bar=create('div','reading-line')
 bar.setAttribute('aria-hidden','true')
 if(detail)document.body.append(bar)
 let pending=false
 function tick(){
  pending=false
  top.hidden=scrollY<.72*innerHeight
  if(detail)bar.style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))+')'
 }
 function queue(){if(!pending){pending=true;requestAnimationFrame(tick)}}
 addEventListener('scroll',queue,{passive:true})
 addEventListener('resize',queue)
 addEventListener('load',queue)
 tick()
})()
