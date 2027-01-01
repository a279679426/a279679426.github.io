;(()=>{
 const {t,run,event}=studioAI
 const $=s=>document.querySelector(s), mode=document.body.dataset.tool
 const menu=$('.toolmenu button')
 function expand(v){menu.setAttribute('aria-expanded',v)}
 menu.onclick=()=>expand(menu.getAttribute('aria-expanded')!=='true')
 document.addEventListener('click',e=>{if(!e.target.closest('.toolmenu'))expand(false)})
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){expand(false);menu.focus()}})
 const form=$('#trial'),input=$('#idea'),go=$('#go'),paper=$('#paper'),status=$('#status'),answer=$('#answer'),refs=$('#refs'),copy=$('#copy'),kind=$('#kind')
 const goLabel=go.firstChild.textContent,sampleLabel=kind.textContent,copyLabel=copy.textContent
 const interview=mode==='interview', turns=[],people=t(['武康路 · 电商运营','徐汇滨江 · 咖啡店主','静安寺 · 招聘专员'],['Wukang Rd · Online retail','West Bund · Café owner','Jing’an · Recruiter'])
 const prompts=[input.placeholder,t('能带我走一遍当时的步骤吗？','Could you walk me through the steps?'),t('如果只能改一步，你最希望改哪里？','If you could change one step, which one?')]
 let person=Math.floor(Math.random()*3),busy=false,until=0,timer,clipboard=''
 function update(){
  const done=turns.length===3
  const wait=Math.ceil((until-Date.now())/1000)
  $('#chars').textContent=input.value.length+' / 600'
  for(const el of form.elements)el.disabled=busy
  go.disabled=busy||wait>0||done
  input.disabled=$('#sample').disabled=done||busy
  input.hidden=$('#sample').hidden=$('#chars').hidden=go.hidden=done
  $('#clear').textContent=done?t('再采访一次','Start over'):t('清空','Clear')
  input.placeholder=prompts[turns.length]||t('采访结束，换一位路人再试。','Done! Try another guest.')
  go.firstChild.textContent=busy?t('正在生成…','Working…'):done?t('采访完成','Interview complete'):wait>0?t(wait+' 秒后可重试','Retry in '+wait+'s'):goLabel
  if(interview){
   $('#person').hidden=false
   $('#person b').textContent=people[person]+' · '+Math.min(3,turns.length+1)+'/3'
  }
  clearTimeout(timer)
  if(wait>0)timer=setTimeout(update,1000)
 }
 function reset(){
  input.setCustomValidity('');turns.length=0;input.value='';clipboard=''
  $('#turns').replaceChildren();status.textContent=answer.textContent=''
  $('#actions').hidden=answer.hidden=$('#manual').hidden=true
  $('#manual').value='';refs.replaceChildren();kind.textContent=sampleLabel
  $('#example').hidden=false
  update()
 }
 function reveal(el){
  el.focus({preventScroll:true})
  if(innerWidth<=760||el.getBoundingClientRect().top<0)el.scrollIntoView({block:'start'})
 }
 $('#sample').onclick=()=>{input.value=input.placeholder;input.focus();update()}
 $('#change').onclick=()=>{person=(person+1)%people.length;reset()}
 $('#clear').onclick=()=>{reset();input.focus()}
 input.oninput=()=>{input.setCustomValidity('');update()}
 form.onsubmit=async e=>{
  e.preventDefault()
  const question=input.value.trim()
  if(!question){input.setCustomValidity(t('请先写一句话，或点「填入示例」。','Write a question or use the example.'));input.reportValidity();return}
  if(busy||go.disabled)return
  busy=true;update()
  paper.classList.remove('printed');paper.classList.add('busy')
  $('#actions').hidden=answer.hidden=$('#example').hidden=$('#manual').hidden=true
  refs.replaceChildren();copy.textContent=copyLabel
  kind.textContent=interview?people[person]:'Agnes 3.0 Flash'
  status.textContent=interview?t('路人正在想…','Thinking…'):t('正在为你整理…','Putting it together…')
  reveal(paper)
  try{
   const data=await run(mode,question,interview?{person,history:turns.map(([q,a])=>[q,a.slice(0,900)])}:{})
   status.textContent=''
   if(interview){
    turns.push([question,data.answer])
    input.value=''
    if(turns.length<3){
     for(const [label,line] of [[t('我','Me'),question],[t('路人','Guest'),data.answer]]){
      const p=document.createElement('p');p.textContent=label+' · '+line;$('#turns').append(p)
     }
     kind.textContent=t('采访进行中','Interview in progress')
     status.textContent=t('回答已写进采访记录。再问一句，第三问后这里会打印复盘。','Answer added to the transcript. After three questions your review appears here.')
     return
    }
    const p=document.createElement('p');p.textContent=t('我','Me')+' · '+question;$('#turns').append(p)
    kind.textContent=t('第三问与复盘','Final answer & review')
   }
   answer.textContent=data.answer;answer.hidden=false
   clipboard=interview?turns.map(([q,a])=>q+'\n'+a).join('\n\n'):data.answer
   data.refs.forEach(([href,title],i)=>{
    const a=document.createElement('a')
    a.href=href;a.textContent='['+(i+1)+'] '+title+' ↗'
    refs.append(a);clipboard+='\n['+(i+1)+'] '+title+' '+a.href
   })
   $('#actions').hidden=false
   paper.classList.add('printed')
   if(interview)requestAnimationFrame(()=>reveal(paper))
  }catch(err){
   kind.textContent=t('输入已保留','Input kept')
   status.textContent=err.message+' '+t('下方可查看离线示例。','See the offline example below.')
   $('#example').hidden=false
   if(err.wait)until=Date.now()+err.wait*1000
   const link=document.createElement('a')
   const notes=['interview','library','fde'].includes(mode)
   link.href=notes?'library.html':'projects.html'
   link.textContent=notes?t('手动查经验 ↗','Browse notes ↗'):t('手动查项目 ↗','Browse projects ↗')
   refs.append(link)
  }finally{
   busy=false;paper.classList.remove('busy');update()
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
 const dialog=$('#qr')
 $('#wx').onclick=()=>{dialog.showModal();event(mode,'wechat')}
 $('#qr button').onclick=()=>dialog.close()
 form.addEventListener('click',()=>input.setCustomValidity(''),true)
 update()
})()
