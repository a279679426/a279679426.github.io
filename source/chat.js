// Only a public HTTP endpoint belongs in this bundle. No credentials or persistent history.
const publicEndpoint=''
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
.error button,a{display:block;width:fit-content;text-decoration:underline;text-underline-offset:3px;font-weight:650;padding:5px 0}
.footer{padding:10px 14px 12px}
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
 const title=t('重新开始','New chat'),close=t('关闭','Close')
 const label=!endpoint?t('搜项目、经验或服务…','Find a project or service…'):t('说说你想做的事…','What are you working on?')
 ui.innerHTML=`<style>${styles}</style>
 <div class="frame">
  <div class="head">
   <div class="brand"><div class="face"><img alt=""></div><div><strong>${name} <span style="color:#ffcd75">✦</span></strong>
   <small>${endpoint?'Agnes 3.0 Flash':t('Blake 的网站向导','Blake’s site guide')}</small></div></div>
   <button class="icon reset" title="${title}" aria-label="${title}">${icon('M3 10a9 9 0 1 1 1.3 7M3 4v6h6')}</button>
   <button class="icon close" title="${close}" aria-label="${close}" autofocus>${icon('M6 6l12 12M6 18 18 6')}</button>
  </div>
  <div class="log" role="log" aria-live="polite" tabindex="0"></div>
  <div class="footer">
   <div class="compose"><textarea maxlength="600" rows="1" enterkeyhint="send" placeholder="${label}" aria-label="${label}"></textarea><button class="send icon"></button></div>
   <div class="note">${endpoint?t('消息会发给 Agnes AI，请勿填写隐私信息。','Messages go to Agnes AI. Avoid personal details.'):t('站内搜索 · 仅查找本站内容','Site search · Only searches this website')}</div>
  </div>
 </div>`
 const $=q=>ui.querySelector(q)
 $('img').src=portrait
 const log=$('.log'),input=$('textarea'),send=$('.send'),reset=$('.reset')
 if(!endpoint)input.maxLength=90
 const home=new URL(t('/','/en/'),portrait)
 const topics=[
  [t('AI 私教怎么合作？','How does coaching work?'),t('带上一件最费时间的事和一份脱敏样例。Blake 会陪你做出第一版，再换一份材料，让你自己跑一遍。私教页有需求模板和咨询微信。','Bring one time-consuming task and a redacted example. Build a first version with Blake, then try it independently. The coaching page has a brief and a WeChat contact.'),'#coaching',t('去看私教服务','Explore coaching')],
  [t('我想自动整理 AI 早报','Can I automate an AI digest?'),t('可以先看 AI Daily Digest。它把 RSS、Hacker News 和 V2EX 的消息整理成中文简报，核对来源后再送进公众号草稿箱。','AI Daily Digest turns RSS, Hacker News and V2EX into a Chinese briefing for review before sending it to WeChat drafts.'),'ai-daily-digest.html',t('查看早报实测','See AI Daily Digest')],
  [t('有哪些开源项目？','Show me the projects'),t('从日常工作入手，可以试试抖音 AI 需求雷达和签前看看。对 Web3 感兴趣，可以看看追光者和 BountyLand。','Explore the Douyin demand radar and contract checker for everyday tasks, or Oracle Capital and BountyLand for Web3.'),'projects.html',t('打开项目库','Browse projects')]
 ]
 let history=[],pending=null
 function add(text,kind=''){
  const row=document.createElement('div')
  row.className='msg '+kind
  row.textContent=text
  log.append(row)
  return row
 }
 function update(){
  send.disabled=!pending&&!input.value.trim()
  send.innerHTML=pending?icon('M6 6h12v12H6z'):up
  send.setAttribute('aria-label',pending?t('停止','Stop'):t('发送','Send'))
  input.style.height='auto'
  input.style.height=input.scrollHeight+'px'
 }
 function start(){
  pending?.abort();pending=null;history=[];input.value='';update()
  log.replaceChildren()
  add(endpoint?t('嗨，我是迷你丁丁。想找个现成的项目，还是聊聊怎么用 AI 解决手头的事？','Hi, I’m Mini Blake. Looking for a project, or want to talk through an AI idea?'):t('嗨，我是迷你丁丁。想从哪里开始逛？也可以输入关键词，比如「街采」或「Web3」。','Hi, I’m Mini Blake. Pick a topic or search this site for “Web3” or “AI coaching”.'))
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
    add(copy).append(link);picks();log.scrollTop=link.parentNode.previousSibling.offsetTop-log.offsetTop-6
   }
   box.append(btn)
  }
  log.append(box)
 }
 function guide(text){
  input.value='';update()
  $('.picks')?.remove()
  add(text,'me')
  const line=add(t('正在查找…','Searching…'))
  log.scrollTop=log.scrollHeight
  function show(){
   const terms=text.toLowerCase().match(/[a-z0-9+#]+|[\u3400-\u9fff]+/gu)||[]
   const results=(window.blakeCatalog||[]).map(([path,kind,zh,en,keys])=>{
    const [section,title]=t(zh,en)
    const all=[...zh,...en,keys].join(' ').toLowerCase()
    const score=terms.reduce((n,q)=>n+(title.toLowerCase().includes(q)?9:all.includes(q)?3:0),0)
    return {path,title,score}
   }).filter(row=>row.score>0).sort((a,b)=>b.score-a.score).slice(0,3)
   line.textContent=results.length?t('可以先看这几页。','Here are some places to start.'):t('没找到匹配的页面。试试短一点的关键词，或直接浏览项目库。','No matches. Try fewer words or browse all projects.')
   if(!results.length)results.push({path:'projects.html',title:t('项目库','All projects')})
   for(const result of results){
    const link=document.createElement('a')
    link.textContent=result.title+' ↗'
    link.href=new URL(result.path,home)
    link.onclick=()=>dialog.close()
    line.append(link)
   }
   log.scrollTop=line.offsetTop-log.offsetTop-10
  }
  if(window.blakeCatalog)return show()
  const script=document.createElement('script')
  script.src=new URL('search-data.js?v=fit11',portrait)
  script.onload=show
  script.onerror=()=>{line.textContent=t('目录加载失败，请稍后重试。','Could not load the catalog. Please retry.')}
  document.head.append(script)
 }
 async function ask(text){
  if(!text||pending)return
  if(!endpoint)return guide(text)
  $('.picks')?.remove();$('.error')?.remove()
  if(input.value.trim()===text)input.value=''
  const controller=pending=new AbortController()
  const timer=setTimeout(()=>controller.abort('timeout'),28000)
  const user=add(text,'me')
  const reply=add(t('正在想…','Thinking…'),'wait')
  log.scrollTop=log.scrollHeight
  update()
  try{
   const res=await fetch(endpoint,{method:'POST',credentials:'omit',redirect:'error',headers:{'Content-Type':'application/json'},
    signal:controller.signal,body:JSON.stringify({question:text,history:history.slice(-3),lang:t('zh','en')})})
   if(!res.ok)throw new Error(String(res.status))
   const result=await res.json()
   if(typeof result.answer!=='string'||!result.answer.trim())throw new Error()
   if(pending!==controller)return
   reply.className='msg'
   reply.textContent=result.answer
   history.push([text,result.answer.slice(0,900)])
   if(result.page&&['#coaching','projects.html','library.html','ai-daily-digest.html','douyin-ai-demand-radar.html'].includes(result.page)){
    const link=document.createElement('a')
    link.href=new URL(result.page,home);link.textContent=t('打开相关页面 ↗','Open related page ↗')
    link.onclick=()=>dialog.close()
    reply.append(link)
   }
  }catch(err){
   if(pending!==controller)return
   const stopped=controller.signal.aborted&&controller.signal.reason!=='timeout'
   reply.className='msg error'
   reply.textContent=stopped?t('已停止回复。','Reply stopped.'):err.message==='429'?t('已到提问上限，请稍后再试。','Message limit reached. Try again later.'):t('暂时没连上 Agnes，稍后再试。','Couldn’t reach Agnes. Try again shortly.')
   const retry=document.createElement('button')
   retry.textContent=t('重新发送','Retry')
   retry.onclick=()=>{user.remove();ask(text)}
   reply.append(retry)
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
 reset.onclick=start
 $('.close').onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
 dialog.onclose=onClose
 const viewport=window.visualViewport
 function fit(){
  const available=viewport?.height||innerHeight
  const margin=available<540?6:18
  const h=Math.min(490,available-2*margin)
  dialog.style.setProperty('--chat-h',h+'px')
  dialog.style.setProperty('--chat-y',((viewport?.offsetTop||0)+available-h-margin)+'px')
 }
 for(const event of ['resize','scroll'])viewport?.addEventListener(event,()=>{if(dialog.open)fit()})
 start()
 return ()=>{
  fit();dialog.showModal();update()
  if(matchMedia('(pointer:fine)').matches)input.focus({preventScroll:true})
 }
}
