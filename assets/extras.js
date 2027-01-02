;(()=>{
 const {run,t}=studioAI
 const $=s=>document.querySelector(s)
 const video=$('.try-tool[href="lab-creator.html"]')
 const table=$('#workbench .wb-table')
 if(table&&video)table.append(video)
 const props={
  film:['interview',t('话筒给你，来采访我','Interview a passerby'),'lab-interview.html'],
  strum:['guitar',t('写一句原创歌词','Write a lyric'),t('今天有啥事让你想哼两句？','Tell me a small story…')],
  'sky-trip':['plane',t('寄给半年后的自己','A letter to future you'),t('半年后的你，想记住今天的什么？','What do you want to remember in six months?')],
  'flower-pot':['plant',t('听听盆栽怎么说','Advice from a plant'),t('今天有什么烦恼？','What’s on your mind?')],
  'bot-play':['robot',t('接招，机器人！','Robot challenge'),t('想挑战哪个话题？','Pick a topic…')],
  espresso:['coffee',t('让我猜你今天想看啥','Find a note for my mood'),t('今天心情怎么样？','How do you feel today?')]
 }
 const toyIcons={
  guitar:'m23 14 9-9 3 3-9 9m-2-3c-6-4-7 1-9 3-10-2-12 9-6 14s15 2 13-5c6-3 7-6 4-10ZM12 25l4 4m-1-8 3 3',
  plant:'M9 22h22l-4 13H13ZM20 22C17 11 25 5 34 5c0 9-4 14-14 17Zm-1 0C12 22 6 18 6 9q13 0 13 13Z',
  robot:'M20 6v6M8 12h24q4 0 4 4v13q0 4-4 4H8q-4 0-4-4V16q0-4 4-4ZM13 19v4m14-4v4m-10 3q3 4 6 0',
  plane:'M4 16 36 5 25 35 18 22 4 16Zm14 6L36 5M18 22l-1 9 5-4',
  coffee:'M5 15h24v8a12 12 0 0 1-24 0ZM29 16h2a5 5 0 0 1 0 10h-2M12 10q-3-3 0-6m9 6q-3-3 0-6'
 }
 const invite=document.createElement('aside')
 invite.className='invitation';invite.hidden=true
 invite.innerHTML='<button type="button"></button><button type="button" aria-label="'+t('收起','Dismiss')+'">×</button>'
 $('.hero').append(invite)
 let timeout
 const hide=()=>{invite.hidden=true;clearTimeout(timeout)}
 invite.lastChild.onclick=hide
 invite.onfocusin=()=>clearTimeout(timeout)
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()})
 const dialog=document.createElement('dialog')
 dialog.id='aside-ai'
 dialog.setAttribute('aria-labelledby','toy-title')
 dialog.innerHTML='<button class="shut" aria-label="'+t('关闭','Close')+'">×</button><h2 id="toy-title"></h2><form><textarea required autofocus rows="3" maxlength="300"></textarea><button type="submit"></button></form><p></p><div role="status"></div>'
 document.body.append(dialog)
 const heading=dialog.querySelector('h2')
 const badge=document.createElement('div')
 badge.className='toy-head'
 heading.before(badge)
 badge.append(heading)
 const input=dialog.querySelector('textarea'),form=dialog.querySelector('form'),send=form.querySelector('button'),result=dialog.querySelector('[role=status]')
 dialog.querySelector('.shut').onclick=()=>dialog.close()
 let round=0
 dialog.onclose=()=>{round++;input.value='';result.replaceChildren()}
 function open([mode,name,prompt]){
  hide();$('.coffee-note').hidden=true
  if(mode==='interview'){location.href=prompt;return}
  const id=++round
  const history=[]
  heading.textContent=name
  badge.querySelector('svg')?.remove()
  heading.insertAdjacentHTML('beforebegin','<svg aria-hidden="true" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"><path d="'+toyIcons[mode]+'"/></svg>')
  input.placeholder=prompt;input.setAttribute('aria-label',prompt)
  dialog.querySelector('p').textContent=t('点了才发给 Agnes，隐私记得删掉。','I’ll send this to Agnes when you click. Leave private details out.')
  send.textContent=t('交给 Agnes ↗','Ask Agnes ↗')
  send.disabled=false
  input.disabled=false
  result.replaceChildren()
  dialog.showModal()
  form.onsubmit=async e=>{
   e.preventDefault()
   const q=input.value.trim()
   if(!q){result.textContent=t('先写一句话试试。','Write a few words first.');input.focus();return}
   if(send.disabled)return
   send.disabled=input.disabled=true
   result.textContent=t('正在想…','Thinking…')
   try{
    const data=await run(mode,q,{history})
    if(id!==round)return
    result.textContent=data.answer
    for(const [href,title] of data.refs){
     const a=document.createElement('a');a.href=href;a.textContent=title+' ↗';result.append(a)
    }
    if(mode==='robot'){
     history.push([q,data.answer.slice(0,900)]);if(history.length>2)history.shift()
     input.value='';input.placeholder=t('试着回答机器人…','Try an answer…')
    }
    const btn=document.createElement('button')
    btn.className='mini-answer'
    btn.textContent=t('复制回复','Copy reply')
    btn.onclick=async()=>{
     try{await navigator.clipboard.writeText(data.answer);btn.textContent=t('已复制','Copied')}
     catch{btn.textContent=t('请选中文字复制','Select text to copy')}
    }
    result.append(document.createElement('br'),btn)
   }catch(err){if(id===round)result.textContent=err.message+(err.wait?t(' 约 '+Math.ceil(err.wait/60)+' 分钟后再试。',' Try in '+Math.ceil(err.wait/60)+' min.'):'')}
   finally{if(id===round)send.disabled=input.disabled=false}
  }
 }
 for(const [cls,prop] of Object.entries(props)){
  const trigger=$('.'+cls)
  if(cls!=='bot-play')trigger.dataset.preview=prop[1]
  if(cls==='espresso'){
   const link=document.createElement('button')
   link.className='mood';link.textContent='✦ '+prop[1]
   link.onclick=()=>open(prop)
   $('.coffee-note').append(link)
   trigger.addEventListener('click',hide)
   continue
  }
  trigger.addEventListener('click',()=>{
   hide()
   const main=invite.firstChild
   main.textContent='✦ '+prop[1]+' ↗'
   main.onclick=()=>open(prop)
   invite.hidden=false
   if(!invite.contains(document.activeElement))timeout=setTimeout(hide,9500)
  })
 }
 $('.treasure').addEventListener('click',hide)
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('.invitation,.stops'))hide()})
 document.addEventListener('blake-postcard',hide)
})()
