;(()=>{
 const {run,t}=studioAI
 const $=s=>document.querySelector(s)
 const video=$('a[href="lab-creator.html"]')
 const table=$('#workbench .wb-table')
 if(table&&video)table.append(video)
 const props={
  film:['interview',t('来一场上海街采','Interview a passerby'),'lab-interview.html'],
  strum:['guitar',t('写一句原创歌词','Write a lyric'),t('说一件今天的小事…','Tell me a small story…')],
  'sky-trip':['plane',t('寄给半年后的自己','A letter to future you'),t('半年后的你，想记住今天的什么？','What do you want to remember in six months?')],
  'flower-pot':['plant',t('听听盆栽怎么说','Advice from a plant'),t('今天有什么烦恼？','What’s on your mind?')],
  'bot-play':['robot',t('接招，机器人！','Robot challenge'),t('想挑战哪个话题？','Pick a topic…')],
  espresso:['coffee',t('按心情选一篇','Find a note for my mood'),t('今天心情怎么样？','How do you feel today?')]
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
 const input=dialog.querySelector('textarea'),form=dialog.querySelector('form'),send=form.querySelector('button'),result=dialog.querySelector('[role=status]')
 dialog.querySelector('.shut').onclick=()=>dialog.close()
 let round=0
 dialog.onclose=()=>{round++;input.value='';result.replaceChildren()}
 function open([mode,name,prompt]){
  hide();$('.coffee-note').hidden=true
  if(mode==='interview'){location.href=prompt;return}
  const id=++round
  const history=[]
  $('#toy-title').textContent=name
  input.placeholder=prompt;input.setAttribute('aria-label',prompt)
  dialog.querySelector('p').textContent=t('仅点击后发给 Agnes。请勿输入隐私。','Sent to Agnes on submit. No private details.')
  send.textContent=t('交给 Agnes ↗','Ask Agnes ↗')
  send.disabled=false
  input.disabled=false
  result.replaceChildren()
  dialog.showModal()
  form.onsubmit=async e=>{
   e.preventDefault()
   const q=input.value.trim()
   if(!q||send.disabled)return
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
   }catch(err){if(id===round)result.textContent=err.message}
   finally{if(id===round)send.disabled=input.disabled=false}
  }
 }
 for(const [cls,prop] of Object.entries(props)){
  const trigger=$('.'+cls)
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
 document.addEventListener('blake-postcard',hide)
})()
