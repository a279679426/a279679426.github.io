;(()=>{
 const {t,run,event}=studioAI
 const $=s=>document.querySelector(s), mode=document.body.dataset.tool
 const catalogURL=new URL('search-data.js?v=voice1',document.currentScript.src)
 const menu=$('.toolmenu button')
 function expand(v){menu.setAttribute('aria-expanded',v)}
 menu.onclick=()=>expand(menu.getAttribute('aria-expanded')!=='true')
 document.addEventListener('click',e=>{if(!e.target.closest('.toolmenu'))expand(false)})
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){expand(false);menu.focus()}})
 const form=$('#trial'),input=$('#idea'),go=$('#go'),paper=$('#paper'),status=$('#status'),answer=$('#answer'),refs=$('#refs'),copy=$('#copy'),kind=$('#kind')
 const goLabel=go.firstChild.textContent,sampleLabel=kind.textContent,copyLabel=copy.textContent
 const tray=$('.tray'),hint=$('#hint'),sample=$('#sample'),sampleText=$('#sample span'),edit=$('#edit')
 const sampleLabelText=sampleText.textContent
 const storageKey='blake.trial.'+document.documentElement.lang+'.'+mode
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let wink
 function cheer(){
  tray.classList.add('wink')
  clearTimeout(wink)
  wink=setTimeout(()=>tray.classList.remove('wink'),850)
 }
 $('#bot').onclick=cheer
 let coat=0
 try{coat=Number(localStorage.getItem('blake.printer'))%3||0}catch{}
 function color(){
  tray.dataset.coat=coat
  tray.style.setProperty('--turn',(coat*100-47)+'deg')
  $('#dial').title=t('换个颜色','Change color')+' · '+t(['海蓝','松绿','紫罗兰'],['Ocean','Pine','Violet'])[coat]
 }
 color()
 $('#dial').onclick=()=>{
  coat=(coat+1)%3;color();cheer()
  try{localStorage.setItem('blake.printer',coat)}catch{}
 }
 const bot=$('#bot')
 let frame=0
 if(matchMedia('(hover:hover) and (pointer:fine)').matches){
  document.addEventListener('pointermove',e=>{
   if(reduced.matches||frame)return
   frame=requestAnimationFrame(()=>{
    frame=0
    const r=bot.getBoundingClientRect()
    if(r.bottom<0||r.top>innerHeight)return
    bot.style.setProperty('--eyes-x',Math.tanh((e.clientX-r.x-r.width/2)/210)*7+'px')
    bot.style.setProperty('--eyes-y',Math.tanh((e.clientY-r.y-r.height/2)/140)*3+'px')
   })
  },{passive:true})
 }
 const interview=mode==='interview', turns=[],people=t(['武康路 · 电商运营','徐汇滨江 · 咖啡店主','静安寺 · 招聘专员'],['Wukang Rd · Online retail','West Bund · Café owner','Jing’an · Recruiter'])
 const prompts=[input.placeholder,t('能带我走一遍当时的步骤吗？','Could you walk me through the steps?'),t('如果只能改一步，你最希望改哪里？','If you could change one step, which one?')]
 let person=Math.floor(Math.random()*3),busy=false,until=studioAI.blocked(),timer,clipboard='',request,backup=null,previous=null
 const local=$('#local')
 let loading
 function loadCatalog(){
  if(window.blakeCatalog)return Promise.resolve(window.blakeCatalog)
  if(!loading)loading=new Promise((resolve,reject)=>{
   const script=document.createElement('script')
   script.src=catalogURL
   script.onload=()=>resolve(window.blakeCatalog)
   script.onerror=()=>{loading=null;reject(Error('catalog'))}
   document.head.append(script)
  })
  return loading
 }
 async function localResults(query,message=''){
  const corpus=await loadCatalog()
  const kindKey=mode==='find'?'project':'note'
  const stop=new Set('the this that for how can are what with will there have into my me to and it do of in is from ai you your want 我想 需要 可以 哪些 自动 怎么 如何 推荐 项目 工具 一下 一个 想要 帮我 查找 什么 是什 经验'.split(' '))
  const tokens=new Set(query.toLowerCase().match(/[a-z0-9+#]{2,}|[\u3400-\u9fff]{2,}/gu)||[])
  for(const w of [...tokens])if(w.charCodeAt(0)>0x3400)for(let k=0;k<w.length-1;k++)tokens.add(w.slice(k,k+2))
  const words=[...tokens].filter(s=>!stop.has(s)).slice(0,60)
  const rank=corpus.filter(row=>row[1]===kindKey).map(([url,_,zh,en,key])=>{
   const head=(zh[1]+' '+en[1]).toLowerCase()
   const tags=(zh.join(' ')+' '+en.join(' ')+' '+key).toLowerCase()
   let score=words.reduce((n,w)=>n+(head.includes(w)?7:tags.includes(w)?2:0),0)
   if(/猫|喂食器|feed.*cat/i.test(query)&&url==='smart-cat-feeder.html')score+=30
   if(/公众号|早报|rss|wechat draft/i.test(query)&&url.endsWith('ai-daily-digest.html'))score+=30
   if(/成长知识库|提升自己|个人知识库|知识库搭建|obsidian|学习笔记|兴趣探索|personal knowledge/i.test(query)&&url==='ai-interest-exploration.html')score+=50
   if(/制作一条龙|口播生产线|字幕和封面|口播制作|production studio|make subtitles/i.test(query)&&url==='short-video-production-studio.html')score+=55
   if(/短视频工作台|获客工作台|短视频运营|客户交付|growth workbench/i.test(query)&&url==='ai-video-lead-workbench.html')score+=55
   return {url,info:t(zh,en),score}
  }).filter(x=>x.score>=2).sort((a,b)=>b.score-a.score)
  const hits=rank.filter(x=>x.score>=rank[0].score*.48).slice(0,3)
  kind.textContent=t('站内搜索结果','Local matches · No AI output')
  status.textContent=message+(hits.length?'':t('没搜到。少打几个字试试？','Nothing came up. Try a word or two.'))
  $('#example').hidden=true
  for(const {url,info} of hits){
   const a=document.createElement('a'),desc=document.createElement('span')
   a.href=url;a.textContent=info[1]+' ↗'
   desc.textContent=info[2];a.append(desc)
   refs.append(a)
  }
 }
 function writeDraft(){
  if(interview)return
  try{
   if(!input.value)sessionStorage.removeItem(storageKey)
   else sessionStorage.setItem(storageKey,input.value)
  }catch{}
 }
 if(!interview)try{
  const draft=sessionStorage.getItem(storageKey)
  if(draft&&draft.length<=600){input.value=draft;hint.textContent=t('上回没写完的，还在这儿。','Here’s the draft you left in this tab.')}
 }catch{}
 if(local&&location.hash==='#from-search')try{
  const key='blake.trial.fromSearch'
  const [target,value,time]=JSON.parse(sessionStorage.getItem(key)||'[]')
  sessionStorage.removeItem(key)
  if(mode===target&&typeof value==='string'&&Date.now()-time<60000){
   if(input.value&&input.value!==value)backup=input.value
   input.value=value.slice(0,600)
   hint.textContent=t('搜过的词放这儿了。你点发送，AI 才会收到。','Search copied here. Nothing sent to AI.')
  }
  history.replaceState(history.state,'',location.pathname+location.search)
 }catch{}
 const stop=$('#stop'),waiting=$('.waiting')
 function thinking(active){
  busy=active;tray.classList.toggle('busy',active)
  paper.setAttribute('aria-busy',String(active))
  waiting.hidden=!active||!request
  if(interview){
   if(active&&turns.length<2)go.before(stop)
   else waiting.append(stop)
  }
  if(active){tray.classList.remove('ready');paper.classList.remove('printed');edit.hidden=true}
  update()
 }
 function printed(){
  edit.hidden=false;tray.classList.add('ready');paper.classList.add('printed')
 }
 // The model may separate a section heading from its body with whitespace alone.
 const bareTitle=/^(最费时的一步|交给\s*AI|人工确认|试跑样例|验收办法|带给丁丁的需求|路人回答|隐藏需求|提问复盘|下一步追问和一个验证实验|三秒开场白|三个可拍镜头|具体需求|当前流程|试点流程|权限边界|异常回退|验收样例|目标|材料占位符|操作规则|输出格式|测试样例|技术依赖|最大风险|可复用项目|Guest reply|Hidden need|Interview review|Follow-up and test|Most time-consuming step|Human review|Test case|Acceptance criteria)(?:\s+|$)(.*)$/iu
 function fillAnswer(text){
  answer.replaceChildren()
  for(const line of text.split(/\n+/)){
   if(!line.trim())continue
   const p=document.createElement('p')
   const m=line.match(bareTitle)||line.match(/^(\*\*[^*]{1,38}\*\*|【[^】]{1,32}】|[一二三四五六七八九十、0-9A-Za-z .\u3400-\u9fff]{1,30}[：:](?!\/\/))\s*(.*)$/u)
   if(m){
    const label=document.createElement('strong')
    label.textContent=m[1].replaceAll('**','')+' '
    p.append(label,m[2])
   }else p.textContent=line
   answer.append(p)
  }
 }
 function display(data,question){
  kind.textContent=interview?t('第三问与复盘','Final answer & review'):t('生成结果','Your result')
  refs.replaceChildren();status.textContent='';$('#example').hidden=true
  fillAnswer(data.answer);answer.hidden=false
  clipboard=interview?turns.map(([q,a])=>q+'\n'+a).join('\n\n'):data.answer
  data.refs.forEach(([href,title],i)=>{
   const a=document.createElement('a')
   a.href=href;a.textContent='['+(i+1)+'] '+title+' ↗'
   refs.append(a);clipboard+='\n['+(i+1)+'] '+title+' '+a.href
  })
  copy.textContent=copyLabel;$('#actions').hidden=false
  if(!interview)previous={data,question}
  printed()
 }
 function failure(message){
  kind.textContent=t('输入已保留','Input kept')
  status.textContent=message
  $('#example').hidden=true
  edit.hidden=false
 }
 if(local)local.onclick=async()=>{
  if(!input.value.trim()){input.focus();input.setCustomValidity(t('写下关键词，或试试示例。','Enter a keyword or try the example.'));input.reportValidity();return}
  hint.textContent='';thinking(true)
  status.textContent=t('正在查本站目录…','Searching this site…')
  $('#example').hidden=true
  $('#actions').hidden=answer.hidden=$('#manual').hidden=true
  refs.replaceChildren();reveal(paper)
  try{await localResults(input.value.trim());printed()}
  catch{failure(t('未能读取目录，请稍后重试。','Can’t load the directory. Try again later.'))}
  finally{thinking(false)}
 }
 function update(){
  const done=turns.length===3
  const wait=Math.ceil((until-Date.now())/1000)
  sampleText.textContent=backup!==null?t('还原输入','Undo fill'):sampleLabelText
  $('#chars').textContent=input.value.length+' / 600'
  for(const el of form.elements)if(el!==stop)el.disabled=busy
  go.disabled=busy||wait>0||done
  input.disabled=$('#sample').disabled=done||busy
  input.hidden=$('#sample').hidden=$('#chars').hidden=go.hidden=done
  if(stop.parentNode===form)go.hidden=true
  if(wait>0&&!hint.textContent)hint.textContent=t('AI 正在冷却。','AI cooldown.')+(local?t(' 仍可点「仅站内检索」。',' Local search is available.'):'')
  if(!busy&&wait<=0&&hint.textContent.startsWith(t('AI 正在冷却','AI cooldown')))hint.textContent=''
  $('#clear').textContent=done?t('再采访一次','Start over'):t('清空','Clear')
  input.placeholder=prompts[turns.length]||t('采访结束，换一位路人再试。','Done! Try another guest.')
  go.firstChild.textContent=busy?t('正在生成…','Working…'):done?t('采访完成','Interview complete'):wait>0?(wait>90?t(Math.ceil(wait/60)+' 分钟后可重试','Retry in '+Math.ceil(wait/60)+' min'):t(wait+' 秒后可重试','Retry in '+wait+'s')):goLabel
  if(interview){
   $('#person').hidden=false
   document.querySelectorAll('.film-steps i').forEach((i,n)=>i.className=n<turns.length?'done':n===turns.length?'active':'')
   $('#person b').textContent=people[person]+' · '+Math.min(3,turns.length+1)+'/3'
  }
  clearTimeout(timer)
  if(wait>0)timer=setTimeout(update,1000)
 }
 function reset(){
  input.setCustomValidity('');turns.length=0;input.value='';clipboard=''
  backup=null;previous=null;hint.textContent=''
  tray.classList.remove('ready');paper.classList.remove('printed');edit.hidden=true
  writeDraft()
  $('#turns').replaceChildren();status.textContent=answer.textContent=''
  $('#actions').hidden=answer.hidden=$('#manual').hidden=true
  $('#manual').value='';refs.replaceChildren();kind.textContent=sampleLabel
  $('#example').hidden=false
  update()
 }
 function reveal(el){
  el.focus({preventScroll:true})
  const rect=el.getBoundingClientRect()
  if(innerWidth<=760||rect.top<0||rect.top>innerHeight*.66)el.scrollIntoView({block:'start'})
 }
 sample.onclick=()=>{
  if(backup!==null){input.value=backup;backup=null}
  else{backup=input.value;input.value=input.placeholder}
  hint.textContent='';input.setCustomValidity('');if(backup===null)writeDraft();update()
  if(innerWidth>760)input.focus({preventScroll:true})
  cheer()
 }
 edit.onclick=()=>{
  const target=turns.length===3?$('#change'):input
  target.focus({preventScroll:true})
  target.scrollIntoView({block:'center'})
 }
 stop.onclick=()=>request?.abort()
 input.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&!e.isComposing&&(e.ctrlKey||e.metaKey)&&!go.disabled){
   e.preventDefault();form.requestSubmit()
  }
 })
 $('#change').onclick=()=>{person=(person+1)%people.length;reset()}
 $('#clear').onclick=()=>{reset();input.focus()}
 input.oninput=()=>{input.setCustomValidity('');hint.textContent='';backup=null;writeDraft();update()}
 form.onsubmit=async e=>{
  e.preventDefault()
  const question=input.value.trim()
  if(!question){input.focus();input.setCustomValidity(t('请先写一句话，或点「填入示例」。','Write a question or use the example.'));input.reportValidity();return}
  if(busy||go.disabled)return
  hint.textContent=''
  if(backup===null)writeDraft()
  if(previous?.question===question){
   display(previous.data,question)
   hint.textContent=t('已显示上次结果，修改问题后可重新生成。','Last result shown. Edit your input to generate again.')
   reveal(paper);return
  }
  request=new AbortController()
  thinking(true)
  $('#actions').hidden=answer.hidden=$('#example').hidden=$('#manual').hidden=true
  refs.replaceChildren();copy.textContent=copyLabel
  kind.textContent=interview?people[person]:'Agnes 3.0 Flash'
  status.textContent=interview?t('路人正在想…','Thinking…'):t('正在为你整理…','Putting it together…')
  if(!interview||turns.length===2)reveal(paper)
  else hint.textContent=status.textContent
  try{
   const data=await run(mode,question,interview?{person,history:turns.map(([q,a])=>[q,a.slice(0,900)])}:{},request.signal)
   status.textContent=''
   if(interview){
    turns.push([question,data.answer])
    backup=null;input.value='';hint.textContent=''
    if(turns.length<3){
     for(const [label,line] of [[t('我','Me'),question],[t('路人','Guest'),data.answer]]){
      const p=document.createElement('p'),b=document.createElement('b');b.textContent=label;p.append(b,line);$('#turns').append(p)
     }
     kind.textContent=t('采访进行中','Interview in progress')
     status.textContent=t('还可以再问 '+(3-turns.length)+' 次。第三问后会打印复盘。',(turns.length===1?'Two questions left.':'One question left.')+' Your review prints after the third.')
     return
    }
    const p=document.createElement('p');p.textContent=t('我','Me')+' · '+question;$('#turns').append(p)
    kind.textContent=t('第三问与复盘','Final answer & review')
   }
   display(data,question)
   if(interview)requestAnimationFrame(()=>reveal(paper))
  }catch(err){
   hint.textContent=''
   if(request.signal.aborted){
    const msg=t('已停止等待，输入已保留。已发出的请求仍可能计入额度。','Stopped waiting. Submitted requests can still count toward the limit.')
    failure(msg)
    if(interview&&turns.length<2)hint.textContent=msg
    return
   }
   failure(err.message)
   if(err.wait)until=Date.now()+err.wait*1000
   if(local){try{await localResults(question,err.message+' ')}catch{}}
   if(!refs.childElementCount){
    const link=document.createElement('a')
    const notes=['interview','library','fde'].includes(mode)
    link.href=notes?'library.html':'projects.html'
    link.textContent=notes?t('手动查经验 ↗','Browse notes ↗'):t('手动查项目 ↗','Browse projects ↗')
    refs.append(link)
   }
   if(interview&&turns.length<2)hint.textContent=err.message
  }finally{
   request=null;thinking(false)
   if(interview&&turns.length&&turns.length<3&&!input.value){
    const last=$('#turns p:last-child')
    last.scrollIntoView({block:'center'})
    if(innerWidth>760)input.focus({preventScroll:true})
   }
  }
 }
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(clipboard);copy.textContent=t('已复制','Copied');event(mode,'copy')}
  catch{const manual=$('#manual');manual.hidden=false;manual.value=clipboard;manual.select();copy.textContent=t('请手动复制','Copy manually')}
 }
 $('#save').onclick=()=>{
  const a=document.createElement('a')
  a.download='Blake-'+mode+'-'+new Date().toISOString().slice(0,10)+'.txt'
  a.href=URL.createObjectURL(new Blob(['\ufeff',clipboard],{type:'text/plain;charset=utf-8'}))
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 const dialog=$('#qr')
 $('#wx').onclick=()=>{dialog.showModal();event(mode,'wechat')}
 $('#qr button').onclick=()=>dialog.close()
 window.addEventListener('pageshow',()=>{until=Math.max(until,studioAI.blocked());update()})
 form.addEventListener('click',()=>input.setCustomValidity(''),true)
 update()
})()
