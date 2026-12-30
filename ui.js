const get=id=>document.getElementById(id),en=document.documentElement.lang==='en'
if(get('q')){
 const q=get('q'),group=get('group'),check=get('demoOnly'),rows=[...document.querySelectorAll('.row')]
 function filter(){
  const norm=v=>v.toLowerCase().replace(/[\s，。、？！,.!?]+/g,'')
  const terms=q.value.toLowerCase().trim().split(/[\s，。、？！,.!?]+/).filter(Boolean)
  const whole=norm(q.value)
  let seen=0
  for(const row of rows){
   const d=row.dataset
   row.hidden=!!((group.value&&group.value!==d.g)||(check.checked&&d.demo==='0')||(whole&&!norm(d.search).includes(whole)&&!terms.every(t=>d.search.toLowerCase().includes(t))))
   if(!row.hidden)seen++
  }
  get('count').textContent=seen
  get('empty').hidden=seen>0
  get('features').hidden=!!(terms.length||group.value||check.checked)
  document.querySelector('.bar h2').firstChild.textContent=seen===rows.length?(en?'Browse projects ':'全部项目 '):(en?'Results ':'筛选结果 ')
 }
 for(const elem of [q,group,check])elem.addEventListener('input',filter)
 addEventListener('pageshow',filter)
 function choose(t){group.value='';check.checked=false;q.value=t;filter();q.focus()}
 document.querySelectorAll('.quick button').forEach(b=>b.onclick=()=>choose(b.textContent))
 get('reset').onclick=()=>choose('')
}
if(get('slider')){
 const update=()=>{const n=Number(get('slider').value);get('n').textContent=n;get('out').textContent=n>=5?(en?'2 selected, 0 excluded':'2 条入选，0 条排除'):(en?'1 selected, 1 excluded':'1 条入选，1 条排除')}
 get('slider').oninput=update;update()
}
if(get('tools')){
 const update=()=>document.querySelectorAll('[data-cat]').forEach(p=>p.hidden=p.dataset.cat!==get('tools').value)
 get('tools').onchange=update; update()
}
