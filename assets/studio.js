// Small interactions that work even if the 3D room is unavailable.
;(()=>{
 const one=s=>document.querySelector(s),en=document.documentElement.lang==='en',t=(zh,eng)=>en?eng:zh
 const prefersStill=()=>document.body.classList.contains('paused')||matchMedia('(prefers-reduced-motion:reduce)').matches
 const ticket=one('.treasure'),stage=one('.stage'),hero=one('.hero')
 if(!ticket)return
 const props=[
  ['strum',t('吉他','Guitar'),t('地毯左边，拨一下弦。','Strum the guitar on the left.'),'<path d="m25 14 8-8 3 3-9 9m-2-3c-6-4-8 0-9 3-11-1-12 8-6 13s14 3 13-5c4-2 6-6 2-11Z"/><circle cx="17" cy="24" r="3"/><path d="m11 26 4 4m6-10 8-8"/>'],
  ['film',t('摄影机','Camera'),t('镜头在桌下，别忘了笑。','Smile at the lens below the desk.'),'<rect x="5" y="13" width="30" height="21" rx="5"/><path d="m10 13 3-5h10l4 5M28 18h2"/><circle cx="20" cy="23" r="6"/>'],
  ['sky-trip',t('上海窗景','Skyline'),t('试试白天和晚上的窗户。','Tap the window. Try it after dark.'),'<path d="M5 34h30m-26 0V20h6v14m5 0V6m-4 24 4-8 4 8m3 4V15l5-3v22"/><circle cx="20" cy="18" r="4"/><circle cx="20" cy="10" r="2"/>'],
  ['flower-pot',t('盆栽','Plant'),t('右下角那盆，等你浇水呢。','The plant on the right is thirsty.'),'<path d="m10 22 3 12h14l3-12ZM20 22c0-11-2-14-12-15 0 7 3 10 12 10 3-8 7-8 12-8 0 7-4 9-12 9"/>']
 ]
 const store='blake.studio.stamps.v1'
 const read=()=>{try{const raw=JSON.parse(localStorage.getItem(store));if(Array.isArray(raw))return raw.filter(id=>props.some(([k])=>k===id))}catch{}return []}
 const found=new Set(read())
 const book=document.createElement('dialog')
 book.id='stamps';book.setAttribute('aria-labelledby','stamp-title')
 book.innerHTML='<button class="end-hunt" aria-label="'+t('关闭','Close')+'">×</button><h2 id="stamp-title">'+t('上海工作室漫游券','Shanghai studio pass')+'</h2><p class="stamp-copy"></p><ol>'+props.map(([id,title,hint,path])=>'<li><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2" aria-hidden="true">'+path+'</svg><b>'+title+'</b><small>'+hint+'</small></li>').join('')+'</ol><section><button type="button" class="hunt-action"></button><button type="button" class="reset-ticket">'+t('重新集章','Start over')+'</button></section>'
 document.body.append(book)
 const action=one('.hunt-action'),reset=one('.reset-ticket')
 const progress=document.createElement('span')
 progress.className='stamp-message'
 progress.setAttribute('role','status')
 hero.append(progress)
 let timer
 function refresh(){
  const won=found.size===props.length
  ticket.classList.toggle('won',won)
  ticket.querySelector('span').textContent=won?t('收明信片','Postcard'):t('工作室彩蛋','Studio hunt')
  ticket.querySelector('b').textContent=won?'✓':found.size+' / 4'
  one('.stamp-copy').textContent=won?t('四枚都收齐了。小机器人在黄浦江边等你。','All four stamps! The robot is waiting by the river.'):t('选一枚章，跟着提示点工作室里的物件。集齐四枚可领上海明信片。','Choose a stamp, then tap the highlighted object. Collect all four for a Shanghai postcard.')
  book.querySelectorAll('li').forEach((li,i)=>{
   const done=found.has(props[i][0])
   li.classList.toggle('inked',done)
   li.querySelector('small').textContent=done?t('已盖章 ✓','Stamped ✓'):props[i][2]
  })
  action.textContent=won?t('打开明信片','Open postcard'):t('去找下一枚','Find a stamp')
  reset.hidden=!found.size
 }
 function save(){try{localStorage.setItem(store,JSON.stringify([...found]))}catch{}refresh()}
 const openCard=()=>{ticket.focus({preventScroll:true});document.dispatchEvent(new CustomEvent('blake-postcard',{detail:[...found].map(id=>props.find(p=>p[0]===id)[1])}))}
 ticket.onclick=()=>{book.showModal();book.scrollTop=0}
 one('.end-hunt').onclick=()=>book.close()
 book.addEventListener('click',e=>{
  const r=book.getBoundingClientRect()
  if(e.target===book&&(e.clientX<r.x||e.clientX>r.right||e.clientY<r.y||e.clientY>r.bottom))book.close()
 })
 reset.onclick=()=>{found.clear();save();progress.textContent='';document.dispatchEvent(new Event('blake-reset'));action.focus()}
 function locate(id){
  book.close()
  const clue=one('.'+id)
  clue.focus({preventScroll:true})
  clue.scrollIntoView({block:'nearest',behavior:prefersStill()?'instant':'smooth'})
  clue.classList.add('clue')
  clearTimeout(clue.timer);clue.timer=setTimeout(()=>clue.classList.remove('clue'),2350)
 }
 action.onclick=()=>{
  if(found.size===4){book.close();openCard();return}
  locate(props.find(([key])=>!found.has(key))[0])
 }
 book.querySelectorAll('li').forEach((li,i)=>{
  const btn=document.createElement('button')
  btn.type='button';btn.className='pick-clue'
  btn.append(...li.childNodes)
  const label=document.createElement('span')
  label.className='point';label.textContent=t('定位物件','Show in room')
  btn.append(label)
  li.append(btn)
  btn.onclick=()=>locate(props[i][0])
 })
 function collect(node,art){
  if(!hero.animate)return
  const area=hero.getBoundingClientRect(),from=node.getBoundingClientRect(),to=ticket.getBoundingClientRect()
  const sx=from.x+from.width/2-area.x,sy=from.y+from.height/2-area.y
  const dx=to.x+to.width/2-area.x-sx,dy=to.y+to.height/2-area.y-sy
  const token=document.createElement('span')
  token.className='stamp-flight'
  token.setAttribute('aria-hidden','true')
  token.style.cssText='left:'+(sx-22)+'px;top:'+(sy-22)+'px'
  token.innerHTML='<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5">'+art+'</svg>'
  hero.append(token)
  const frames=Array.from({length:23},(_,i)=>{
   const u=i/22
   return {transform:'translate('+dx*u+'px,'+(dy*u-Math.sin(Math.PI*u)*Math.min(130,area.height*.14))+'px) rotate('+(-28+u*55)+'deg) scale('+(.42+Math.sin(u*Math.PI)*.75)+')',opacity:Math.min(1,u*8,(1-u)*8)}
  })
  const flight=token.animate(frames,{duration:760,easing:'cubic-bezier(.28,.2,.45,.95)'})
  flight.onfinish=flight.oncancel=()=>token.remove()
 }
 function stamp([key,name,,art]){
  const visited=found.has(key)
  found.add(key);save()
  const node=one('.'+key)
  node.classList.remove('clue')
  if(visited&&stage.classList.contains('ready'))return
  progress.textContent=found.size===4?t('集齐了！点金色票根收明信片','You did it! Tap the golden ticket.'):name+' ✓  '+found.size+' / 4'
  if(!prefersStill()){
   if(!visited)collect(node,art)
   ticket.animate?.([{transform:'rotate(0)'},{transform:'translateY(-5px) rotate(-3deg)'},{transform:'rotate(2deg)'},{transform:'rotate(0)'}],{duration:460,delay:visited?0:540})
  }
  clearTimeout(timer);timer=setTimeout(()=>progress.textContent='',found.size===4?3600:1500)
 }
 for(const prop of props)one('.'+prop[0]).addEventListener('click',()=>stamp(prop))
 refresh();ticket.hidden=false
 // Hold points of the baked still in the same centre/contain coordinates as its background.
 const stillSpots=[
  ['lab-monitor',[267,-20,192,108],[159,-26,148,84]],
  ['strum',[-261,76,126,307],[-292,56,105,256]],['film',[215,281,161,254],[124,222,134,212]],
  ['sky-trip',[241,-268,531,313],[126,-236,440,254]],['flower-pot',[464,257,142,217],[326,198,118,181]],
  ['espresso',[-112,13,78,78],[-168,2,66,66]],['greet',[10,0,187,187],[-54,-10,148,148]],
  ['book-pin',[-164,-322],[-216,-276]],['gym-pin',[-206,273],[-234,220]]
 ]
 function positionStill(){
  if(stage.classList.contains('ready'))return
  const phone=innerWidth<=760,scale=Math.min(stage.clientWidth/(phone?896:1388),stage.clientHeight/(phone?868:1037))
  for(const [name,pc,mobile] of stillSpots){
   const [x,y,w=0,h=0]=phone?mobile:pc
   const node=one('.'+name)
   for(const [k,v] of Object.entries({x:x*scale,y:y*scale,w:Math.max(44,w*scale),h:Math.max(44,h*scale)}))node.style.setProperty('--still-'+k,v+'px')
   node.classList.add('on-print')
  }
 }
 new MutationObserver(positionStill).observe(stage,{attributes:true,attributeFilter:['class']})
 addEventListener('resize',positionStill);positionStill()
 one('.greet').addEventListener('click',e=>{
  if(stage.classList.contains('ready'))return
  const target=e.currentTarget
  target.classList.add('hi');clearTimeout(target.delay);target.delay=setTimeout(()=>target.classList.remove('hi'),1900)
 })
 const notes=[
  ['first-question','采访陌生人，第一句怎么开口？','Opening a street interview'],
  ['own-metrics','字幕快了，交片也会更早吗？','Faster captions, earlier delivery?'],
  ['compete','黑客松只有一个人能上台，我该争吗？','One demo slot. Should I ask for it?'],
  ['customer-pm','上海活动地图，先翻译哪一块？','What to translate on my Shanghai map'],
  ['council','投资委员会里，谁在质疑谁？','Who challenges whom on the AI council?'],
  ['real-control','珠宝设计的参数是真的能调吗？','Does the jewelry design dial actually work?']
 ]
 let last=-1
 const pick=()=>{
  const index=(last+1+Math.floor(Math.random()*(notes.length-(last===-1?0:1))))%notes.length
  last=index
  const [slug,zh,eng]=notes[index]
  return ['note-'+slug+'.html',t(zh,eng)]
 }
 const note=one('.coffee-note'),random=one('.random-note')
 one('.espresso').onclick=()=>{
  const [href,label]=pick(),link=note.querySelector('a')
  link.href=href;link.textContent=label+' ↗';note.hidden=false
 }
 note.querySelector('button').onclick=()=>{note.hidden=true;one('.espresso').focus({preventScroll:true})}
 document.addEventListener('keydown',e=>{if(!note.hidden&&e.key==='Escape'&&!one('dialog[open]'))note.hidden=true})
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('.espresso,.coffee-note'))note.hidden=true})
 random.hidden=false;random.onclick=()=>location.assign(pick()[0])
 // Group the selected cases by what a visitor wants to do.
 const bar=one('.categories'),teams=one('.teams'),grid=one('#projects .grid')
 const groups=['media','tools','media','tools']
 const cases=Array.from(grid.children)
 function filter(key){
  bar.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.show===key)))
  cases.forEach((holder,i)=>holder.hidden=key!=='all'&&groups[i]!==key)
  grid.hidden=key==='web3';teams.hidden=!['all','web3'].includes(key)
  one('#projects .text-links').hidden=key!=='all'
 }
 bar.hidden=false;bar.addEventListener('click',e=>{const k=e.target.closest('[data-show]')?.dataset.show;if(k)filter(k)})
 function restore(){if(location.hash==='#team-projects'&&teams.hidden){filter('web3');teams.scrollIntoView()}}
 addEventListener('hashchange',restore);restore()
 // Restore direct navigation to the workshop after it has been populated.
 if(location.hash==='#workbench'&&scrollY<5)requestAnimationFrame(()=>one('#workbench').scrollIntoView({behavior:'instant'}))
})()
