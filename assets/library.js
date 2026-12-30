(()=>{
 const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
 const buttons=all('[data-kind]'),search=$('.finder input'),en=document.documentElement.lang==='en'
 const norm=s=>s.normalize('NFKC').toLowerCase().trim()
 const entries=all('.entry').map(el=>[el,norm(el.textContent+' '+el.dataset.key)])
 const params=new URLSearchParams(location.search)
 let kind=buttons.some(b=>b.dataset.kind===params.get('type'))?params.get('type'):'all'
 search.value=params.get('q')||''
 const language=$('.mast .lang'),alt=language.getAttribute('href')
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
  {
   const url=new URL(location.href)
   if(kind==='all')url.searchParams.delete('type')
   else url.searchParams.set('type',kind)
   if(search.value.trim())url.searchParams.set('q',search.value.trim())
   else url.searchParams.delete('q')
   url.hash=''
   const saved=new URLSearchParams()
   for(const name of ['q','type'])if(url.searchParams.has(name))saved.set(name,url.searchParams.get(name))
   language.setAttribute('href',alt+(saved.size?'?'+saved.toString():''))
   if(sync&&location.protocol!=='file:')try{history.replaceState(history.state,'',url)}catch{}
  }
 }
 for(const b of buttons)b.onclick=()=>{kind=b.dataset.kind;update(true)}
 search.oninput=()=>update(true)
 $('#nothing button').onclick=()=>{kind='all';search.value='';update(true);search.focus()}
 $('.filters').hidden=false;update(false)
})()
