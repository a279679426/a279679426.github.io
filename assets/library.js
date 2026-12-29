(()=>{
 const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
 const buttons=all('[data-kind]'),search=$('.finder input'),en=document.documentElement.lang==='en'
 const norm=s=>s.normalize('NFKC').toLowerCase().trim()
 const entries=all('.entry').map(el=>[el,norm(el.textContent+' '+el.dataset.key)])
 const params=new URLSearchParams(location.search)
 let kind=buttons.some(b=>b.dataset.kind===params.get('type'))?params.get('type'):'all'
 search.value=params.get('q')||''
 function update(sync){
  const words=norm(search.value).split(/\s+/)
  let n=0
  for(const [el,text] of entries){
   el.hidden=!(kind==='all'||kind===el.dataset.type)||!words.every(w=>text.includes(w))
   if(!el.hidden)n++
  }
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(kind===b.dataset.kind)))
  $('#results').textContent=n+(en?(n===1?' entry':' entries'):' 条资料')
  $('#nothing').hidden=!!n
  if(sync){
   const url=new URL(location.href)
   if(kind==='all')url.searchParams.delete('type')
   else url.searchParams.set('type',kind)
   if(search.value.trim())url.searchParams.set('q',search.value.trim())
   else url.searchParams.delete('q')
   url.hash=''
   try{history.replaceState(null,'',url)}catch{}
  }
 }
 for(const b of buttons)b.onclick=()=>{kind=b.dataset.kind;update(true)}
 search.oninput=()=>update(true)
 $('#nothing button').onclick=()=>{kind='all';search.value='';update(true);search.focus()}
 $('.filters').hidden=false;update(false)
})()
