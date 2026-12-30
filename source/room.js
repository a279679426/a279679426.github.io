// Blake's Shanghai studio. Original scene, inspired by David Heckhoff's portfolio https://david-hckh.com/
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const el=s=>document.querySelector(s),hero=el('.stage'),scanner=el('.person'),motion=matchMedia('(prefers-reduced-motion: reduce)')
let playing=!motion.matches, pause=el('#pause'),isEn=document.documentElement.lang==='en',running=false,t=0,last=0,before=0,px=0,py=0,mx=0,my=0,sc=0,frame
const white=0xfff9ef,wood=0xcb9360,black=0x1d2336,blue=0x243965,orange=0xff812d,skin=0xffc19b
const mats=new Map(),geo=new Map()
function material(m){if(m.isMaterial)return m;if(!mats.has(m))mats.set(m,new T.MeshStandardMaterial({color:m,roughness:.71}));return mats.get(m)}
function add(g,o,x=0,y=0,z=0){g.add(o);o.position.set(x,y,z);return o}
function group(g,...coords){return add(g,new T.Group(),...coords)}
function shape(g,geometry,m,...coords){let v=add(g,new T.Mesh(geometry,material(m)),...coords);v.castShadow=v.receiveShadow=true;return v}
function box(g,m,x,y,z,w,h,d,r=.05){let k=[w,h,d,r].join('-');if(!geo.has(k))geo.set(k,r?new RoundedBoxGeometry(w,h,d,2,Math.min(w/2,h/2,d/2,r)):new T.BoxGeometry(w,h,d));return shape(g,geo.get(k),m,x,y,z)}
const sphere=new T.SphereGeometry(1,24,16)
function ball(g,m,x,y,z,w,h=w,d=w){const o=shape(g,sphere,m,x,y,z);o.scale.set(w,h,d);return o}
function cyl(g,m,x,y,z,r,h,b=r){return shape(g,new T.CylinderGeometry(r,b,h,32),m,x,y,z)}
function line(g,m,a,b,r){const u=new T.Vector3(...a),v=new T.Vector3(...b),dir=v.clone().sub(u),o=shape(g,new T.CapsuleGeometry(r,dir.length(),6,16),m,...u.lerp(v,.5).toArray());o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());return o}
function texture(w,h,draw){const a=document.createElement('canvas');a.width=w;a.height=h;let c=a.getContext('2d');draw(c,w,h);const map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map}
function art(g,x,y,z,w,h,draw){const map=texture(600,Math.round(600*h/w),draw);let o=shape(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true}),x,y,z);o.castShadow=false;return o}
const smudge=texture(128,128,c=>{let s=c.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,'#381400b0');s.addColorStop(.56,'#42180047');s.addColorStop(1,'#34190000');c.fillStyle=s;c.fillRect(0,0,128,128)})
function shade(g,x,y,z,w,d,opacity=.38){let o=shape(g,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:smudge,transparent:true,depthWrite:false,opacity}),x,y,z);o.rotation.x=-Math.PI/2;o.castShadow=o.receiveShadow=false;return o}
function scene(){const s=new T.Scene();s.add(new T.HemisphereLight(0xfff8ff,0xffddce,1.76))
const sun=add(s,new T.DirectionalLight(0xfff7df,2.16),4,8,4);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);const c=sun.shadow.camera;Object.assign(c,{top:5,bottom:-5,left:-6,right:6,near:1,far:22});sun.shadow.normalBias=.023;sun.shadow.bias=-.00024;sun.shadow.radius=5
add(s,new T.DirectionalLight(0xc6dfff,1.04),-5,3,-3);return s}
const room=scene(),lab=scene(),eyes=[]
// A single sculpt for both poses. X is the ear-to-ear axis, +Z faces the visitor.
const tau=2*Math.PI
const cloth=0x171923,obsidian=0x12121c,earTone=0xe39372
const gold=new T.MeshStandardMaterial({color:0xd19338,metalness:.34,roughness:.29})
const champagne=new T.MeshStandardMaterial({color:0xffdc90,metalness:.16,roughness:.32})
const rimGlass=new T.MeshStandardMaterial({color:0xfff5df,transparent:true,opacity:.75,roughness:.19})
const clearLens=new T.MeshBasicMaterial({color:0xd2edff,transparent:true,opacity:.074,depthWrite:false,side:T.DoubleSide})
const profile=[
 [-.676,.007,.377,.365],[-.657,.121,.443,.175],[-.602,.209,.498,.017],
 [-.495,.338,.535,-.23],[-.399,.417,.543,-.35],[-.243,.487,.559,-.464],
 [-.12,.535,.578,-.527],[.003,.548,.569,-.565],[.132,.548,.578,-.603],
 [.289,.562,.576,-.617],[.438,.527,.532,-.564],[.551,.456,.46,-.477],
 [.65,.349,.349,-.382],[.729,.213,.21,-.259],[.759,.003,.002,-.008]
]
function section(y){
 let j=0
 while(j<profile.length-2&&profile[j+1][0]<y)j++
 const a=profile[j],b=profile[j+1],d=(y-a[0])/(b[0]-a[0])
 const prev=profile[Math.max(0,j-1)],next=profile[Math.min(profile.length-1,j+2)]
 return [1,2,3].map(k=>{
  const da=(b[k]-prev[k])/(b[0]-prev[0]),db=(next[k]-a[k])/(next[0]-a[0])
  return T.MathUtils.lerp(a[k],b[k],d*d*(3-2*d))+d*(1-d)*(b[0]-a[0])*((1-d)*da-d*db)
 })
}
const bellCurve=(a,b)=>Math.exp(-a*a-b*b)
function faceZ(x,y){
 const [w,front,back]=section(y)
 const flat=Math.sqrt(Math.max(0,1-(x/w)**2))
 const bridge=.053*bellCurve(x/.065,(y+.136)/.17)
 const nose=.081*bellCurve(x/.071,(y+.211)/.06)+.027*bellCurve((Math.abs(x)-.07)/.034,(y+.226)/.037)
 const cheeks=.022*bellCurve((Math.abs(x)-.294)/.141,(y+.153)/.13)
 const socket=-.012*bellCurve((Math.abs(x)-.226)/.145,(y-.025)/.057)
 const lips=.017*bellCurve(x/.154,(y+.372)/.044)
 return back*.45+front*.55+(front-back)*.45*(1.28*flat-.28*flat**3)+bridge+nose+cheeks+socket+lips
}
// Parametric patches share edge vertices. UVs can be replaced by projected skin coordinates.
function patch(nx,ny,point){
 const pos=[],uv=[],indices=[]
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
  const u=i/nx,v=j/ny,p=point(u,v)
  pos.push(p[0],p[1],p[2]);uv.push(p[3]??u,p[4]??v)
  const a=j*(nx+1)+i
  if(j<ny&&i<nx)indices.push(a,a+1,a+nx+1,a+1,a+nx+2,a+nx+1)
 }
 const geom=new T.BufferGeometry()
 geom.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geom.setIndex(indices);geom.computeVertexNormals()
 return geom
}
const faceMesh=patch(108,76,(u,v)=>{
 const th=(u-.5)*tau,y=-.676+1.435*v,[w,f,b]=section(y)
 const x=w*Math.sin(th),z=Math.cos(th)>=0?faceZ(x,y):b*.45+f*.55+(f-b)*.55*Math.cos(th)
 return [x,y,z,Math.cos(th)>0?.5+x/1.36:.01,.5+y/1.55]
})
function paint(c,path,color,stroke=0){
 let p=new Path2D(path)
 if(stroke){c.lineJoin=c.lineCap='round';c.strokeStyle=color;c.lineWidth=stroke;c.stroke(p)}
 else{c.fillStyle=color;c.fill(p)}
}
function ellipse(c,x,y,w,h,color){
 c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fill()
}
function soft(c,x,y,r,color){
 const grad=c.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,color);grad.addColorStop(1,color.slice(0,7)+'00')
 ellipse(c,x,y,r,r,grad)
}
const skinMap=texture(1024,1024,c=>{
 c.fillStyle='#ffc19b';c.fillRect(0,0,1024,1024)
 c.translate(512,512);c.scale(1024/1360,1024/1550)
 for(const sign of [-1,1]){
  c.save();c.scale(sign,1)
  soft(c,333,143,174,'#eb72594d')
  soft(c,232,-8,160,'#9c51322d')
  paint(c,'M67 -106 Q72 -150 230 -178 Q333 -190 406 -108 Q294 -146 231 -130 L84 -108Z','#2d2021')
  paint(c,'M85 -123 Q235 -199 355 -146','#34211d',12)
  paint(c,'M85 -108 Q190 -138 276 -133','#854a3d',5)
  paint(c,'M30 239 Q58 224 87 237','#a45239',7)
  c.restore()
 }
 soft(c,0,236,80,'#da5a4933')
 ellipse(c,-308,252,7,7,'#834a39')
 paint(c,'M-181 341 Q-24 393 175 329 Q100 394 34 408 Q-77 427 -181 341Z','#e2876e')
 paint(c,'M-178 340 Q-124 352 -39 342 L-8 351 L23 342 Q105 346 175 329 Q70 376 -24 369 Q-142 359 -178 340Z','#b45948')
 paint(c,'M-181 339 Q-44 383 175 328','#562721',14)
 ellipse(c,-176,341,10,10,'#502320');ellipse(c,172,329,10,10,'#502320')
 paint(c,'M-53 386 Q-1 396 53 380','#ffba97',7)
})
const complexion=new T.MeshStandardMaterial({map:skinMap,roughness:.84})
const eyesPaint=[-1,1].map(sign=>new T.MeshStandardMaterial({
 map:texture(384,216,(c,w,h)=>{
  c.translate(w/2,h/2);c.scale(sign,1)
  const almond='M-151 27 Q-107 -48 2 -52 Q107 -55 148 7 Q106 48 -8 53 Q-94 56 -151 27Z'
  paint(c,'M-148 6 Q-60 -104 117 -42','#874f40',7)
  paint(c,almond,'#fff9ed')
  c.save();c.clip(new Path2D(almond))
  ellipse(c,-18,0,65,65,'#231a1c')
  ellipse(c,-18,13,54,53,'#563125')
  ellipse(c,-18,37,45,20,'#935636')
  ellipse(c,-18,-4,38,43,'#140f19')
  paint(c,'M-150 28Q-54 -59 147 14L170 -65H-151Z','#32233754')
  ellipse(c,-18-21*sign,-21,13,13,'#fffefa')
  ellipse(c,-18+19*sign,21,5,5,'#ffe6b6')
  c.restore()
  paint(c,'M-160 42Q-136 -36 -50 -55 Q31 -92 121 -34 L163 6L137 10Q70 -43 4 -40 Q-105 -43 -160 42Z','#20161a')
  paint(c,'M-116 43Q35 70 127 17','#5d322b',6)
 }),transparent:true,depthWrite:false,roughness:.8,alphaTest:.02
}))
function tube(g,m,points,r,closed=false){
 const path=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)),closed)
 const mesh=shape(g,new T.TubeGeometry(path,points.length*3,r,7,closed),m)
 mesh.castShadow=false;return mesh
}
function spectacles(head,s){
 const x=s*.258,y=-.012
 const frame=group(head,x,y,.63)
 frame.rotation.y=s*.215
 const border=[[-.193,.082],[-.153,.111],[.115,.12],[.192,.111],[.207,.076],[.192,-.069],[.172,-.108],[.124,-.12],[-.116,-.115],[-.158,-.097],[-.176,-.052]]
 const outline=border.map(([x,y])=>[s*x,y,0])
 tube(frame,rimGlass,outline,.0067,true)
 const path=new T.Shape(border.map(([x,y])=>new T.Vector2(s*x,y)))
 const glass=shape(frame,new T.ShapeGeometry(path),clearLens);glass.name="lens"
 glass.renderOrder=2;glass.castShadow=false;glass.receiveShadow=false
 tube(frame,rimGlass,[[s*.126,.104,.005],[s*.162,.07,.005],[s*.178,.05,.005]],.006)
 box(frame,gold,s*.214,.042,0,.073,.043,.038,.01)
 ball(frame,champagne,s*.196,.045,.024,.015)
 box(frame,gold,-s*.188,.012,0,.044,.031,.027,.009)
 tube(head,gold,[[s*.503,.031,.578],[s*.556,.019,.426],[s*.57,.017,.182],[s*.573,.021,.007]],.014)
 tube(head,champagne,[[s*.493,.046,.578],[s*.552,.034,.423],[s*.56,.031,.294]],.006)
}
function portrait(head){
 shape(head,faceMesh,complexion)
 for(const s of [-1,1]){
  const ear=group(head,s*.54,-.108,-.012)
  ear.rotation.z=-s*.268
  ball(ear,skin,0,0,0,.092,.194,.097)
  ball(ear,earTone,s*.017,.004,.043,.073,.134,.063)
  ball(ear,skin,-s*.016,-.04,.082,.038,.052,.044)
  const eye=group(head,0,.002,0);eyes.push(eye)
  const panel=patch(18,12,(u,v)=>{
   const x=.229*s+(u-.5)*.415,y=(v-.5)*.219
   return [x,y,faceZ(x,y)+.007]
  })
  const iris=shape(eye,panel,eyesPaint[s>0?1:0]);iris.name="eyelid"
  iris.renderOrder=1;iris.castShadow=false;iris.receiveShadow=false
  spectacles(head,s)
 }
 tube(head,gold,[[-.075,.012,.677],[-.045,.039,.695],[0,.045,.706],[.045,.039,.695],[.075,.012,.677]],.009)
 coiffure(head)
}
// Swept, tapered locks with an off-centre part, layered over a close taper.
const locks=[]
function lock(a,b,c,d,width,depth,style=0){
 const spine=new T.CubicBezierCurve3(...[a,b,c,d].map(p=>new T.Vector3(...p)))
 const verts=[],colors=[],faces=[]
 const hue=new T.Color([0x161522,0x1b1a26,0x23202c,0x14131d,0x292430][style%5])
 const n=10,l=10
 let prev
 for(let i=0;i<=n;i++){
  const step=i/n,pt=spine.getPoint(step),tangent=spine.getTangent(step)
  const normal=pt.clone().sub(new T.Vector3(0,.12,-.055)).normalize()
  let across=new T.Vector3().crossVectors(normal,tangent).normalize()
  if(prev&&prev.dot(across)<0)across.negate()
  prev=across
  const out=new T.Vector3().crossVectors(tangent,across).normalize()
  const size=.007+Math.pow(Math.sin(.57+2.57159*step),.74)*(1-.38*step)
  for(let j=0;j<l;j++){
   const angle=j*tau/l
   const q=pt.clone().addScaledVector(across,Math.cos(angle)*size*width).addScaledVector(out,Math.sin(angle)*size*depth)
   verts.push(...q.toArray())
   const k=hue.clone().multiplyScalar((j===2?1.5:1)*(.85+.28*Math.sin(step*3)))
   colors.push(k.r,k.g,k.b)
   const x=l*i+j,y=l*i+(j+1)%l
   if(i<n)faces.push(x,y,x+l,x+l,y,y+l)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.setIndex(faces);geo.computeVertexNormals();locks.push(geo)
}
function createHair(){
 for(let i=0;i<21;i++){
  const angle=(i+1.8)*tau/24.5,s=Math.sin(angle),c=Math.cos(angle)
  if(c>.69)continue
  const end=.32*c+.024*Math.cos(i*32)
  lock([.105,.662,-.143],[.55*s,.889,.51*c],[.674*s,.415,.69*c],[.569*s,end,.539*c],.194,.115,i%4)
 }
 // Forelock breaks to Blake's left. Keep the brows clear.
 for(const [i,row] of [
  [.18,.77,.15,-.27,.86,.48,-.64,.57,.47,-.68,.39,.16],
  [.16,.78,.15,-.27,.88,.43,-.57,.589,.54,-.57,.206,.32],
  [.158,.79,.251,-.227,.844,.501,-.53,.514,.637,-.421,.265,.471],
  [.17,.769,.226,-.12,.856,.558,-.454,.622,.678,-.25,.254,.613],
  [.215,.79,.274,-.067,.738,.601,-.31,.598,.684,-.109,.271,.646],
  [.202,.755,.28,.034,.748,.616,-.228,.633,.708,-.004,.363,.681],
  [.128,.721,.365,.29,.712,.664,.17,.522,.641,.283,.32,.573],
  [.143,.752,.283,.421,.761,.572,.359,.485,.615,.405,.246,.494],
  [.136,.774,.214,.562,.805,.374,.473,.433,.556,.586,.252,.308],
  [.146,.711,.121,.541,.827,.386,.602,.562,.386,.689,.341,.129],
  [.169,.773,.162,.082,.961,.06,-.248,.944,.084,-.406,.815,.11],
  [.034,.749,.167,.052,.936,.12,.009,.952,.133,-.147,1.013,.216],
  [.14,.761,.239,.335,.882,.176,.358,.935,.103,.292,.963,.049],
  [.089,.778,.181,-.05,.895,.382,-.45,.886,.395,-.575,.753,.279],
  [.172,.743,.215,.451,.88,.247,.519,.765,.358,.632,.746,.279],
  [.08,.793,.194,-.18,.889,.556,-.41,.75,.541,-.598,.547,.484],
  [.207,.766,.283,.041,.87,.594,-.127,.651,.729,-.161,.533,.741],
  [.133,.745,.319,.231,.828,.61,.392,.621,.611,.383,.483,.629]
 ].entries()){
  const [a,b,c,d]=[0,3,6,9].map(k=>row.slice(k,k+3))
  lock(a,b,c,d,i<10?.148:.103,i<10?.086:.067,i%4)
  if(i<10){
   const dx=i%2?.068:-.052
   lock(a,[b[0]+dx,b[1]+.052,b[2]+.027],[c[0]+dx,c[1]+.029,c[2]+.045],[d[0]+dx,d[1]+.024,d[2]+.026],.044,.035,2)
  }
 }
 lock([.18,.68,.304],[-.135,.849,.565],[-.438,.691,.668],[-.447,.44,.615],.092,.048,1)
 lock([.026,.66,.42],[.228,.861,.513],[.338,.553,.658],[.183,.371,.655],.072,.062,2)
 lock([.21,.746,.273],[.064,.886,.512],[-.12,.69,.695],[-.012,.355,.661],.066,.046,2)
 lock([.09,.72,.24],[.255,.928,.501],[.438,.629,.629],[.624,.456,.415],.063,.056,1)
 for(let s of [-1,1])for(let i=0;i<6;i++){
  const y=.695-i*.068,z=.02+i*.047
  lock([.295*s,y+.046,z],[.5*s,y+.169,z+.058],[.599*s,y+.13,z+.065],[(.622+.032*Math.sin(i*2))*s,y-.024,z*.79],.113,.064,i%4)
 }
 const hairGeo=mergeGeometries(locks)
 for(const geo of locks)geo.dispose()
 return hairGeo
}
const hairGeometry=createHair()
const hairInk=new T.MeshStandardMaterial({vertexColors:true,roughness:.59,side:T.DoubleSide})
const scalp=patch(52,24,(u,v)=>{
 const a=(u-.5)*tau,x=Math.cos(a)
 const line=.064+.477*x-.059*Math.cos(a*4)
 const t=T.MathUtils.lerp(Math.asin((line-.164)/.734),Math.PI/2,v)
 return [.592*Math.sin(a)*Math.cos(t),.164+.734*Math.sin(t),.681*x*Math.cos(t)-.045]
})
function coiffure(head){
 shape(head,scalp,obsidian)
 const top=shape(head,hairGeometry,hairInk)
 top.receiveShadow=false
 for(const s of [-1,1])ball(head,obsidian,.537*s,.221,.139,.05,.232,.11).rotation.z=s*.086
}
const collarGeometry=patch(288,24,(u,v)=>{
 const t=tau*u,p=(v-.25)*tau
 const r=.283+.072*Math.cos(p)+(.004+.003*Math.cos(p))*Math.cos(48*t)
 return [Math.sin(t)*r,1.146+.148*Math.sign(Math.sin(p))*Math.abs(Math.sin(p))**.55-.045*Math.cos(t)+.014*Math.sin(t*2),r*.927*Math.cos(t)-.01]
})
const knit=new T.MeshStandardMaterial({color:0x22212b,roughness:.84})
const chestMesh=patch(60,30,(u,v)=>{
 const a=tau*u
 const r=.485+.105*v+.018*Math.cos(6.5*v)-.367*Math.pow(v,15)
 return [r*Math.sin(a),.052+1.079*v,r*(.69-.067*v)*Math.cos(a)]
})
function sweater(torso){
 shape(torso,chestMesh,cloth)
 ball(torso,cloth,0,.1,0,.521,.111,.368)
 cyl(torso,skin,0,1.282,0,.203,.43,.207)
 cyl(torso,cloth,0,1.094,0,.244,.209,.289).scale.z=.933
 shape(torso,collarGeometry,knit)
}

function figure(parent,seated){
 const g=group(parent),torso=group(g,0,1.35,0)
 const head=group(torso,0,1.951,0)
 sweater(torso);portrait(head)
 const hands=[]
 for(const s of [-1,1]){
 const arm=group(torso,s*.47,.85,0)
 if(seated){
 if(s===-1){
 line(arm,cloth,[0,0,0],[-.248,-.191,.098],.168)
 line(arm,cloth,[-.235,-.192,.099],[-.364,-.247,.176],.142)
 const hand=group(arm,-.355,-.24,.173);hands.push(hand)
 line(hand,cloth,[0,0,0],[0,.331,0],.148);cyl(hand,knit,0,.39,0,.121,.15,.138)
 const palm=group(hand,0,.562,0);ball(palm,skin,0,0,0,.144,.166,.101)
 hand.palm=palm
 }else{
 line(arm,cloth,[0,0,0],[.157,-.267,.133],.169)
 line(arm,cloth,[.157,-.256,.132],[.11,-.46,.392],.137)
 ball(arm,skin,.091,-.502,.532,.146,.117,.169)
 }
 line(g,black,[.236*s,1.469,.03],[.35*s,1.415,.782],.217)
 line(g,black,[.35*s,1.415,.785],[.36*s,.651,.89],.192)
 }else{
 line(arm,cloth,[0,0,0],[s*.156,-.29,.014],.172)
 line(arm,cloth,[s*.155,-.28,.016],[s*.183,-.718,.06],.145);cyl(arm,knit,s*.186,-.782,.066,.143,.167,.118)
 ball(arm,skin,s*.19,-.952,.078,.118,.152,.111)
 line(g,black,[.232*s,1.49,0],[.282*s,.374,.015],.216)
 }
 const x=s*(seated?.36:.282),z=seated?.92:.04
 cyl(g,white,x,seated?.61:.33,z,.165,.18)
 box(g,0x273553,x,seated?.48:.2,z+.062,.452,.287,.62,.136)
 box(g,white,x,seated?.379:.099,z+.083,.47,.133,.65,.063)
 box(g,orange,x,seated?.52:.24,z+.358,.239,.054,.036,.018)
 }
 return {g,torso,head,hands}
}
const office=group(room),coder=figure(office,true);coder.g.position.set(-.185,-.139,1.653);coder.g.rotation.y=Math.PI-.36
const study=group(office,0,0,-.18)
const floor=shape(office,new T.PlaneGeometry(20,20),new T.ShadowMaterial({opacity:.038}),0,-.025,0);floor.rotation.x=-Math.PI/2;floor.castShadow=false
for(let i=0;i<5;i++)box(office,[0xd97913,0xffcc4a,0xffa120,0xffcf5b,0xffb337][i],-.095,i*.014,1.41,7.15-i*.72,.07,5.09-i*.7,.033)
shade(office,0,.107,1.15,5.8,3.75,.49);shade(office,0,-.017,1.29,11,8.3,.36);shade(office,-.185,.111,1.653,2.54,2.32,.69)
for(const x of [-2.28,2.28])for(const z of [-.54,.64]){
 const leg=cyl(study,wood,x,.86,z,.107,1.65,.084);leg.rotation.z=-x*.031;shade(study,x,.116,z,.61,.59)
}
box(study,0xfff9f3,0,1.705,0,5.61,.226,1.927,.12)
for(const s of [-1,1]){
 const mon=group(study,s*1.123,2.736,-.389);mon.rotation.y=-s*.168;mon.rotation.x=-.078
 box(mon,0x464459,0,-.836,0,.79,.068,.48);box(mon,0x5a5971,0,-.552,-.083,.183,.59,.15)
 box(mon,0x3c3a50,0,0,0,2.149,1.353,.135,.07);box(mon,0x192536,0,0,.067,2.001,1.211,.018,.009)
 art(mon,0,0,.079,1.952,1.148,(c,w,h)=>{
 c.fillStyle='#182233';c.fillRect(0,0,w,h);c.fillStyle='#344157';c.fillRect(0,0,w,28)
 for(let i=0;i<3;i++){c.fillStyle=['#ef7153','#f8c860','#7fd8b2'][i];c.beginPath();c.arc(14+17*i,14,5,0,7);c.fill()}
 if(s>0){c.fillStyle='#253349';c.fillRect(0,29,97,h);for(let i=0;i<17;i++){
 c.fillStyle='#52657c';c.fillRect(10,42+i*18,40+(i*23)%38,5)
 let x=120+Math.floor(Math.abs(Math.sin(i*.62))*4)*19
 for(let j=0;j<2+i%3;j++){c.fillStyle=['#ff9165','#95c8ed','#61ccbc','#edcc68','#c095ee'][(i+j*2)%5];let len=18+((i*31+j*61)%84);c.fillRect(x,44+i*18,len,8);x+=len+8}
 }}else{
 c.fillStyle='#26364a';c.fillRect(0,28,132,h);for(let i=0;i<6;i++){c.fillStyle='#587286';c.fillRect(28,65+i*32,60+i%3*9,7)}
 c.font='bold 39px monospace';c.fillStyle='#64f5ce';c.fillText('>_',193,117)
 c.fillStyle='#f4f8fe';c.font='bold 34px monospace';c.fillText('Hello, Blake!',191,181)
 c.fillStyle='#ffae63';c.fillRect(196,225,191,14);c.fillStyle='#43546e';c.fillRect(387,225,140,14)
 }})
}
const key=group(study,-.135,1.865,.52)
box(key,0x8797b0,0,0,0,1.35,.08,.424)
for(let j=0;j<4;j++)for(let i=0;i<13;i++)box(key,i===0&&j===0?orange:0xf6f7ef,(i-6)*.098,.047,(j-1.5)*.097,.087,.04,.077,.009)
ball(study,0xd6deeb,.745,1.889,.62,.138,.072,.19)
const chair=group(office,-.185,0,1.653)
box(chair,white,0,1.116,.008,1.121,.197,1.065,.095)
box(chair,0xfff6ea,0,1.567,.483,1.172,.991,.181,.088).rotation.x=.093
cyl(chair,0x746c76,0,.638,0,.093,.79)
for(let i=0;i<5;i++){let s=group(chair);s.rotation.y=i*2*Math.PI/5;line(s,0x746c76,[0,.324,0],[0,.213,.625],.052);ball(s,0x353343,0,.178,.628,.092,.082,.066)}
// Layers of the miniature skyline are staggered in depth, like a carved shadow box.
const variable=[]
function pigment(day,night,lit=false){
 const m=lit?new T.MeshBasicMaterial():new T.MeshStandardMaterial({roughness:.74})
 m.color.set(day)
 variable.push({m,a:new T.Color(day),b:new T.Color(night)})
 return m
}
function tile(g,x,y,z,w,h,d,r,m){
 const path=new T.Shape(),a=-w/2,b=-h/2
 path.moveTo(a+r,b);path.lineTo(-a-r,b);path.quadraticCurveTo(-a,b,-a,b+r)
 path.lineTo(-a,-b-r);path.quadraticCurveTo(-a,-b,-a-r,-b)
 path.lineTo(a+r,-b);path.quadraticCurveTo(a,-b,a,-b-r)
 path.lineTo(a,b+r);path.quadraticCurveTo(a,b,a+r,b)
 return shape(g,new T.ExtrudeGeometry(path,{depth:d,bevelThickness:.024,bevelSize:.024,bevelSegments:3,curveSegments:8}),m,x,y,z)
}
const view=group(study,.42,4.52,-1.47)
const porcelain=pigment(0xfff7de,0xa5b5d9)
tile(view,0,0,-.24,4.73,2.18,.22,.38,0xd29a63)
tile(view,0,0,-.085,4.62,2.08,.18,.34,porcelain)
const sky=pigment(0x7ecff9,0x112b68,true)
const glass=tile(view,0,0,.096,4.37,1.83,.04,.246,sky)
glass.castShadow=false
const glowSun=pigment(0xffdb66,0xffefb8,true)
const sunOrb=ball(view,glowSun,-1.56,.421,.217,.318,.318,.092)
const lunar=group(view,-1.54,.388,.319)
for (const [x,y,r] of [[.095,.067,.053],[-.084,-.104,.037],[.141,-.081,.023]])ball(lunar,new T.MeshBasicMaterial({color:0xf9ce84}),x,y,0,r,r,.019)
const clouds=[]
const silver=pigment(0xfafcff,0x678fcb)
for(const [cx,cy,k] of [[-1.21,.205,.88],[.997,.457,.77],[-.78,.56,.48]]){
 const cloud=group(view,cx,cy,.287)
 cloud.scale.setScalar(k)
 for(const [x,y,r] of [[-.226,-.024,.128],[-.047,.026,.194],[.141,-.006,.155],[.281,-.042,.091]])ball(cloud,silver,x,y,0,r,r,.087)
 ball(cloud,silver,0,-.054,.013,.362,.086,.09)
 clouds.push([cloud,cx])
}
const stars=group(view),lit=new T.MeshBasicMaterial({color:0xfffac2})
for(const [x,y,s] of [[-1.89,.27,.032],[-1.03,.55,.06],[-.77,.37,.033],[.44,.47,.05],[1.635,.55,.042],[1.867,.32,.06],[-.109,.49,.029],[.532,.695,.022],[-.68,.726,.026],[-1.793,-.03,.022]]){
 ball(stars,lit,x,y,.236,s*.38,s,.013)
 ball(stars,lit,x,y,.236,s*.83,s*.33,.013)
}
const buildings=[pigment(0x4587b4,0x325398),pigment(0x569ec6,0x22397b),pigment(0x91c7dc,0x4274a8)]
const lamps=pigment(0xb3e2f6,0xffb557,true)
const neon=pigment(0x4070a2,0x64cfee,true)
const lights=group(view)
for(let i=0;i<16;i++){
 let h=.32+.35*(.5+.45*Math.cos(i*16)),x=i*.25-1.875
 box(view,buildings[(i*7)%3],x,h*.5-.89,.269,.234,h,.173,.022)
 for(let j=0;j<3;j++)if((i+j)%3!==2)box(lights,lamps,x,h-.98-j*.083,.36,.118,.027,.012,0)
}
// Oriental Pearl Tower, World Financial Center and twisting Shanghai Tower
const pearl=group(view,-.364,-.904,.479),red=pigment(0xe65756,0xff7f96,true)
const structure=pigment(0xf3f1df,0x8f97de)
for(let i of [-1,1])line(pearl,structure,[i*.198,0,0],[0,.673,0],.039)
cyl(pearl,structure,0,.66,0,.048,1.26,.073)
cyl(pearl,red,0,1.368,0,.012,.562,.023)
for(const [y,r] of [[.492,.171],[1.102,.113],[1.395,.055]]){
 ball(pearl,red,0,y,0,r,r,r)
 cyl(pearl,structure,0,y,0,r*1.015,.028)
}
const tower=group(view,1.128,-.899,.412)
for(let i=0;i<9;i++){
 const w=.327-.0135*i
 const floor=box(tower,buildings[0],0,.076+i*.142,0,w,.15,w*.72,.025)
 floor.rotation.y=i*.138
 if(i%2===0)box(tower,lamps,0,.114+i*.142,0,w+.009,.022,w*.72+.01,.009).rotation.y=i*.138
}
box(view,buildings[1],.598,-.397,.485,.304,.974,.2,.021)
box(view,neon,.598,-.054,.596,.197,.126,.018,.011)
box(view,buildings[1],1.53,-.474,.408,.219,.794,.196,.024)
box(view,buildings[2],1.53,-.037,.404,.142,.176,.157,.017)
box(view,0xeab574,0,-.981,.324,4.791,.149,.774,.072)
box(view,porcelain,0,-.911,.315,4.746,.054,.75,.024)
view.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=false}})
// The light spill follows the physical day/night switch.
const sunKey=room.children[1],rim=room.children[2],ambient=room.children[0]
const lamp=add(room,new T.PointLight(0xffbb6b,0,7,1.6),2.16,4.08,2.49)
const screenGlow=add(room,new T.PointLight(0x86baff,0,5,1.6),-1,3.12,.61)
function lighting(n){
 variable.forEach(({a,b,m})=>m.color.lerpColors(a,b,n))
 sunKey.intensity=2.06-1.51*n
 ambient.intensity=1.72-.87*n
 rim.intensity=1.16+1.68*n
 rim.color.set(0xc6dfff).lerp(cool,n)
 ambient.color.set(0xfff8ff).lerp(cool,n)
 lamp.intensity=n*6.2
 screenGlow.intensity=n*2.2
 stars.visible=lunar.visible=n>.6
 sunOrb.position.y=.433-.185*Math.sin(Math.PI*n)
}
const cool=new T.Color(0x8aa1ff)
// Bookshelf, cactus, coffee cup and kettlebell.
function cactus(g,x,y,z){cyl(g,white,x,y+.159,z,.21,.316,.143);line(g,0x62b96d,[x,y+.248,z],[x,y+.663,z],.101);line(g,0x8acd57,[x-.126,y+.437,z],[x-.177,y+.557,z],.069);line(g,0x8acd57,[x+.13,y+.405,z],[x+.15,y+.481,z],.063)}
box(study,0xe2b377,-2.83,4.04,-.73,1.41,.126,.573)
for(let i=0;i<4;i++)box(study,[blue,0x87badf,orange,0xf4ce57][i],-3.241+i*.154,4.446,-.71,.139,.66+.081*Math.sin(i*4),.362,.026)
cactus(study,-2.398,4.09,-.69)
cyl(study,orange,-2.219,2.02,.123,.167,.36,.161);cyl(study,0x5d3627,-2.219,2.201,.123,.144,.012)
shape(study,new T.TorusGeometry(.095,.031,9,30),orange,-2.397,2.013,.13)
const bell=group(study,2.071,1.83,.489);ball(bell,blue,0,.196,0,.236,.223,.221)
shape(bell,new T.TorusGeometry(.142,.048,10,32),blue,0,.394,0)
art(bell,.012,.201,.224,.245,.155,(c,w,h)=>{c.fillStyle='#fff';c.font='bold 334px monospace';c.fillText('16',80,303)})
// Potted plant and a pair of weights.
const plant=group(office,3.362,.01,.216)
cyl(plant,0xfaf2e9,0,.39,0,.508,.746,.365);cyl(plant,0xeed5bd,0,.65,0,.526,.138)
cyl(plant,0x623721,0,.767,0,.459,.015)
for(let i=0;i<11;i++){
 let s=group(plant,0,.706,0);s.rotation.y=i*2.399;let h=.78+.266*Math.sin(i*3.55)
 let o=ball(s,[0x85bf31,0x46974e,0xb9da41,0x93d34a][i%4],0,h,.278,.195,h,.114);o.rotation.x=.23+(i%4)*.218
}
shade(plant,0,.017,0,2,1.52)
const weight=group(office,-2.367,.353,1.834);weight.rotation.y=.418
line(weight,0xadb3c5,[-.452,0,0],[.452,0,0],.079)
for(let s of [-1,1]){cyl(weight,0x38394c,s*.356,0,0,.242,.281).rotation.z=1.57;cyl(weight,orange,s*.49,0,0,.167,.038).rotation.z=1.57}
shade(weight,0,-.248,0,1.74,.715,.64)
// Companion hovering next to the right monitor.
shade(study,2.071,1.823,.489,.68,.64,.61);shade(study,-2.219,1.823,.123,.64,.58,.48)
const bot=group(study,2.871,3.114,.022)
const ivory=0xfff9ed,teal=new T.MeshBasicMaterial({color:0x59fbe3})
const visor=0x132442
box(bot,ivory,0,.031,0,.846,.631,.562,.239)
box(bot,visor,0,.019,.189,.736,.484,.285,.141)
cyl(bot,orange,0,.433,0,.022,.23)
ball(bot,orange,0,.568,0,.086)
const wings=[],leds=[]
for(const s of [-1,1]){
 ball(bot,orange,.394*s,.042,0,.085,.138,.154)
 leds.push(ball(bot,teal,.147*s,.044,.337,.044,.081,.023))
 let fin=group(bot,.2*s,-.279,0)
 ball(fin,ivory,.084*s,-.052,.003,.092,.148,.086)
 wings.push(fin)
}
ball(bot,ivory,0,-.296,0,.229,.197,.19)
ball(bot,orange,0,-.37,.153,.046)
shape(bot,new T.TorusGeometry(.054,.011,8,25,1.95),teal,0,-.053,.337).rotation.z=-2.55
const lift=group(bot,0,-.553,0)
for(let i=0;i<2;i++)shape(lift,new T.TorusGeometry(.122-i*.038,.013,8,25),teal,0,-i*.068,0).rotation.x=1.57
const beacon=shade(study,2.531,1.832,.055,.74,.48)
const coffee=group(study,-2.219,2.201,.123)
const vapor=[]
for(let i=0;i<3;i++){
 const m=new T.MeshBasicMaterial({color:0xfffef2,transparent:true,opacity:.5,depthWrite:false})
 const cloud=ball(coffee,m,0,0,0,1)
 cloud.castShadow=false;vapor.push(cloud)
}
const fingers=group(coder.hands[0].palm,0,0,0)
for(let i=0;i<3;i++){
 const p=ball(fingers,skin,(i-1)*.077,.143-(i!==1?.028:0),.004,.043,.11,.048)
 p.rotation.z=(1-i)*.18
}
ball(fingers,skin,.115,.013,.012,.067,.079,.074)

// Scanning portrait
const stand=figure(lab,false)
const platform=group(lab,0,-.132,0)
cyl(platform,0x113784,0,0,0,1.27,.215)
const light=new T.MeshBasicMaterial({color:0x54efff})
for(const y of [.102,-.082])shape(platform,new T.TorusGeometry(1.247,.017,8,80),light,0,y,0).rotation.x=1.571
cyl(platform,new T.MeshBasicMaterial({color:0x126bbd}),0,.107,0,1.172,.021)
const scan={value:0}
const holo=new T.ShaderMaterial({uniforms:{scan},vertexShader:`
varying vec3 norm; varying vec3 view;varying float h;
void main(){vec4 world=modelMatrix*vec4(position,1.);h=world.y; norm=normalize(normalMatrix*normal);vec4 pos=viewMatrix*world;view=-pos.xyz;gl_Position=projectionMatrix*pos;}`,
fragmentShader:`varying vec3 norm;varying vec3 view;varying float h;uniform float scan;
void main(){if(h>scan)discard;float rim=pow(1.-abs(dot(normalize(norm),normalize(view))),2.2);float bands=.5+.5*sin(h*185.);gl_FragColor=vec4(mix(vec3(.025,.38,.76),vec3(.17,.99,1.),rim+.11*bands),.54+.44*rim+.07*bands);}`,transparent:true,depthWrite:false})
const duplicate=stand.g.clone(true)
duplicate.traverse(o=>{if(o.isMesh){if(o.name==="eyelid"||o.name==="lens")o.visible=false;o.material=holo;o.castShadow=false;o.receiveShadow=false}})
lab.add(duplicate)
const plane=new T.Plane(new T.Vector3(0,1,0),0)
const clipped=new Map()
stand.g.traverse(o=>{if(o.isMesh){if(!clipped.has(o.material)){let m=o.material.clone();m.clippingPlanes=[plane];clipped.set(o.material,m)}o.material=clipped.get(o.material)}})
const bar=shape(lab,new T.TorusGeometry(1.115,.016,8,64),light,0,0,0);bar.rotation.x=1.57

// Draw repeated static pieces like keycaps, landmark windows and leaves in batches.
// Moving parts and the scan figure keep their individual transforms.
function batch(root,ignore=[]){
 const sets=new Map()
 root.updateWorldMatrix(true,true)
 const inverse=root.matrixWorld.clone().invert()
 function collect(node){
  if(ignore.includes(node))return
  if(node.isMesh&&!node.material.transparent){
   const k=node.geometry.uuid+node.material.uuid+node.castShadow+node.receiveShadow
   if(!sets.has(k))sets.set(k,[])
   sets.get(k).push(node)
  }
  node.children.forEach(collect)
 }
 collect(root)
 for(const parts of sets.values()){
  if(parts.length<3)continue
  const o=parts[0],instances=new T.InstancedMesh(o.geometry,o.material,parts.length)
  instances.castShadow=o.castShadow;instances.receiveShadow=o.receiveShadow
  parts.forEach((item,index)=>{
   instances.setMatrixAt(index,new T.Matrix4().multiplyMatrices(inverse,item.matrixWorld))
   item.removeFromParent()
  })
  root.add(instances)
 }
}
batch(office,[...clouds.map(([obj])=>obj),stars,lunar,sunOrb,bot,coder.g,chair,weight])
batch(stars);batch(coder.head,eyes)
// Graduated scanner dial in the same world space as the hologram.
const dialBase=group(lab,0,-.069,0)
const track=new T.MeshBasicMaterial({color:0x5bdeff,transparent:true,opacity:.36,depthWrite:false})
const dots=group(dialBase)
for(const radius of [1.416,1.562]){
 const curve=shape(dialBase,new T.TorusGeometry(radius,.006,5,100),track)
 curve.rotation.x=Math.PI/2
}
const knots=new T.InstancedMesh(new T.BoxGeometry(.014,.014,.094),light,72),temp=new T.Object3D()
for(let i=0;i<72;i++){
 const angle=i*Math.PI/36
 temp.position.set(Math.sin(angle)*1.48,0,Math.cos(angle)*1.48)
 temp.rotation.y=angle
 temp.scale.z=i%6===0?1:.41
 temp.updateMatrix();knots.setMatrixAt(i,temp.matrix)
}
dots.add(knots)
const orbits=group(lab)
for(let i=0;i<3;i++){
 const ring=group(orbits);ring.rotation.y=i*2.0944
 const cube=shape(ring,new T.OctahedronGeometry(.061),light,1.26,0,0)
 cube.scale.y=1.46
}
const dial=el('.daylight'),greet=el('.greet'),extras=el('.stops'),wrapper=el('.hero')
let night=0,target=0,prev=-1,hello=0,signal=0,signalTime=0
const deskPins=[['.book-pin',study,[-3.04,4.68,-.5]],['.bot-pin',study,[3.25,3.47,.07]],['.gym-pin',weight,[-.08,.22,.151]],['.greet',office,[-.185,3.217,1.71]]].map(([id,obj,pt])=>({button:el(id),obj,v:new T.Vector3(...pt)}))
const projected=new T.Vector3()
for (const [i,{button}] of deskPins.entries()){
 function point(){signal=i+1;signalTime=t}
 function away(){signal=0}
 button.addEventListener('pointerenter',point);button.addEventListener('focus',point)
 button.addEventListener('pointerleave',away);button.addEventListener('blur',away)
}
const ratio=()=>Math.min(devicePixelRatio,innerWidth<=760?1.65:1.4,1900/hero.clientWidth)
function setup(div,scene,labMode){
 const r=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power',preserveDrawingBuffer:false})
 r.localClippingEnabled=labMode;r.shadowMap.enabled=!labMode;r.shadowMap.type=T.PCFSoftShadowMap
 let cam=new T.OrthographicCamera(-1,1,1,-1,.1,72)
 r.domElement.setAttribute('aria-hidden','true')
 div.append(r.domElement)
 let w,h,height
 function resize(){w=div.clientWidth;h=div.clientHeight;let asp=w/h;if(!w||!h)return
 r.setPixelRatio(ratio());r.setSize(w,h,false)
 height=labMode?Math.max(5.25,3.4/asp):Math.max(innerWidth<=760?8.69:8.64,(innerWidth<=760?8.95:11.56)/asp)
 Object.assign(cam,{top:height/2,bottom:-height/2,right:height*asp/2,left:-height*asp/2});cam.updateProjectionMatrix()
 if(labMode){cam.position.set(.6,3.8,10);cam.lookAt(0,2.074,0)}
 else{cam.position.set(4.72,7.36,12.65);cam.lookAt(innerWidth<=760?-.21:-.96,2.52,.38)}
 }
 resize()
 let state={draw(){
  if(r.getContext().isContextLost())return
  r.render(scene,cam)
  if(!labMode){
   for(const {button,obj,v} of deskPins){
    projected.copy(v).applyMatrix4(obj.matrixWorld).project(cam)
    button.style.transform='translate3d('+((projected.x+1)*w/2).toFixed(0)+'px,'+((1-projected.y)*h/2).toFixed(0)+'px,0) translate(-50%,-50%)'
   }
   greet.style.width=greet.style.height=1.63*h/height+'px'
   extras.hidden=dial.hidden=false
  }
  div.classList.add('ready')
 },resize}
 r.domElement.addEventListener('webglcontextlost',e=>{
  e.preventDefault();div.classList.remove('ready')
  if(!labMode){roomLost=true;extras.hidden=true;target=night>=.5?1:0;theme()}
 })
 r.domElement.addEventListener('webglcontextrestored',()=>{resize();if(!labMode){roomLost=false;theme()}start()})
 return state
}
let a,b,skipLab=false,roomLost=false
function theme(){
 wrapper.classList.toggle('evening',!!target)
 document.body.classList.toggle('night-studio',!!target)
 dial.setAttribute('aria-pressed',String(!!target))
 dial.title=target?(isEn?'Switch to daylight':'切换到白天'):(isEn?'Switch to night':'切换到夜晚')
}
function pose(){
 if(night!==prev){lighting(night);prev=night}
 const wave=Math.max(0,1-(t-hello)/2.65),greeting=playing?Math.min(wave*5,1):0
 const lean=playing&&signal===4?.036:0
 office.rotation.y=mx*.16-.04;office.rotation.x=my*.042
 coder.g.rotation.y=1.04+Math.sin(t*.54)*.044
 chair.rotation.y=coder.g.rotation.y-Math.PI
 coder.torso.rotation.y=-.397+.051*mx
 coder.torso.position.y=1.35+.023*Math.sin(t*2.22)+lean
 coder.head.rotation.set(-.268+.052*Math.sin(t*1.17)+my*.108,-.315+.055*Math.cos(t*.72)+mx*.294,-.059+greeting*.083*Math.cos(t*5))
 coder.hands[0].rotation.z=.418+greeting*.341*Math.sin((t-hello)*9.12)+.05*Math.sin(t*2.52)
 coder.hands[0].rotation.x=.175-.09*greeting
 const hover=playing&&signal===2
 bot.rotation.y=.095+Math.sin(t*.87)*.32+.24*mx
 bot.rotation.z=.073*Math.sin(2.73*t)
 bot.position.y=2.952+.064*Math.sin(t*2.416)+(hover?.076*Math.sin(Math.min(1,(t-signalTime)*4)*1.57):0)
 bot.rotation.x=-.16+Math.cos(t*1.54)*.079
 leds.forEach(led=>{led.scale.y=t%3.2>3.09?.015:.08})
 wings.forEach((o,i)=>o.rotation.z=(i?1:-1)*(.46+.21*Math.sin(t*4.23)+(hover?.54:0)))
 lift.scale.setScalar(.81+.184*Math.cos(t*4.21))
 beacon.material.opacity=.38-.17*Math.sin(t*2.416)
 clouds.forEach(([obj,x],i)=>{obj.position.x=x+.108*Math.sin(t*.43+i*3)})
 weight.rotation.z=playing&&signal===3?.136*Math.sin((t-signalTime)*7):0
 vapor.forEach((o,i)=>{const v=(t*.56+i/3)%1
  o.position.set(Math.sin(7*v+i)*.058,.027+v*.46,0)
  o.scale.set(.046*v+.027,.042+.043*v,.037);o.material.opacity=.36*Math.sin(v*Math.PI)})
}
function draw(now){
 running=false
 if(document.hidden||document.querySelector('dialog[open]'))return
 if(now-last<31&&playing){start();return}
 const dt=Math.min(70,now-last);last=now
 if(playing)t+=dt*.001
 const bounds=el('#about').getBoundingClientRect()
 const top=hero.getBoundingClientRect().bottom>0
 const next=bounds.top<innerHeight&&bounds.bottom>0
 if(top||next){
 if(playing){mx+=(px-mx)*.116;my+=(py-my)*.116;if(Math.abs(px-mx)<.003)mx=px;if(Math.abs(py-my)<.003)my=py}
 const blink=playing&&(t+.8)%4.36<.1?.12:1
 eyes.forEach(e=>e.scale.y=blink)
 if(top&&a&&!roomLost){
 night=playing?night+(target-night)*(1-Math.exp(-dt*.008)):target
 if(Math.abs(night-target)<.004)night=target
 pose();a.draw()}
 if(next&&a&&!skipLab){
 try{
 if(!b)b=setup(scanner,lab,true)
 let step=Math.min(1,Math.max(0,(innerHeight*.04-bounds.top)/Math.max(1,bounds.height-innerHeight)))
 const s=playing&&bounds.height>innerHeight+2?step:.36
 scan.value=4.4*s;plane.constant=-scan.value;bar.position.y=scan.value;bar.visible=s>.01&&s<.99
 stand.g.rotation.y=duplicate.rotation.y=.28*Math.sin(t*.77)+mx*.21
 el('#percent').textContent=String(Math.round(s*100)).padStart(3,'0')
 dots.rotation.y=t*.16;orbits.visible=bar.visible
 orbits.rotation.y=t*1.16;orbits.position.y=scan.value
 b.draw()
 }catch{skipLab=true;scanner.classList.remove('ready')}
 }
 if(playing&&a&&((top&&!roomLost)||(next&&!skipLab)))start()
 }
}
function start(){if(!running&&!document.hidden){running=true;frame=requestAnimationFrame(draw)}}
function button(){document.body.classList.toggle('paused',!playing);pause.setAttribute('aria-pressed',String(!playing));pause.setAttribute('aria-label',playing?(isEn?'Pause motion':'暂停动画'):(isEn?'Play motion':'播放动画'))}
motion.addEventListener('change',()=>{playing=!motion.matches;button();start()})
pause.addEventListener('click',()=>{playing=!playing;button();start()});pause.hidden=false
button()
dial.addEventListener('click',()=>{target=1-target;theme();if(a)start()})
try{
 if(!window.WebGL2RenderingContext) throw new Error('WebGL 2 unavailable')
 a=setup(hero,room,false)
 addEventListener('pointermove',e=>{if(playing){px=e.clientX/innerWidth*2-1;py=e.clientY/innerHeight*2-1}},{passive:true})
 greet.addEventListener('click',()=>{
  hello=t
  greet.classList.add('hi')
  clearTimeout(greet.timer);greet.timer=setTimeout(()=>greet.classList.remove('hi'),1900)
  start()
 })

 addEventListener('scroll',start,{passive:true});addEventListener('resize',()=>{a.resize();b?.resize();start()})
 document.addEventListener('visibilitychange',start)
 document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',start))
 theme();start()
}catch(err){dial.hidden=false;theme();console.warn('Static studio preview enabled.')}
