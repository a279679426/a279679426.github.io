import {mountChat} from './chat.js'
// The figurine owns only its own pointer. Swiping anywhere else still scrolls.
const style = `
.blake-buddy{
 --w:104px; margin-bottom:max(10px,env(safe-area-inset-bottom)); --blue:#192e54;
 position:fixed; top:0; left:0; width:var(--w); height:calc(var(--w)*1.25);
 box-sizing:border-box;z-index:8; pointer-events:none; user-select:none; -webkit-user-select:none;
 font:700 13px/1.35 Outfit,"PingFang SC","Microsoft YaHei",system-ui,sans-serif;
}
.blake-buddy button{
 position:absolute; display:grid; place-items:center; margin:0; padding:0; border:0;
 background:transparent; color:var(--blue); text-decoration:none; pointer-events:auto;
 cursor:pointer; border-radius:36%; -webkit-tap-highlight-color:transparent;
}
.blake-buddy button:focus-visible{outline:3px solid #e5740b;outline-offset:1px}
.blake-buddy .buddy-figure{
 inset:0; width:100%; height:100%; cursor:grab; touch-action:none;
 -webkit-touch-callout:none; filter:drop-shadow(0 5px 4px #40281226);
}
.blake-buddy .buddy-figure:active{cursor:grabbing}
.blake-buddy .buddy-figure>*{
 position:absolute; inset:0; display:block; width:100%!important; height:100%!important;
 object-fit:contain; pointer-events:none;
}
.blake-buddy .buddy-tab{
 width:38px; height:38px; top:-10px; right:-6px; touch-action:manipulation;
}
.blake-buddy .buddy-tab svg{
 width:22px;height:22px; background:#fff8eb; padding:3px; border-radius:50%;
 border:1px solid #d4bf9a; box-shadow:0 2px 4px #5935031f;
}
.blake-buddy .buddy-tab:is(:hover,:focus-visible) svg{background:#ffce75}
.blake-buddy.is-dragged .buddy-tab{visibility:hidden}
.blake-buddy.is-folded{width:44px;height:44px}
.blake-buddy.is-folded .buddy-tab{inset:0;width:100%;height:100%}
.blake-buddy.is-folded .buddy-tab svg{
 width:36px; height:36px; padding:5px; color:#192e54; background:#ffdb96;
 border:1px solid #eba34b; box-shadow:0 2px 0 #a9561f,0 4px 8px #462d2026;
}
.blake-buddy .buddy-line{
 position:absolute; top:18%; right:95%; width:max-content; max-width:min(175px,50vw);
 padding:7px 11px; background:#fffbf0; border:1px solid #cfb998; border-radius:14px 14px 3px 14px;
 box-shadow:0 3px 0 #8b643922,0 7px 16px #48321612; color:#233456;
 text-align:center;text-wrap:balance;overflow-wrap:normal;
}
.blake-buddy.is-left .buddy-line{right:auto;left:95%;border-radius:14px 14px 14px 3px}
.blake-buddy .buddy-line:empty,.blake-buddy.is-folded .buddy-figure,
.blake-buddy.is-folded .buddy-line,.blake-buddy[hidden]{display:none}
@media(max-width:1050px){.blake-buddy{--w:84px}}
@media(max-width:760px),(max-height:580px){
 .blake-buddy{--w:72px;font-size:12px}
 .blake-buddy .buddy-line{padding:6px 9px}
}
@media(max-width:365px),(max-height:680px){.blake-buddy{--w:58px}}
@media(max-width:760px){
 .blake-buddy.is-folded{width:26px}
 .blake-buddy.is-folded .buddy-tab{width:27px;left:5px}
 .blake-buddy.is-folded .buddy-tab svg{
  width:27px;height:38px;padding:4px 2px 4px 4px;border-right:0;
  border-radius:14px 0 0 14px;box-shadow:0 2px 6px #4623002b
 }
}
@media print{.blake-buddy{display:none}}
`
const minus='<path d="M5 12h14" stroke-width="3" stroke-linecap="round"/>'
const glasses='<path d="M1 9.5 4 5m19 4.5L20 5M10 11q2-1.6 4 0M2 9h7q1 0 1 1v3c0 5-9 5-9 0v-3q0-1 1-1Zm13 0h7q1 0 1 1v3c0 5-9 5-9 0v-3q0-1 1-1Z" stroke-linejoin="round" stroke-linecap="round" stroke-width="2"/>'
const clamp=(n,min=0,max=1)=>Math.max(min,Math.min(max,n))
const key='blake.figure.v1'

export function mountBuddy(createView,fallbackURL){
 if(document.querySelector('.blake-buddy'))return
 const en=document.documentElement.lang==='en'
 const t=(zh,eng)=>en?eng:zh
 const head=document.createElement('style')
 head.textContent=style
 document.head.append(head)
 const root=document.createElement('div')
 root.className='blake-buddy'
 root.innerHTML=`<button type="button" class="buddy-figure"><canvas aria-hidden="true"></canvas></button>
 <button type="button" class="buddy-tab"><svg box-sizing="border-box" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none"></svg></button>
 <span class="buddy-line" role="status"></span>`
 document.body.append(root)
 const figure=root.querySelector('.buddy-figure'),canvas=root.querySelector('canvas')
 const tab=root.querySelector('.buddy-tab'),bubble=root.querySelector('.buddy-line')
 const hint=t('点我聊天，也能拖动哦','Tap to chat or drag me!')
 const hello=t('我是迷你丁丁，点我聊天，拖动或按方向键移动，按 Home 复位，按 Esc 收起','Mini Blake. Tap to chat. Drag or use arrow keys to move. Home resets, Escape hides.')
 figure.setAttribute('aria-label',hello)
 figure.title=hint
 figure.setAttribute('aria-haspopup','dialog')
 const chat=mountChat(t,fallbackURL,()=>{sync();figure.focus({preventScroll:true});play()})
 const media=matchMedia('(prefers-reduced-motion: reduce)')
 const mobile=matchMedia('(max-width: 760px)')
 const bar=document.querySelector('#nav'),ticket=document.querySelector('.treasure')
 let saved
 try{saved=JSON.parse(localStorage.getItem(key))}catch{}
 let folded=saved?.folded===true,manual=folded,compact=false
 let position=Array.isArray(saved?.at)&&saved.at.length===2&&saved.at.every(Number.isFinite)?saved.at:null
 function save(){
  try{localStorage.setItem(key,JSON.stringify({folded,at:position}))}catch{}
 }
 let x=0,y=0,w,h,x0,y0,x1,y1
 let pointer=null,hideTimer,tipTimer
 function say(text='',ms=1850){
  clearTimeout(tipTimer)
  clearTimeout(hideTimer)
  bubble.textContent=text
  if(text)hideTimer=setTimeout(()=>bubble.textContent='',ms)
 }
 // Remember travel fractions rather than pixels so a tab remains usable after rotation.
 function place(left,top){
  x=clamp(left,x0,x1)
  y=clamp(top,y0,y1)
  root.style.transform='translate3d('+Math.round(x)+'px,'+Math.round(y)+'px,0)'
  root.classList.toggle('is-left',x+w/2<innerWidth/2)
 }
 function measure(){
  const safe=Math.max(10,parseFloat(getComputedStyle(root).getPropertyValue('margin-bottom'))||0)
  w=root.offsetWidth;h=root.offsetHeight
  x0=6;y0=Math.max(10,(bar?.offsetHeight||0)+4)
  x1=Math.max(x0,document.documentElement.clientWidth-w-6)
  y1=Math.max(y0,innerHeight-h-safe)
 }
 function layout(){
  if(root.hidden||pointer)return
  measure()
  let left=x1-(mobile.matches?0:12),top=y1-(mobile.matches?0:6)
  if(position&&!folded){
   left=x0+position[0]*(x1-x0)
   top=y0+position[1]*(y1-y0)
  }
  if(folded){left=x1;top=y0+(y1-y0)*.5}
  const back=document.querySelector('.back-top')
  if(!position&&back&&left+w>innerWidth-120)top=Math.min(top,y1-70)
  if(ticket&&mobile.matches&&!folded&&!position&&window.scrollY<135){
   const row=ticket.getBoundingClientRect()
   // The studio ticket sits under the plant. Leave both touch targets free.
   top=Math.min(top,Math.max(top-82,row.top+window.scrollY-h-5))
   if(innerHeight<635){
    left=x0
    top=(document.querySelector('.hero .jump')?.getBoundingClientRect().bottom||245)+window.scrollY+4
   }
  }
  place(left,top)
  bubble.style.maxWidth=Math.max(96,Math.min(175,Math.max(x,innerWidth-x-w)-12))+'px'
 }
 function remember(){
  position=[(x-x0)/Math.max(1,x1-x0),(y-y0)/Math.max(1,y1-y0)]
  save()
 }
 const state={time:0,lookX:0,lookY:0,tilt:0,action:'idle',progress:0,dragging:false,still:false}
 let view,restTimer,failed=false,paused=true,frame=0,timer=0,last=0,quiet=0,goalX=0,goalY=0,velocity=0
 const duration={wave:1.35,spin:1.1,jump:.88,land:.48,sleep:1.5}
 function fallback(){
  if(failed)return
  failed=true
  const pic=document.createElement('img')
  pic.alt='';pic.draggable=false
  pic.src=fallbackURL
  pic.onerror=()=>root.remove()
  figure.replaceChildren(pic)
  view=null
 }
 canvas.addEventListener('webglcontextlost',fallback)
 function stop(){
  cancelAnimationFrame(frame)
  clearTimeout(timer)
  frame=timer=last=0
 }
 function wake(){
  if(paused)return
  clearTimeout(timer)
  if(!frame)frame=requestAnimationFrame(tick)
 }
 function act(action){
  quiet=0
  state.action=action
  state.progress=state.still?.42:0
  if(state.still&&action!=='idle'){
   clearTimeout(restTimer)
   restTimer=setTimeout(()=>{state.action='idle';state.progress=0;wake()},1200)
  }
  wake()
 }
 function tick(now){
  frame=0
  if(paused)return
  const dt=Math.max(0,Math.min(.1,(now-(last||now))/1000))
  last=now
  if(!state.still){
   state.time+=dt
   quiet+=dt
   const approach=1-Math.exp(-11*dt)
   state.lookX+=(goalX-state.lookX)*approach
   state.lookY+=(goalY-state.lookY)*approach
   state.tilt+=(velocity-state.tilt)*approach
   velocity*=Math.exp(-8*dt)
   if(state.action!=='idle'){
    state.progress=Math.min(1,state.progress+dt/duration[state.action])
    if(state.progress===1&&state.action!=='sleep')state.action='idle'
   }else if(quiet>28&&!pointer)act('sleep')
  }
  if(!failed){
   try{
    if(!view)view=createView(canvas)
    view.pose(state)
   }catch{fallback()}
  }
  if(state.still||failed||state.action==='sleep'&&state.progress===1){last=0;return}
  if(state.dragging||state.action!=='idle')wake()
  else timer=setTimeout(wake,47)
 }
 function sync(){
  const hidden=document.hidden||!!document.querySelector('dialog[open],#links.open')||
    mobile.matches&&document.activeElement?.matches('input:not([type="range"]),textarea,select')
  if(hidden&&pointer)finish(false)
  root.hidden=!!hidden
  paused=hidden||folded
  state.still=media.matches||document.body.classList.contains('paused')
  stop()
  if(state.still)Object.assign(state,{action:'idle',progress:0,tilt:0,lookX:0,lookY:0})
  layout()
  wake()
 }
 // On small screens leave only the glasses in the margin while reading.
 function autoFold(){
  if(manual||position||pointer)return
  const compactNow=mobile.matches&&(ticket?scrollY>innerHeight*.56:!!document.querySelector('.mast,.back-top'))
  if(compactNow!==compact){compact=compactNow;fold(compact)}
 }
 function fold(value){
  folded=value
  say()
  root.classList.toggle('is-folded',value)
  tab.querySelector('svg').innerHTML=value?glasses:minus
  tab.setAttribute('aria-expanded',String(!value))
  tab.title=value?t('唤起迷你丁丁','Bring back Mini Blake'):t('收起迷你丁丁','Tuck Mini Blake away')
  tab.setAttribute('aria-label',tab.title)
  sync()
 }
 tab.onclick=()=>{
  manual=true;fold(!folded);save()
  if(!folded){figure.focus({preventScroll:true});act('wave');say(t('我回来啦！','I’m back!'))}
  else tab.focus({preventScroll:true})
 }
 // Drop targets are toys only. Never simulate clicks on navigation or external links.
 const toys=ticket?[
  ['.strum','spin',t('来段即兴！','Guitar solo!')],
  ['.film','wave',t('三、二、一，笑！','Three, two, smile!')],
  ['.bot-play','jump',t('碰个拳！','Fist bump!')],
  ['.flower-pot','jump',t('长高一点！','Grow, little sprout!')],
  ['.sky-trip','wave',t('你好，上海！','Hello, Shanghai!')]
 ].map(([selector,motion,copy])=>[document.querySelector(selector),motion,copy]):[]
 function drop(clientX,clientY){
  for(const [button,action,reply] of toys){
   if(!button||button.hidden)continue
   const b=button.getBoundingClientRect()
   if(clientX<b.left||clientX>b.right||clientY<b.top||clientY>b.bottom)continue
   button.click()
   act(action)
   say(reply)
   return true
  }
  return false
 }
 let sequence=0,suppressClick=false
 const replies=[
  ['wave',ticket?t('把我拖到吉他旁！','Drag me to the guitar!'):t('嗨，我是迷你丁丁！','Hi, I’m Mini Blake!')],
  ['spin',t('看我转一圈！','A little spin!')],
  ['jump',t('起飞！','Liftoff!')]
 ]
 function play(){
  const [name,line]=replies[sequence++%replies.length]
  act(name)
  if(failed&&!state.still&&figure.animate){
   const frames=name==='spin'?['rotateY(0)','rotateY(360deg)']:name==='jump'?['none','translateY(-14%)','none']:['none','rotate(9deg)','rotate(-9deg)','none']
   figure.firstElementChild.animate(frames.map(transform=>({transform})),{duration:620,easing:'ease-in-out'})
  }
  say(line)
 }
 figure.addEventListener('click',e=>{
  if(!e.detail||!suppressClick){say();chat()}
  suppressClick=false
 })
 figure.addEventListener('pointerdown',e=>{
  if(pointer||e.button!==0||!e.isPrimary)return
  if(e.pointerType==='mouse'){
   e.preventDefault()
   figure.focus({preventScroll:true})
  }
  measure()
  suppressClick=false
  pointer={id:e.pointerId,x:e.clientX,y:e.clientY,left:x,top:y,last:e.clientX,time:e.timeStamp}
  figure.setPointerCapture(e.pointerId)
  say()
  act('idle')
 })
 figure.addEventListener('pointermove',e=>{
  if(e.pointerId!==pointer?.id)return
  const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y
  if(!state.dragging&&Math.hypot(dx,dy)<5)return
  state.dragging=suppressClick=true
  root.classList.add('is-dragged')
  velocity=clamp((e.clientX-pointer.last)/Math.max(8,e.timeStamp-pointer.time),-1,1)
  pointer.last=e.clientX;pointer.time=e.timeStamp
  place(pointer.left+dx,pointer.top+dy)
  wake()
 })
 function finish(commit,e){
  const dragged=state.dragging
  pointer=null;velocity=0;goalX=goalY=0
  root.classList.remove('is-dragged')
  state.dragging=false
  if(dragged&&commit)remember()
  if(dragged&&!(commit&&drop(e.clientX,e.clientY)))act('land')
  layout()
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture']){
  figure.addEventListener(type,e=>{
   if(e.pointerId===pointer?.id)finish(type==='pointerup',e)
  })
 }
 figure.addEventListener('keydown',e=>{
  const keys={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}
  const step=keys[e.key]
  if(step){
   e.preventDefault()
   const d=e.shiftKey?48:16
   place(x+step[0]*d,y+step[1]*d)
   remember();layout();say()
  }else if(e.key==='Home'){
   e.preventDefault();position=null;manual=false;compact=false;save();layout();say()
  }else if(e.key==='Escape'){
   manual=true;fold(true);save();tab.focus({preventScroll:true})
  }
 })
 addEventListener('pointermove',e=>{
  if(paused||pointer||e.pointerType==='touch'||state.still||failed)return
  goalX=clamp((e.clientX-x-w*.5)/240,-1,1)
  goalY=clamp((e.clientY-y-h*.3)/220,-1,1)
  quiet=0
  if(state.action==='sleep')act('idle')
 },{passive:true})
 function refresh(){autoFold();layout()}
 addEventListener('resize',refresh,{passive:true})
 addEventListener('load',refresh,{once:true})
 requestAnimationFrame(refresh)
 if(window.ResizeObserver){
  const sizes=new ResizeObserver(()=>requestAnimationFrame(refresh))
  sizes.observe(root)
  if(ticket)sizes.observe(ticket)
 }
 let nearTop=scrollY<135
 if(ticket)addEventListener('scroll',()=>{
  autoFold()
  const near=scrollY<135
  if(near!==nearTop){nearTop=near;layout()}
 },{passive:true})
 const observer=new MutationObserver(sync)
 observer.observe(document.body,{attributes:true,attributeFilter:['class']})
 for(const dialog of document.querySelectorAll('dialog'))observer.observe(dialog,{attributes:true,attributeFilter:['open']})
 const nav=document.getElementById('links')
 if(nav)observer.observe(nav,{attributes:true,attributeFilter:['class']})
 document.addEventListener('visibilitychange',sync)
 document.addEventListener('focusin',sync)
 document.addEventListener('focusout',()=>queueMicrotask(sync))
 media.addEventListener('change',sync)
 fold(folded)
 autoFold()
 if(!saved&&!folded){
  save()
  tipTimer=setTimeout(()=>{if(!paused&&!pointer&&(!ticket||scrollY<140))say(hint,3200)},1800)
 }
}
