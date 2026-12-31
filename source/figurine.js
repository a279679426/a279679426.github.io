import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {makeHead} from './sculpt.js'

// Small free-standing edition of the studio character. Feet are at y=0.
export function createView(canvas){
 if(!window.WebGL2RenderingContext)throw new Error('No WebGL')
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'})
 const h=Math.min(400,Math.max(160,Math.round(canvas.clientHeight*Math.max(2,devicePixelRatio)/5)*5))
 renderer.setSize(h*.8,h,false)
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1.2,1.2,1.5,-1.5,.1,24)
 cam.position.set(0,1.84,8);cam.lookAt(0,1.36,0)
 const pos=(g,o,x=0,y=0,z=0)=>{g.add(o);o.position.set(x,y,z);return o}
 const pivot=(g,...p)=>pos(g,new T.Group(),...p)
 scene.add(new T.HemisphereLight(0xfff9f5,0xffc2b0,1.64))
 pos(scene,new T.DirectionalLight(0xffeddf,2.21),-3,6,4)
 pos(scene,new T.DirectionalLight(0xd4e6ff,2.25),4,2,-3)
 const materials=new Map()
 function mesh(g,c,geo,x,y,z){
  if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,roughness:.74}))
  return pos(g,new T.Mesh(geo,materials.get(c)),x,y,z)
 }
 const sphere=new T.SphereGeometry(1,16,12)
 function oval(g,c,x,y,z,a,b=a,d=a){
  const o=mesh(g,c,sphere,x,y,z);o.scale.set(a,b,d)
  return o
 }
 function box(g,c,x,y,z,a,b,d,r){return mesh(g,c,new RoundedBoxGeometry(a,b,d,2,r),x,y,z)}
 function shaft(g,c,x,y,z,a,b,r=a){return mesh(g,c,new T.CylinderGeometry(a,r,b,20),x,y,z)}
 function thread(g,c,path,r){
  return mesh(g,c,new T.TubeGeometry(new T.CatmullRomCurve3(path.map(p=>new T.Vector3(...p))),16,r,6),0,0,0)
 }
 const figure=pivot(scene),body=pivot(figure,0,.65),head=pivot(body,0,1.203,.015),face=makeHead(true)
 face.scale.multiply(new T.Vector3(1.265,1.20,1.23))
 head.add(face)
 const jersey=0x252235,cuff=0x373348,orange=0xff9422,skin=0xf3ae88,white=0xfff5df
 oval(body,jersey,0,.36,0,.449,.444,.321)
 shaft(body,jersey,0,.216,0,.41,.33,.449).scale.z=.74
 shaft(body,cuff,0,.061,0,.446,.093,.431).scale.z=.711
 shaft(body,skin,0,.789,0,.207,.36)
 shaft(body,jersey,0,.733,0,.268,.156,.318).scale.z=.86
 for(let i=0;i<2;i++){
  const band=mesh(body,cuff,new T.TorusGeometry(.257+i*.023,.039,7,32),0,.786-i*.081,0)
  band.rotation.x=Math.PI/2;band.scale.y=.88
 }
 const arms=[],feet=[]
 for(const side of [-1,1]){
  const arm=pivot(body,side*.36,.547,0)
  arms.push(arm)
  oval(arm,jersey,0,-.171,0,.15,.289,.16)
  shaft(arm,cuff,0,-.376,0,.14,.118,.12)
  const hand=pivot(arm,0,-.486,.016)
  oval(hand,skin,0,-.043,.02,.108,.138,.112)
  oval(hand,skin,-side*.087,-.021,.081,.054,.075,.06)
  const leg=pivot(figure,side*.213,.66,0)
  feet.push(leg)
  shaft(leg,0x35405a,0,-.2,0,.187,.476,.154)
  shaft(leg,0x505c73,0,-.39,0,.173,.075)
  box(leg,0x283049,0,-.516,.058,.379,.234,.492,.101)
  box(leg,white,0,-.606,.081,.401,.107,.524,.052)
  box(leg,orange,0,-.495,.256,.209,.088,.099,.036)
  box(leg,white,0,-.505,.303,.139,.031,.019,.009)
 }
 // His street-interview camera hangs on its own pivot.
 thread(body,orange,[[-.26,.65,.164],[-.25,.474,.283],[-.194,.339,.342],[.16,.339,.342],[.253,.474,.283],[.26,.65,.164]],.021)
 const camera=pivot(body,0,.274,.351)
 box(camera,0x101423,0,0,0,.49,.318,.17,.041)
 box(camera,0xe1c7aa,0,.112,.006,.484,.075,.165,.025)
 box(camera,0x232632,.02,.16,0,.177,.097,.159,.025)
 box(camera,orange,-.143,.158,0,.084,.037,.085,.015)
 for(const [c,r,z] of [[0xffaa54,.134,.099],[0x151727,.112,.131],[0x345887,.081,.157],[0x161a29,.057,.169]]){
  shaft(camera,c,.021,0,z,r,.048).rotation.x=Math.PI/2
 }
 oval(camera,white,-.01,.03,.201,.018)
 const shadow=pos(scene,new T.Mesh(new T.PlaneGeometry(1.64,.47),new T.ShaderMaterial({
  vertexShader:'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 v;uniform float amount;void main(){gl_FragColor=vec4(.143,.078,.045,amount*exp(-18.*dot(v,v)));}',
  uniforms:{amount:{value:.29}},transparent:true,depthWrite:false
 })),0,.018,0)
 const {sin,PI}=Math
 return {pose({time:t,action,progress:p,lookX:x,lookY:y,dragging,tilt,still}){
  const pulse=sin(PI*p),ease=p*p*(3-2*p)
  const hi=action==='wave'?Math.min(1,5*p,5-5*p):0
  const spin=action==='spin'?ease*PI*2:0
  const nap=action==='sleep'?ease:0
  const flying=dragging&&!still?1:0
  const lift=action==='jump'?.207*(4*p*(1-p)):action==='spin'?.107*pulse:0
  const bounce=action==='land'?sin(PI*3*p)*(1-p):0
  const breath=still?0:.017*sin(2.9*t)
  const sway=sin(16*t)*flying
  shadow.material.uniforms.amount.value=.29-lift*.73-.21*flying
  figure.rotation.set(0,-.19+x*.16+spin,-tilt*.22)
  figure.position.y=lift+.04*flying
  figure.scale.y=1-.045*bounce-.025*nap-lift*.328-(action==='spin'?.029*pulse:0)
  body.position.y=.65+breath-.019*nap
  body.rotation.z=.062*hi+.033*tilt
  head.rotation.set(-.063+.183*y+.29*nap+.023*sin(2.3*t),.088+x*.385,-.04-.102*hi+.145*nap+.14*tilt)
  face.blink(nap>.36||(!still&&(t+.53)%4.13<.147))
  arms.forEach((arm,i)=>{
   const s=i?1:-1
   arm.rotation.set(-.15-.44*flying-.78*nap,s*.13+(i?0:.105*hi),s*(.265+(i?0:hi*(1.63+.25*sin(p*PI*7)))+lift*6.3+.64*flying+.19*sway*s+.22*bounce))
   feet[i].rotation.set(s*(lift*2+sway*.36),s*.1,s*(.086+lift+.11*flying))
  })
  camera.rotation.z=-.09+.136*sin(10*t)*flying+.22*tilt+.14*hi
  renderer.render(scene,cam)
 }}
}
