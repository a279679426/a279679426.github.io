// Only a public HTTP endpoint belongs in this bundle. Keep credentials server-side. The browser owns the transcript.
const publicEndpoint='https://blake-buddy-chat.a279679426.workers.dev/api/chat'
const local=location.origin==='http://127.0.0.1:8786'
const endpoint=local?'/api/chat':publicEndpoint

const styles=`
*{box-sizing:border-box}
[hidden]{display:none!important}
:host{display:block;height:100%;color:#1c3156;font:15px/1.6 system-ui,"PingFang SC","Microsoft YaHei",system-ui,sans-serif;letter-spacing:normal;text-align:left}
.frame{height:100%;display:flex;flex-direction:column;background:#fcf7ec}
.head,.compose,.brand{display:flex;align-items:center}
.head{background:#20375e;color:#fff8e9;padding:12px 10px 12px 16px;gap:4px}
.brand{gap:10px;flex:1}
.face{width:46px;height:46px;border-radius:50%;overflow:hidden;background:#ffcd75;flex-shrink:0}
.face img{width:118%;max-width:none;display:block;margin:-1px 0 0 -9%}
strong{font-family:Outfit,system-ui,sans-serif;display:block;font-size:17px;line-height:1.35}
small{display:block;color:#dce4f5;font-size:12px;line-height:1.5}
button,textarea,a{font:inherit;color:inherit;touch-action:manipulation}
button{cursor:pointer;border:0;padding:0;background:none}
button:disabled{cursor:default}
@media(pointer:fine){button:focus-visible,a:focus-visible{outline:3px solid #ea9224;outline-offset:1px}}
.icon{width:40px;height:40px;flex:none;border-radius:50%;display:grid;place-items:center}
.icon:hover:not(:disabled){background:#ffffff21}
svg{width:21px;height:21px;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.9;fill:none}
.log{min-height:0;overflow-y:auto;overscroll-behavior:contain;flex:1;padding:20px 16px 10px;scrollbar-width:thin;background:radial-gradient(#6e4f2b12 .85px,transparent 1px) 0 0/15px 15px}
.msg{background:white;white-space:pre-wrap;overflow-wrap:anywhere;border-radius:5px 17px 17px 17px;box-shadow:0 1px 2px #61462412;border:1px solid #eadfcc;padding:10px 14px;margin-bottom:12px;width:fit-content;max-width:91%}
.me{margin-left:auto;background:#253e6d;color:white;border:0;border-radius:17px 5px 17px 17px}
.wait{color:#82521c}
.picks{display:grid;gap:8px;justify-items:start;padding:4px 0}
.pick{display:flex;gap:12px;align-items:center;text-align:left;border-radius:20px;border:1px solid #dec39d;padding:8px 14px;background:#fff6dd;font-size:14px;font-weight:600;min-height:41px}
.pick::after{content:"↗";color:#a35d0c}
.pick:hover{border-color:#ca7512;background:#ffe5ae}
.error{font-size:14px;color:#8a3519}
.matches{border-top:1px solid #eadfcc;margin-top:6px;padding-top:8px;color:#233e6a}
.matches small{color:#675e51}
.error button,a{display:block;width:fit-content;text-decoration:underline;text-underline-offset:3px;font-weight:650;padding:5px 0}
.error button:disabled{color:#635c54;text-decoration:none;font-variant-numeric:tabular-nums}
.footer{padding:10px 14px 12px}
.confirm{background:#fff3d7;color:#50361c;display:flex;align-items:center;gap:6px;padding:6px 12px;font-size:14px;border-bottom:1px solid #decaab}
.confirm span{flex:1}
.confirm button{min-height:40px;padding:0 8px;font-weight:650}
.confirm .erase{background:#86371b;color:white;border-radius:12px;padding:0 12px}
.compose{border-radius:22px;border:1px solid #cbbda5;background:white;gap:4px;padding:5px 5px 5px 15px}
.compose:focus-within{border-color:#4b6285;box-shadow:0 0 0 2px #29539116}
textarea{min-width:0;flex:1;font-size:16px;line-height:23px;resize:none;max-height:92px;outline:none;border:0;background:none;margin:0;padding:0}
textarea::placeholder{color:#736c63}
.send{background:#ffbf56;color:#152b4c}
.send:hover:not(:disabled){background:#ffa936}
.send:disabled{background:#eeeae2;color:#8b867d}
.note{color:#706556;font-size:12px;line-height:1.4;text-align:center;margin-top:8px}
@media(max-height:520px){.head{padding-block:5px}.face{width:38px;height:38px}.footer{padding-block:6px}.log{padding-block:8px}.note{margin-top:4px}}
`
export function mountChat(t,portrait,onClose){
 const dialog=document.createElement('dialog')
 dialog.id='blake-chat'
 const name=t('迷你丁丁','Mini Blake')
 dialog.setAttribute('aria-label',name)
 const css=document.createElement('style')
 css.textContent=`
 #blake-chat{position:fixed;inset:var(--chat-y,0) max(14px,env(safe-area-inset-right)) auto auto;
 width:min(376px,calc(100vw - 28px));height:var(--chat-h,490px);max-width:none;max-height:none;
 margin:0;padding:0;box-sizing:border-box;border:1px solid #35261b30;border-radius:24px;
 box-shadow:0 18px 65px #20181336,0 4px 12px #261d1714;overflow:hidden;background:#fcf7ec;outline:none}
 #blake-chat::backdrop{background:#18152321}
 body:has(#blake-chat[open]){overflow:hidden}
 @media(prefers-reduced-motion:no-preference){#blake-chat[open]{animation:mini-open .21s ease-out}}
 @keyframes mini-open{from{opacity:0;transform:translateY(12px) scale(.98)}}
 `
 document.head.append(css)
 const host=document.createElement('section')
 const ui=host.attachShadow({mode:'open'})
 dialog.append(host)
 document.body.append(dialog)
 const icon=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`
 const up=icon('M12 19V5m-7 7 7-7 7 7')
 const title=t('清空此浏览器的记录','Clear this browser’s history'),close=t('关闭','Close')
 const label=!endpoint?t('搜项目、经验或服务…','Find a project or service…'):t('说说你想做的事…','What are you working on?')
 ui.innerHTML=`<style>${styles}</style>
 <div class="frame">
  <div class="head">
   <div class="brand"><div class="face"><img alt=""></div><div><strong>${name} <span style="color:#ffcd75">✦</span></strong>
   <small>${endpoint?'Agnes 3.0 Flash':t('Blake 的网站向导','Blake’s site guide')}</small></div></div>
   <button class="icon reset" title="${title}" aria-label="${title}">${icon('M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7')}</button>
   <button class="icon close" title="${close}" aria-label="${close}" autofocus>${icon('M6 6l12 12M6 18 18 6')}</button>
  </div>
  <div class="confirm" hidden role="group" aria-label="${title}"><span>${t('清空本地记录？','Clear chat history?')}</span>
   <button class="cancel">${t('取消','Cancel')}</button><button class="erase">${t('清空','Clear')}</button>
  </div>
  <div class="log" role="log" aria-live="polite" tabindex="0"></div>
  <div class="footer">
   <div class="compose"><textarea maxlength="600" rows="1" enterkeyhint="send" placeholder="${label}" aria-label="${label}"></textarea><button class="send icon"></button></div>
   <div class="note" role="status"></div>
  </div>
 </div>`
 const $=q=>ui.querySelector(q)
 $('img').src=portrait
 const log=$('.log'),input=$('textarea'),send=$('.send'),reset=$('.reset')
 if(!endpoint)input.maxLength=90
 const home=new URL(t('/','/en/'),portrait)
 const path=location.pathname.split('/').pop()
 function context(){
  if(!path||path==='index.html'||path.startsWith('from-')){
   const current=['coaching','bio','training','honors','contact'].find(id=>{
    const el=document.getElementById(id)
    return el&&el.getBoundingClientRect().top<innerHeight*.6&&el.getBoundingClientRect().bottom>innerHeight*.25
   })
   return current?'index.html#'+current:'index.html'
  }
  return /^[a-z0-9_-]+\.html$/i.test(path)?path:'index.html'
 }
 const topics=[
  [t('AI 私教怎么合作？','How does coaching work?'),t('昨天哪件事最耽误你？把隐私遮好，拿个例子跟丁丁一起试。第二遍你来操作，卡了就问他。私教页能找到微信，也有现成的提问模板。','Bring one time-consuming task and a redacted example. Build a first version with Blake, then try it independently. The coaching page has a brief and a WeChat contact.'),'#coaching',t('去看私教服务','Explore coaching')],
  [t('我想自动整理 AI 早报','Can I automate an AI digest?'),t('可以先看 AI Daily Digest。它把 RSS、Hacker News 和 V2EX 的消息整理成中文简报，核对来源后再送进公众号草稿箱。','AI Daily Digest turns RSS, Hacker News and V2EX into a Chinese briefing for review before sending it to WeChat drafts.'),'ai-daily-digest.html',t('查看早报实测','See AI Daily Digest')],
  [t('有哪些开源项目？','Show me the projects'),t('我会先逛抖音 AI 需求雷达，看看评论里大家都在愁啥。要签合同就试试「签前看看」。想玩 Web3？翻翻追光者和 BountyLand。','Explore the Douyin demand radar and contract checker for everyday tasks, or Oracle Capital and BountyLand for Web3.'),'projects.html',t('打开项目库','Browse projects')]
 ]
 const pageTopic=path?.startsWith('note-')||path?.startsWith('guide-')?t('这篇文章里有什么我能直接试的？','What can I try from this article?'):
 document.querySelector('main.detail')?t('这个项目怎么运行？哪些功能已经验证过？','How do I run this project? What has been tested?'):''
 if(pageTopic)topics[1]=[pageTopic,'',path,document.title.slice(0,100)]
 let history=[],pending=null
 let cooldownUntil=0,cooldownTimer
 const retryLabel=t('重新发送','Retry')
 function tickCooldown(){
  clearTimeout(cooldownTimer)
  const left=Math.ceil((cooldownUntil-Date.now())/1000)
  const btn=$('.error button')
  if(!btn||left<=0){
   cooldownUntil=0
   if(btn){btn.textContent=retryLabel;btn.disabled=false}
   update()
   return
  }
  const wait=left<60?t(left+' 秒',left+'s'):left<3600?t(Math.ceil(left/60)+' 分钟',Math.ceil(left/60)+' min'):t(Math.ceil(left/3600)+' 小时',Math.ceil(left/3600)+' h')
  btn.disabled=true
  btn.textContent=t(wait+'后可重试','Retry in '+wait)
  cooldownTimer=setTimeout(tickCooldown,left>120?15000:1000)
 }
 const storageKey='blake.mini.v1.'+(endpoint?'chat':'guide')+'.'+t('zh','en')
 const confirmBox=$('.confirm')
 function notice(saved){
  const note=saved?t('本浏览器保存最近 20 轮。','Last 20 turns saved in this browser.'):t('本次记录仅在当前页面可用。','History is only available on this page.')
  $('.note').textContent=note+(endpoint?t('问题和近期对话会发给 Agnes AI，请勿输入隐私信息。',' Questions and recent context go to Agnes AI. Avoid private details.'):t('仅搜索本站内容。',' Site search only.'))
 }
 function validLink(item){
  return Array.isArray(item)&&item.length===2&&typeof item[0]==='string'&&
   /^(?:[a-z0-9_-]+\.html)?(?:#[a-z0-9_-]+)?$/i.test(item[0])&&item[0].length>0&&
   typeof item[1]==='string'&&item[1].length<=200
 }
 function load(){
  try{
   const value=JSON.parse(localStorage.getItem(storageKey)||'[]')
   if(!Array.isArray(value))return []
   return value.slice(-20).filter(row=>Array.isArray(row)&&row.length===3&&
    typeof row[0]==='string'&&row[0].length<=600&&row[0].trim()&&
    typeof row[1]==='string'&&row[1].length<=2400&&row[1].trim()&&
    Array.isArray(row[2])&&row[2].length<=3&&row[2].every(validLink))
  }catch{notice(false);return []}
 }
 function remember(question,answer,links=[]){
  history=[...history,[question,answer,links.filter(validLink)]].slice(-20)
  try{localStorage.setItem(storageKey,JSON.stringify(history));notice(true)}catch{notice(false)}
 }
 function appendLinks(row,links){
  for(const [path,label] of links){
   const a=document.createElement('a')
   a.href=new URL(path,home);a.textContent=label
   a.onclick=()=>dialog.close()
   row.append(a)
  }
 }
 function restore(){
  start()
  history=load()
  if(!history.length)return
  $('.picks').remove()
  for(const [question,answer,links] of history){
   add(question,'me')
   appendLinks(add(answer),links)
  }
  if(!endpoint)picks()
 }
 addEventListener('storage',e=>{
  if(e.key===storageKey||e.key===null){
   const draft=input.value
   if(pending&&e.newValue!==null)return
   restore();input.value=draft;update()
   log.scrollTop=log.scrollHeight
  }
 })
 function add(text,kind=''){
  const row=document.createElement('div')
  row.className='msg '+kind
  row.textContent=text
  log.append(row)
  return row
 }
 function update(){
  send.disabled=!pending&&(!input.value.trim()||Date.now()<cooldownUntil)
  send.innerHTML=pending?icon('M6 6h12v12H6z'):up
  send.setAttribute('aria-label',pending?t('停止','Stop'):t('发送','Send'))
  input.style.height='auto'
  input.style.height=input.scrollHeight+'px'
 }
 function start(){
  confirmBox.hidden=true
  clearTimeout(cooldownTimer);cooldownUntil=0
  pending?.abort();pending=null;history=[];input.value='';update()
  log.replaceChildren()
  add(endpoint?t('嗨，我是迷你丁丁。刚才看到哪儿了？你也可以直接说手头在忙啥，我帮你翻翻丁丁写过的笔记和做过的工具。','I’m Mini Blake. Ask about this page or your next idea. I can look up Blake’s projects and field notes.'):t('嗨，我是迷你丁丁。想从哪里开始逛？也可以输入关键词，比如「街采」或「Web3」。','Hi, I’m Mini Blake. Pick a topic or search this site for “Web3” or “AI coaching”.'))
  picks()
 }
 function picks(){
  const box=document.createElement('div')
  box.className='picks'
  for(const [question,copy,path,cta] of topics){
   const btn=document.createElement('button')
   btn.className='pick';btn.textContent=question
   btn.onclick=()=>{
    if(endpoint)return ask(question)
    $('.picks')?.remove();add(question,'me')
    const link=document.createElement('a')
    link.href=new URL(path,home);link.textContent=cta
    link.onclick=()=>dialog.close()
    remember(question,copy,[[path,cta]])
    add(copy).append(link);picks();log.scrollTop=link.parentNode.previousSibling.offsetTop-log.offsetTop-6
   }
   box.append(btn)
  }
  const lab=document.createElement('a')
  lab.href=new URL('lab.html',home)
  lab.textContent=t('打开 AI 实验室 ↗','Open the AI Lab ↗')
  box.append(lab)
  log.append(box)
 }
 function lookup(text,show,unavailable){
  function search(){
   const terms=new Set(text.toLowerCase().match(/[a-z0-9+#]+|[\u3400-\u9fff]{2,}/gu)||[])
   for(const word of [...terms]){
    if(!/^[\u3400-\u9fff]{3,}$/u.test(word))continue
    for(let i=0;i<word.length-1;i++)terms.add(word.slice(i,i+2))
   }
   const first=/早报|简报|daily digest|rss/i.test(text)?'ai-daily-digest.html':
    /私教|合作|coaching|contact|咨询/i.test(text)?'index.html#coaching':
    /抖音|需求雷达|douyin/i.test(text)?'douyin-ai-demand-radar.html':null
   const results=(window.blakeCatalog||[]).map(([path,kind,zh,en,keys])=>{
    const title=t(zh,en)[1]
    const all=[...zh,...en,keys].join(' ').toLowerCase()
    let score=first===path?1000:0
    for(const q of terms){
     if(!all.includes(q))continue
     score+=(q==='ai'||q==='项目'||q==='the'||q==='how'?1:Math.min(12,q.length)*3)*(title.toLowerCase().includes(q)?3:1)
    }
    return {path,title,score}
   }).filter(row=>row.score>0).sort((a,b)=>b.score-a.score).slice(0,3)
   show(results)
  }
  if(window.blakeCatalog)return search()
  const script=document.createElement('script')
  script.src=new URL('search-data.js?v=lab18',portrait)
  script.onload=search
  script.onerror=unavailable
  document.head.append(script)
 }
 function guide(text){
  input.value='';update()
  $('.picks')?.remove()
  add(text,'me')
  const line=add(t('正在查找…','Searching…'))
  log.scrollTop=log.scrollHeight
  lookup(text,results=>{
   if(!line.isConnected)return
   line.textContent=results.length?t('可以先看这几页。','Here are some places to start.'):t('没找到匹配的页面。试试短一点的关键词，或直接浏览项目库。','No matches. Try fewer words or browse all projects.')
   if(!results.length)results.push({path:'projects.html',title:t('项目库','All projects')})
   remember(text,line.textContent,results.map(r=>[r.path,r.title+' ↗']))
   appendLinks(line,results.map(r=>[r.path,r.title+' ↗']))
   log.scrollTop=line.offsetTop-log.offsetTop-10
  },()=>{line.textContent=t('目录加载失败，请稍后重试。','Could not load the catalog. Please retry.')})
 }
 function suggest(reply,text){
  const box=document.createElement('div')
  box.className='matches'
  const heading=document.createElement('small')
  heading.textContent=t('站内匹配','From this site')
  box.append(heading);reply.append(box)
  function render(results){
   if(!reply.isConnected)return
   const topic=topics.find(([q])=>q===text)
   const links=topic?[topic.slice(2)]:results.slice(0,2).map(r=>[r.path,r.title])
   if(!links.length)links.push(['projects.html',t('浏览项目库','Browse projects')])
   appendLinks(box,links.map(([path,label])=>[path,label+' ↗']))
   log.scrollTop=reply.offsetTop-log.offsetTop-8
  }
  lookup(text,render,()=>render([]))
 }
 async function ask(text){
  if(!text||pending||Date.now()<cooldownUntil)return
  if(!endpoint)return guide(text)
  $('.picks')?.remove();$('.error')?.remove()
  if(input.value.trim()===text)input.value=''
  let seconds=0,reason=''
  const controller=pending=new AbortController()
  const timer=setTimeout(()=>controller.abort('timeout'),28000)
  const user=add(text,'me')
  const reply=add(t('正在想…','Thinking…'),'wait')
  log.scrollTop=log.scrollHeight
  update()
  try{
   const res=await fetch(endpoint,{method:'POST',credentials:'omit',redirect:'error',headers:{'Content-Type':'application/json'},
    signal:controller.signal,body:JSON.stringify({question:text,page:context(),history:history.slice(-3).map(([q,a])=>[q,a.slice(0,900)]),lang:t('zh','en')})})
   if(res.status===429){
    const delay=Number(res.headers.get('Retry-After'))
    if(Number.isInteger(delay)&&delay>0)seconds=Math.min(delay,86400)
    reason=res.headers.get('X-Chat-Limit')
   }
   if(!res.ok)throw new Error(String(res.status))
   const result=await res.json()
   if(typeof result.answer!=='string'||!result.answer.trim())throw new Error()
   if(pending!==controller)return
   reply.className='msg'
   reply.textContent=result.answer
   const links=Array.isArray(result.refs)?result.refs.filter(validLink).slice(0,3).map(([url,label],i)=>[url,'['+(i+1)+'] '+label.slice(0,175)+' ↗']):[]
   appendLinks(reply,links)
   if(!links.length&&result.page&&['#coaching','projects.html','library.html','ai-daily-digest.html','douyin-ai-demand-radar.html'].includes(result.page)){
    const link=document.createElement('a')
    link.href=new URL(result.page,home);link.textContent=t('打开相关页面 ↗','Open related page ↗')
    link.onclick=()=>dialog.close()
    links.push([result.page,link.textContent])
    reply.append(link)
   }
   remember(text,result.answer,links)
  }catch(err){
   if(pending!==controller)return
   const stopped=controller.signal.aborted&&controller.signal.reason!=='timeout'
   reply.className='msg error'
   const limited=reason==='daily'?t('AI 已达每日上限，北京时间 8 点重置。','Daily AI limit reached. Resets at 00:00 UTC.'):
    reason==='minute'?t('这分钟的问题有点多，稍后再试。','Too many questions this minute. Try again soon.'):
    t('AI 暂时限流，请稍后再试。','Message limit reached. Try again later.')
   reply.textContent=stopped?t('已停止回复。','Reply stopped.'):err.message==='429'?limited:t('暂时没连上 Agnes，稍后再试。','Couldn’t reach Agnes. Try again shortly.')
   const retry=document.createElement('button')
   retry.textContent=retryLabel
   retry.onclick=()=>{user.remove();ask(text)}
   reply.append(retry)
   if(seconds){cooldownUntil=Date.now()+seconds*1000;tickCooldown()}
   if(!stopped)suggest(reply,text)
  }finally{
   clearTimeout(timer)
   if(pending===controller){
    pending=null;update()
    log.scrollTop=Math.min(log.scrollHeight,reply.offsetTop-log.offsetTop-8)
   }
  }
 }
 send.onclick=()=>pending?pending.abort():ask(input.value.trim())
 input.oninput=update
 input.onkeydown=e=>{
  e.stopPropagation()
  if(e.key==='Enter'&&!e.isComposing&&!e.shiftKey){e.preventDefault();ask(input.value.trim())}
 }
 reset.onclick=()=>{confirmBox.hidden=false;$('.cancel').focus({preventScroll:true})}
 $('.cancel').onclick=()=>{confirmBox.hidden=true;reset.focus({preventScroll:true})}
 $('.erase').onclick=()=>{
  try{localStorage.removeItem(storageKey)}catch{
   $('.note').textContent=t('无法删除保存的记录，请检查浏览器设置。','Could not clear history. Check browser settings.')
   try{if(localStorage.getItem(storageKey))return}catch{}
  }
  start();reset.focus({preventScroll:true})
 }
 dialog.oncancel=e=>{
  if(!confirmBox.hidden){e.preventDefault();$('.cancel').click()}
 }
 $('.close').onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
 dialog.onclose=()=>{confirmBox.hidden=true;onClose()}
 const viewport=window.visualViewport
 function fit(){
  const available=viewport?.height||innerHeight
  const margin=available<540?6:18
  const h=Math.min(490,available-2*margin)
  dialog.style.setProperty('--chat-h',h+'px')
  dialog.style.setProperty('--chat-y',((viewport?.offsetTop||0)+available-h-margin)+'px')
 }
 for(const event of ['resize','scroll'])viewport?.addEventListener(event,()=>{if(dialog.open)fit()})
 notice(true)
 restore()
 return ()=>{
  fit();dialog.showModal();update()
  if(cooldownUntil)tickCooldown()
  log.scrollTop=log.scrollHeight
  if(matchMedia('(pointer:fine)').matches)input.focus({preventScroll:true})
 }
}
