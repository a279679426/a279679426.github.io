// Text and links are separate. Only link to locally generated public paths.
;(()=>{
 const en=document.documentElement.lang==='en'
 const t=(z,e)=>en?e:z
 const production=location.origin==='https://a279679426.github.io'
 const endpoint=location.origin==='http://127.0.0.1:8786'?'/api/':'https://blake-buddy-chat.a279679426.workers.dev/api/'
 const event=(mode,event)=>{
  if(production)fetch(endpoint+'action',{method:'POST',credentials:'omit',redirect:'error',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode,event}),keepalive:true}).catch(()=>{})
 }
 async function run(mode,question,opts={}){
  const ctrl=new AbortController()
  const timer=setTimeout(()=>ctrl.abort(),27000)
  try{
   const response=await fetch(endpoint+'chat',{method:'POST',credentials:'omit',redirect:'error',signal:ctrl.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({mode,question,lang:t('zh','en'),history:[],...opts})})
   if(response.status===429){
    const wait=Math.max(1,Math.min(86400,+response.headers.get('Retry-After')||60))
    const msg=response.headers.get('X-Chat-Limit')==='daily'?t('今天的 AI 次数用完了，北京时间早上 8 点重置。','Daily limit reached. Resets at 00:00 UTC.'):t('AI 暂时限流，请稍后再试。','Rate limit reached. Please try again later.')
    throw Object.assign(new Error(msg),{wait})
   }
   if(!response.ok)throw Error()
   const data=await response.json()
   if(data.mode!==mode||typeof data.answer!=='string'||!data.answer.trim())throw Error()
   data.refs=(data.refs||[]).filter(([url])=>/^[\w-]+\.html(#[\w-]+)?$/.test(url)).slice(0,3)
   return data
  }catch(e){
   if(e.wait)throw e
   throw Error(t('暂时没连上 Agnes。请稍后再试。','Could not reach Agnes. Please try again later.'))
  }finally{clearTimeout(timer)}
 }
 window.studioAI={t,run,event}
})()
