// Saved notes live in this browser. Chinese and English share the same slugs.
;(()=>{
 const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
 const en=document.documentElement.lang==='en',t=(zh,english)=>en?english:zh
 const make=(tag,cls,text='')=>{
  const el=document.createElement(tag)
  el.className=cls;el.textContent=text
  return el
 }
 const icon=d=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+d+'</svg>'
 const bookmark=icon('<path d="M5 4q0-1 1-1h12q1 0 1 1v17l-7-5-7 5Z"/>')
 const key='blake.notes.saved.v1'
 const read=()=>{
  try{
   const data=JSON.parse(localStorage.getItem(key))
   return new Set(Array.isArray(data)?data.filter(x=>typeof x==='string'&&/^note-[a-z0-9-]+\.html$/.test(x)):[])
  }catch{return new Set()}
 }
 function watch(refresh){
  addEventListener('pageshow',refresh)
  addEventListener('storage',e=>{if(e.key===null||e.key===key)refresh()})
  refresh()
 }

 const post=$('.post')
 const top=make('button','back-top')
 top.type='button'
 top.setAttribute('aria-label',t('回到顶部','Back to top'))
 top.innerHTML=icon('<path d="M5 11l7-7 7 7M12 4v16"/>')
 top.hidden=true
 top.onclick=()=>{document.body.scrollIntoView();$('.by').focus({preventScroll:true})}
 document.body.append(top)
 const progress=make('div','reading-line')
 const parts=[]
 const end=$('.post aside')
 if(post){
  progress.setAttribute('aria-hidden','true')
  document.body.append(progress)
  const file=location.pathname.split('/').pop(),save=make('button','save-note')
  const state=make('span','save-result'),tools=make('div','note-tools'),marked=make('a','saved-link')
  state.setAttribute('role','status')
  save.type='button'
  save.innerHTML=bookmark+'<span></span>'
  save.title=t('仅保存在当前浏览器','Saved in this browser only')
  marked.href='library.html?type=saved'
  marked.textContent=t('查看收藏','View saved')
  const signature=$('.signature')
  signature.before(tools)
  tools.append(signature,save,marked,state)
  function refresh(){
   const saved=read().has(file)
   save.setAttribute('aria-pressed',String(saved))
   save.lastChild.textContent=saved?t('已收藏','Saved'):t('收藏','Save')
   marked.hidden=!saved
  }
  save.onclick=()=>{
   const notes=read()
   if(notes.has(file))notes.delete(file)
   else notes.add(file)
   try{
    localStorage.setItem(key,JSON.stringify([...notes]))
    state.textContent=''
    refresh()
   }catch{state.textContent=t('当前浏览器无法保存，请使用浏览器书签。','Storage unavailable. Use your browser’s bookmark instead.')}
  }
  watch(refresh)

  const outline=make('div','outline')
  outline.setAttribute('role','navigation')
  outline.setAttribute('aria-label',t('本文目录','In this article'))
  const ids=['takeaway','why','practice','next']
  all('.post h2').forEach((h,i)=>{
   h.id=h.id||ids[i]||'section-'+i
   const a=make('a','',h.textContent)
   a.href='#'+h.id
   outline.append(a)
   parts.push([h,a])
  })
  tools.after(outline)
  const lang=$('.mast .lang'),base=lang.getAttribute('href')
  function section(){lang.setAttribute('href',base+(parts.some(([h])=>'#'+h.id===location.hash)?location.hash:''))}
  addEventListener('hashchange',section);section()
  if(parts.some(([h])=>'#'+h.id===location.hash))document.getElementById(location.hash.slice(1)).scrollIntoView({behavior:'instant'})
 }
 let pending=false,active=-2
 function updateScroll(){
  pending=false
  top.hidden=scrollY<innerHeight*.72
  if(!post)return
  const bottom=end||post
  const height=bottom.getBoundingClientRect()[end?'top':'bottom']+scrollY-innerHeight
  progress.style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/Math.max(1,height)))+')'
  let current=-1
  parts.forEach(([h],i)=>{if(h.getBoundingClientRect().top<Math.max(innerHeight*.32,135))current=i})
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)current=parts.length-1
  if(current!==active){
   active=current
   parts.forEach(([,a],i)=>i===current?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
  }
 }
 function queue(){if(!pending){pending=true;requestAnimationFrame(updateScroll)}}
 addEventListener('scroll',queue,{passive:true})
 addEventListener('resize',queue)
 addEventListener('load',queue);updateScroll()
 if(post)return

 const search=$('.finder input')
 if(!search)return
 const types=$('.types')
 if(types){
  const saved=make('button','saved-tab')
  saved.dataset.kind='saved'
  saved.type='button'
  saved.innerHTML=bookmark+'<span>'+t('收藏','Saved')+'</span>'
  types.append(saved)
 }
 const buttons=all('[data-kind]')
 const norm=s=>s.normalize('NFKC').toLowerCase().trim()
 const entries=all('.entry').map(el=>[el,norm(el.textContent+' '+el.dataset.key)])
 const language=$('.mast .lang'),alt=language.getAttribute('href')
 const empty=$('#nothing h3'),initial=empty.textContent
 const help=make('p','save-tip',t('打开一篇经验，点标题下的「收藏」。书签只保存在这台设备的当前浏览器。','Open an essay and select Save under the title. Bookmarks stay in this browser.'))
 empty.after(help)
 const shuffle=make('button','shuffle-note')
 shuffle.type='button'
 shuffle.innerHTML=icon('<rect x="3" y="3" width="18" height="18" rx="4"/><path stroke-width="3.2" d="M8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01"/>')+t('随机翻一篇','Surprise me')
 shuffle.onclick=()=>{
  const available=entries.filter(([a])=>!a.hidden&&a.dataset.type==='notes')
  if(available.length)available[Math.floor(Math.random()*available.length)][0].click()
 }
 $('.journal>div').append(shuffle)
 let kind='all',notes=read()
 function update(sync=false){
  const words=norm(search.value).split(/\s+/)
  let n=0,available=0
  for(const [el,text] of entries){
   const saved=notes.has(el.getAttribute('href'))
   el.classList.toggle('marked',saved)
   el.hidden=!(kind==='all'||kind===el.dataset.type||(kind==='saved'&&saved))||!words.every(w=>text.includes(w))
   if(!el.hidden){n++;if(el.dataset.type==='notes')available++}
  }
  shuffle.disabled=!available
  if(available)shuffle.removeAttribute('title')
  else shuffle.title=t('当前筛选中没有经验文章','No essays in the current selection')
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(kind===b.dataset.kind)))
  $('#results').textContent=n+(en?(n===1?' entry':' entries'):' 条资料')
  $('#nothing').hidden=!!n
  help.hidden=kind!=='saved'||notes.size>0
  empty.textContent=help.hidden?initial:t('还没有收藏的经验','No saved essays yet')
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
 function restore(){
  const params=new URLSearchParams(location.search)
  kind=buttons.some(b=>b.dataset.kind===params.get('type'))?params.get('type'):'all'
  search.value=params.get('q')||''
 }
 restore()
 addEventListener('popstate',()=>{restore();update()})
 for(const b of buttons)b.onclick=()=>{kind=b.dataset.kind;update(true)}
 search.oninput=()=>update(true)
 $('#nothing button').onclick=()=>{kind='all';search.value='';update(true);search.focus()}
 $('.filters').hidden=false
 watch(()=>{notes=read();update()})
})()
