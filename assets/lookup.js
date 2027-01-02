// Local, bilingual search. The static catalog is only requested when the dialog opens.
;(()=>{
 const en=document.documentElement.lang==='en',t=(zh,eng)=>en?eng:zh
 const launch=document.querySelector('.search-toggle')
 if(!launch)return
 const home=!!document.getElementById('nav')
 const asset=new URL('search-data.js?v=voice1',document.currentScript.src).href
 const href=path=>home&&path.startsWith('index.html#')?path.slice(path.indexOf('#')):path
 function revealCase(){
  const item=document.getElementById(location.hash.slice(1))
  if(!item?.matches('details[name=ai-case]'))return
  item.open=true
  requestAnimationFrame(()=>item.scrollIntoView({block:'start',behavior:'instant'}))
 }
 if(home){
  addEventListener('hashchange',revealCase)
  if(location.hash.startsWith('#case-'))revealCase()
 }
 if(!window.HTMLDialogElement?.prototype.showModal)return
 launch.hidden=false
 const label=launch.getAttribute('aria-label')
 const dialog=document.createElement('dialog')
 dialog.id='lookup'
 dialog.setAttribute('aria-label',label)
 const lens=launch.querySelector('svg').outerHTML
 const kinds={all:t('全部','All'),project:t('项目','Projects'),note:t('经验','Notes'),visit:t('服务与导航','Explore')}
 const topics=en?['WeChat','Web3','FDE','AI coaching']:['公众号','Web3','FDE','AI 私教']
 dialog.innerHTML=`
 <section class="lookup-line">${lens}
 <input id="lookup-q" type="search" autocomplete="off" spellcheck="false" enterkeyhint="search" maxlength="120" autofocus aria-label="${label}" placeholder="${t('搜项目、经验或服务','Search this site')}">
 <button type="button" data-exit aria-label="${t('关闭搜索','Close search')}"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m4 4 12 12M16 4 4 16"/></svg></button></section>
 <section class="lookup-switch" aria-label="${t('内容分类','Categories')}">
 ${Object.entries(kinds).map(([key,name])=>'<button type="button" data-filter="'+key+'">'+name+'</button>').join('')}</section>
 <section class="lookup-body"><p role="status"></p><section class="lookup-rows"></section></section>
 <section class="lookup-end"><span>${t('试试','Try')}</span>${topics.map(term=>'<button type="button" data-term="'+term+'">'+term+'</button>').join('')}</section>`
 document.body.append(dialog)
 const q=dialog.querySelector('input'),list=dialog.querySelector('.lookup-rows'),msg=dialog.querySelector('[role=status]')
 const buttons=[...dialog.querySelectorAll('[data-filter]')]
 const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[^a-z0-9\p{L}+#]+/gu,' ').trim()
 const compact=s=>norm(s).replaceAll(' ','')
 const icons={
  visit:'<path d="m3 11 9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',
  project:'<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8m-4-3v3M3 9h18M7 6.5h.25"/>',
  note:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14"/>'
 }
 const defaults=['index.html#coaching','ai-daily-digest.html','note-first-question.html','oracle-capital.html','index.html#contact']
 let data=[],kind='all',state='idle'
 function create(tag,text){
  const node=document.createElement(tag)
  if(text)node.textContent=text
  return node
 }
 function row(match){
  const {kind,link,title,sub,topic}=match
  const a=create('a'),sign=create('i'),block=create('span'),exit=create('span','↗')
  a.href=href(link);a.dataset.group=kind
  sign.innerHTML='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+icons[kind]+'</svg>'
  block.append(create('b',title))
  const line=kind==='visit'?topic:kinds[kind]+' · '+topic
  block.append(create('small',line+(sub?'　'+sub:'')))
  exit.setAttribute('aria-hidden','true')
  a.append(sign,block,exit)
  return a
 }
 function score(item,terms){
  let points=0
  for(const term of terms){
   if(!item.text.includes(term))return 0
   points+=item.head===term?130:item.head.startsWith(term)?85:item.head.includes(term)?60:item.topicKey.includes(term)?34:item.lead.includes(term)?22:7
  }
  return points
 }
 function render(){
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===kind)))
  list.replaceChildren()
  list.parentElement.scrollTop=0
  const query=norm(q.value)
  if(state!=='ready'){
   msg.textContent=state==='error'?t('目录加载失败，可以重试或直接浏览。','Search is unavailable. Retry or browse below.'):t('正在打开目录…','Loading…')
   if(state==='error'){
    const retry=create('button',t('重新加载','Try again'));retry.onclick=load;list.append(retry)
    list.append(row({kind:'project',title:t('项目目录','Projects'),topic:'Blake',link:'projects.html'}),
     row({kind:'note',title:t('经验随笔','Field notes'),topic:'Blake',link:'library.html'}))
   }
   return
  }
  const picks=!query&&kind==='all'
  const words=query.split(' ').filter(Boolean)
  const pool=data.filter(d=>kind==='all'||d.kind===kind)
  let matches
  if(picks)matches=defaults.map(url=>data.find(d=>d.link===url)).filter(Boolean)
  else if(!query)matches=pool
  else{
   const rank=terms=>pool.map(d=>[d,score(d,terms)]).filter(([,n])=>n>0).sort((a,b)=>b[1]-a[1]).map(([d])=>d)
   matches=rank(words)
   if(!matches.length&&/[\u3400-\u9fff]/.test(query)){
    const terms=query.replace(/如何|自动|怎么|帮我|想要|我想|可以|生成|一个|整理成|用来|做成|[的把并和与]/g,' ').match(/[a-z0-9+#]+|[\u3400-\u9fff]{2,}/g)
    if(terms?.length)matches=rank(terms)
   }
  }
  msg.textContent=picks?t('从这里开始','Start here'):t(matches.length+' 条结果',matches.length+(matches.length===1?' result':' results'))
  if(!matches.length){
   const notice=create('section'),clear=create('button',t('清除搜索和筛选','Clear search and filters'))
   notice.className='lookup-empty'
   notice.append(create('strong',t('没有找到匹配的内容','No matches found')),create('p',t('换个短一点的词，或试试下方的关键词。','Try a shorter term or one of the suggestions below.')),clear)
   clear.type='button';clear.onclick=()=>choose('')
   list.append(notice)
  }else list.append(...matches.map(row))
 }
 function load(){
  if(state==='ready'||state==='loading'){render();return}
  state='loading';render()
  const script=create('script')
  script.onload=()=>{
   try{
    data=window.blakeCatalog.map(([link,kind,zh,eng,key])=>{
     const [topic,title,sub]=en?eng:zh
     return {link,kind,topic,title,sub,head:compact(title),topicKey:compact(topic),lead:compact(sub),text:[...zh,...eng,key,link.split('.')[0]].map(compact).join(' ')}
    })
    state='ready'
   }catch{state='error'}
   render()
  }
  script.onerror=()=>{state='error';render();script.remove()}
  script.src=asset;document.head.append(script)
 }
 function choose(value){
  q.value=value;kind='all';render();q.focus({preventScroll:true})
 }
 function fitKeyboard(){
  if(!dialog.open||!window.visualViewport)return
  dialog.style.setProperty('--available-height',window.visualViewport.height+'px')
 }
 window.visualViewport?.addEventListener('resize',fitKeyboard)
 function open(){
  if(document.querySelector('dialog[open]'))return
  q.value='';kind='all'
  dialog.showModal();fitKeyboard();q.focus({preventScroll:true});load()
 }
 launch.addEventListener('click',open)
 document.addEventListener('keydown',e=>{
  if(e.isComposing||e.defaultPrevented||e.altKey)return
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
   e.preventDefault();if(dialog.open)dialog.close();else open()
  }else if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.target.closest('input,textarea,select,[contenteditable]')){
   e.preventDefault();open()
  }
 })
 buttons.forEach(b=>b.onclick=()=>{kind=b.dataset.filter;render()})
 dialog.querySelectorAll('[data-term]').forEach(b=>b.onclick=()=>choose(b.dataset.term))
 q.addEventListener('input',render)
 dialog.addEventListener('click',e=>{
  if(e.target.closest('[data-exit]'))dialog.close()
  if(e.target===dialog){
   const r=dialog.getBoundingClientRect()
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
  }
  const a=e.target.closest('a')
  if(a&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){
   dialog.close()
   if(a.getAttribute('href').startsWith('#')&&location.hash===a.hash)revealCase()
  }
 })
 dialog.addEventListener('keydown',e=>{
  if(e.isComposing)return
  if(e.key==='Escape'){e.preventDefault();dialog.close();return}
  if(e.key==='Enter'&&e.target===q){e.preventDefault();list.querySelector('a')?.click();return}
  if(!['ArrowUp','ArrowDown'].includes(e.key))return
  const results=[...list.querySelectorAll('a')]
  if(!results.length)return
  e.preventDefault()
  const i=results.indexOf(document.activeElement)
  const next=e.key==='ArrowDown'?results[i+1]||q:i===0?q:results[i<0?results.length-1:i-1]
  next.focus({preventScroll:true});if(next!==q)next.scrollIntoView({block:'nearest',behavior:'instant'})
 })
})()
