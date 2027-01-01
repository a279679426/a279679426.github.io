;document.addEventListener('DOMContentLoaded',()=>{
 const find=document.getElementById('q')
 const en=document.documentElement.lang==='en'
 const t=(z,e)=>en?e:z
 const search=find||document.querySelector('.finder input')
 const random=document.querySelector('.robot-pick,.shuffle-note')
 if(!search||!random)return
 const actions=document.querySelector('.entry-actions')
 actions.append(random)
 if(find)random.lastChild.textContent=t('随机看一个','Random pick')
 const empty=document.querySelector('#empty,#nothing')
 const ask=actions.querySelector('a').cloneNode(true)
 ask.classList.add('handoff')
 ask.lastChild.textContent=t('带着问题去实验室','Try this in the lab')
 empty.append(ask)
 const query=()=>search.value.trim().slice(0,600)
 function refresh(){
  ask.hidden=!query()
  actions.querySelector('a').lastChild.textContent=query()?t('带到实验室','Open in lab'):find?t('按需求找项目','Match my needs'):t('向笔记提问','Ask my notes')
 }
 search.addEventListener('input',refresh)
 new MutationObserver(refresh).observe(empty,{attributes:true,attributeFilter:['hidden']})
 document.addEventListener('click',()=>queueMicrotask(refresh))
 refresh()
 for(const link of [ask,actions.querySelector('a')]){
  link.addEventListener('click',e=>{
   const q=query()
   if(!q||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button)return
   try{
    sessionStorage.setItem('blake.trial.fromSearch',JSON.stringify([find?'find':'library',q,Date.now()]))
    e.preventDefault();location.assign(link.getAttribute('href')+'#from-search')
   }catch{}
  })
 }
},{once:true})
