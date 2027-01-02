// A two-take directing exercise. Everything here is scripted, including the comments.
;(()=>{
 const desk=document.getElementById('workbench')
 if(!desk)return
 const en=document.documentElement.lang==='en'
 const t=(zh,english)=>en?english:zh
 const scenes=[
  {
   name:t('开会','Meetings'),
   prompt:t('请从以下两版会议记录里分别提取任务、截止时间、负责人和对应原话，做成对照表。没写明的填“待确认”，不要猜。\n\n第一版：周五前交初稿。\n第二版：周五前交初稿，小林来写。','Compare these two meeting notes in a table. List task, deadline, owner and the exact words for each version. Mark anything missing “unconfirmed”. Don’t guess.\n\nTake 1 — Draft due Friday.\nTake 2 — Draft due Friday. Lin will write it.'),
   comments:[
    [t('咖啡还没泡好呢，AI 就写完啦！','That was faster than making my coffee!'),t('快是挺快。要是我，会接着问他，写完还得自己改多久？','That’s praise. Ask what still takes time after the meeting.')],
    [t('AI 写了三页纪要，散会还得挨个问谁来干。','Three pages of AI notes. I still have to ask who’s doing what.')],
    [t('求推荐一款好用的 AI！','Which AI app should I try?'),t('他想找工具。先问他，上次用 AI 做什么时卡住了？','They’re looking for a tool. Ask which task tripped them up last time.')]
   ],
   clue:t('挨个问谁来干','ask who’s doing what'),
   angles:[
    [t('三页纪要，怎么连个负责人都找不到？','Three pages of notes. Who owns the task?')],
    [t('今年最值得试的五款会议助手','Five AI meeting apps to try this year'),t('换工具不一定管用。拍完这条，观众能找到负责人吗？','A new app might not help. Will viewers know who owns each task?')]
   ],
   shots:[
    t('镜头对准一句话，「周五前交初稿」。','Circle “Draft due Friday” in a sample transcript.'),
    t('让 AI 列任务、负责人和原话。缺负责人就写「待确认」。','Ask AI for each task, owner and exact quote. Mark missing owners “unconfirmed”.'),
    t('补一句「小林来写」，再跑一遍，看表里哪一格变了。','Add “Lin will write it.” Run it again and check which cell changed.')
   ]
  },
  {
   name:t('拼单','Tea orders'),
   prompt:t('把这段聊天整理成订单。每人只要一杯，改口味时保留最后一次选择。列出昵称、饮品和对应原话，最后核对总杯数。\n\n小夏：珍珠奶茶\n阿东：抹茶拿铁\n小顾：乌龙奶茶\n小夏：我的改成柠檬茶','Turn this chat into an order for one drink per person. If someone changes their mind, keep only the last choice. List name, drink and exact quote. Check the total.\n\nSam — Bubble tea\nLee — Matcha latte\nKai — Oolong tea\nSam — Change mine to lemon tea'),
   comments:[
    [t('打工人少不了一杯奶茶。','I run on bubble tea.'),t('我也爱喝。再问一句，点奶茶最烦哪一步？','Me too. Ask which part of ordering is the biggest hassle.')],
    [t('要是有个自动点单的机器人就好了！','I wish a bot could order tea for us!'),t('这是个点子。先弄清他哪次点错了，怎么错的。','That’s an idea. Find out what actually went wrong last time.')],
    [t('我把群聊抄进表格，改了三次还多订了一杯。','I copied the chat into a sheet. Three edits later, I still ordered an extra tea.')]
   ],
   clue:t('改了三次还多订了一杯','I still ordered an extra tea'),
   angles:[
    [t('教你用 AI 搞定办公室所有杂事','Automate all your office chores with AI'),t('范围太大。哪一件事能用一段群聊当场验证？','That’s broad. What could you test with just one chat?')],
    [t('三个人点奶茶，表格里怎么有四杯？','Three people, four teas. Where’s the extra cup from?')]
   ],
   shots:[
    t('写三条点单消息，再让一个人把奶茶改成柠檬茶。','Write three orders. Have one person switch to lemon tea.'),
    t('让 AI 合并同一个人的改单，保留最后一次选择和原话。','Ask AI to merge changes by person and quote their final order.'),
    t('把聊天和表格并排放。数一数，改口味有没有多算一杯？','Show the chat beside the sheet. Check that the change didn’t add a cup.')
   ]
  }
 ]
 // The two film spools share a single drawing, but turn independently.
 const reel=(x,y)=>'<g transform="translate('+x+' '+y+')"><circle cy="5" r="29" fill="#132642"/><circle r="29" fill="url(#wb-steel)"/><circle r="26" fill="#35476b"/><g class="wb-spin"><circle r="23" fill="url(#wb-steel)"/>'+[0,72,144,216,288].map(a=>'<circle transform="rotate('+a+')" cy="-14" r="6.1" fill="#243653" stroke="#fef4d7" stroke-width=".8"/>').join('')+'<circle r="5" fill="#273b59"/><circle r="2.5" fill="#e2ecfa"/></g></g>'
 const camera='<svg aria-hidden="true" viewBox="0 0 238 166" class="wb-camera">'+
 '<defs><linearGradient id="wb-steel" x2="0.45" y2="1"><stop stop-color="#fff9e8"/><stop offset=".48" stop-color="#f5d7b4"/><stop offset="1" stop-color="#bd937b"/></linearGradient><linearGradient id="wb-case" x2="0.15" y2="1"><stop stop-color="#ffce63"/><stop offset=".45" stop-color="#ff9b30"/><stop offset="1" stop-color="#f16c24"/></linearGradient><linearGradient id="wb-lens" x2="0" y2="1"><stop stop-color="#89a5cb"/><stop offset=".45" stop-color="#324d73"/><stop offset="1" stop-color="#142540"/></linearGradient><linearGradient id="wb-glass" x2="0.8" y2="1"><stop stop-color="#7feff1"/><stop offset=".38" stop-color="#365598"/><stop offset=".87" stop-color="#081f43"/><stop offset="1" stop-color="#5682bb"/></linearGradient></defs>'+
 '<g fill="none" stroke="#ffdd78" stroke-width="4" stroke-linecap="round"><path d="M36 67 17 59M45 53l-9-13M206 64l12-14M212 76l18-6"/></g><path fill="#ffe396" d="m183 13 3 11 10 3-10 3-3 12-3-12-11-3 11-3zM38 128l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/>'+
 '<g transform="rotate(-6 115 102)"><rect x="85" y="120" width="38" height="38" rx="10" fill="#10233b"/><path fill="url(#wb-lens)" d="M45 79H28q-7 0-7 9v10q0 7 7 7h17z"/><rect x="31" y="80" width="10" height="25" fill="#d2b79b"/>'+
 reel(75,44)+reel(135,44)+
 '<rect x="49" y="66" width="122" height="74" fill="#9e4431" rx="15"/><rect x="43" y="62" width="120" height="73" fill="url(#wb-case)" rx="15"/><path stroke="#ffdc89" stroke-linecap="round" stroke-width="4" fill="none" d="M51 79q0-11 12-11h82"/>'+
 '<rect x="59" y="83" width="65" height="34" rx="13" fill="#ba4e23"/><rect x="59" y="85" width="65" height="34" rx="13" fill="#1b3053"/><g stroke="#7bfee4" stroke-width="5" stroke-linecap="round" fill="none"><path d="M75 98v6m32-6v6"/><path d="M86 104q5 7 10 0" stroke-width="2.8"/></g>'+
 '<circle cx="141" cy="80" r="6" fill="#a3472b"/><circle class="wb-rec" cx="141" cy="79" r="4.5" fill="#ffefd5"/><g stroke="#9d4628" stroke-width="3" stroke-linecap="round"><path d="M136 101h9m-9 7h9m-9 7h9"/></g>'+
 '<path fill="url(#wb-lens)" d="M159 86h13l31-15v61l-31-14h-13Z"/><path fill="url(#wb-steel)" d="M164 86h6v32h-6z"/><ellipse cx="203" cy="101.5" rx="12" ry="31" fill="url(#wb-steel)"/><ellipse cx="205" cy="101.5" rx="9" ry="26" fill="#0e203c"/><ellipse cx="206" cy="101.5" rx="6" ry="21" fill="url(#wb-glass)"/><ellipse cx="206" cy="91" rx="2" ry="5" fill="#fbfefd"/></g></svg>'
 const repeat='<svg width="17" height="17" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/></svg>'
 desk.innerHTML='<div class="wb-table"><button type="button" class="wb-intro" aria-labelledby="wb-title wb-swap" aria-describedby="wb-caption">'+camera+'<span><span id="wb-title">'+t('今天，你当导演','You’re the director')+'</span><span id="wb-caption">'+t('模拟评论 · 离线选题练习','Sample comments · Offline exercise')+'</span><span id="wb-swap" class="wb-swap">'+repeat+t('换个场景','Switch scene')+'</span></span></button><div class="wb-paper"><div class="wb-content"></div></div></div>'
 const content=desk.querySelector('.wb-content'),swap=desk.querySelector('.wb-intro')
 let round=0, step=0
 function render(focus=false){
  const scene=scenes[round],topic=scene.angles.find(a=>!a[1])[0],comment=scene.comments.find(a=>!a[1])[0]
  const question=[
   t('你会把哪条评论拍成视频？','Which comment would you film?'),
   t('第一句，怎么开口？','What’s your opening line?'),
   t('你的分镜单','Your shot list')
  ][step]
  const subtitle=[
   t('要是你拿着话筒，哪句话让你想再追问一句？','Pick the one that tells you what they tried and where it failed.'),
   t('圈出「','The sticking point was “')+'<mark>'+scene.clue+'</mark>'+t('」。哪句开场能接住这个问题？','”. Choose a line you can demonstrate.'),
   '<mark>'+topic+'</mark>'
  ][step]
  const actions='<button type="button" class="wb-reset">'+repeat+t('重拍','Retake')+'</button>'
  const top='<div class="wb-top"><span>'+scene.name+'  /  '+[t('选评论','Pick a comment'),t('定开场','Pick an opening'),t('开拍！','Action!')][step]+'</span>'+(step?actions:'<span class="wb-index">1 / 2</span>')+'</div>'
  const head='<h3 tabindex="-1" aria-describedby="wb-brief">'+question+'</h3><p id="wb-brief">'+subtitle+'</p>'
  const choices=step===0?scene.comments:scene.angles
  const body=step===2?'<ol>'+scene.shots.map(line=>'<li>'+line+'</li>').join('')+'</ol><div class="wb-links"><button type="button" class="wb-copy" aria-controls="wb-prompt">'+t('复制示例提问','Copy sample prompt')+'</button><a class="wb-link" href="douyin-ai-demand-radar.html">'+t('探索需求雷达','Demand radar')+' <span aria-hidden="true">↗</span></a></div><div class="wb-status" role="status"></div><textarea hidden id="wb-prompt" rows="6" aria-label="'+t('示例提问','Sample prompt')+'" readonly></textarea>':
   '<div class="wb-options">'+choices.map(([line],i)=>'<button class="wb-choice" type="button"><span aria-hidden="true">'+String.fromCharCode(65+i)+'</span><span>'+line+'</span></button>').join('')+'</div><div class="wb-tip" role="status" aria-live="polite"></div>'
  content.innerHTML=top+head+body
  if(step===1)content.querySelector('mark').title=comment
  if(step===2){
   const copy=content.querySelector('.wb-copy'),field=content.querySelector('#wb-prompt'),status=content.querySelector('.wb-status')
   field.value=scene.prompt
   copy.onclick=async()=>{
    let copied=false
    try{await navigator.clipboard.writeText(field.value);copied=true}catch{}
    if(!field.isConnected)return
    field.hidden=false
    status.textContent=copied?t('已复制。把这段话贴进 AI 对话框试试。','Copied. Try this prompt in your AI chat.'):t('请手动复制下方的示例。','Select and copy the prompt below.')
    if(!copied){field.focus({preventScroll:true});field.select()}
    if(field.getBoundingClientRect().bottom>innerHeight-12)field.scrollIntoView({block:'nearest',behavior:'instant'})
   }
  }
  if(step)content.querySelector('.wb-reset').onclick=()=>{step=0;render(true)}
  const buttons=content.querySelectorAll('.wb-choice')
  buttons.forEach((button,i)=>button.onclick=()=>{
   if(!choices[i][1]){step++;render(true);return}
   buttons.forEach(el=>{el.classList.toggle('is-tried',button===el);el.removeAttribute('aria-describedby')})
   const tip=content.querySelector('.wb-tip')
   tip.id='wb-note'
   tip.textContent=choices[i][1]
   button.setAttribute('aria-describedby','wb-note')
   if(tip.getBoundingClientRect().bottom>innerHeight-12)tip.scrollIntoView({block:'nearest',behavior:'instant'})
  })
  if(focus){
   content.querySelector('h3').focus({preventScroll:true})
   const r=content.getBoundingClientRect()
   if(r.top<96||r.bottom>innerHeight-12)content.scrollIntoView({block:'start',behavior:'instant'})
   if(!document.body.classList.contains('paused')&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    content.animate?.([{opacity:.62,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-out'})
    for(const reel of desk.querySelectorAll('.wb-spin'))reel.animate?.([{transform:'rotate(0deg)'},{transform:'rotate(225deg)'}],{duration:690,easing:'ease-out'})
   }
  }
 }
 swap.onclick=()=>{round=(round+1)%scenes.length;step=0;render(true)}
 render()
})()
