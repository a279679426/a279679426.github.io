const get=id=>document.getElementById(id),en=document.documentElement.lang==='en'
if(get('q')){
 const q=get('q'),group=get('group'),check=get('demoOnly'),rows=[...document.querySelectorAll('.row')]
 const toggle=get('clear-projects'),lang=document.querySelector('header a[hreflang]'),alt=lang.getAttribute('href')
 const norm=v=>v.normalize('NFKC').toLowerCase().replace(/[\s，。、？！,.!?]+/g,'')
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
