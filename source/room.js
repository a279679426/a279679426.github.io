import portraitURL from './blake-b.webp'
// Blake's Shanghai studio. Original scene, inspired by David Heckhoff's portfolio https://david-hckh.com/
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const el=s=>document.querySelector(s),hero=el('.stage'),scanner=el('.person'),motion=matchMedia('(prefers-reduced-motion: reduce)')
let playing=!motion.matches, pause=el('#pause'),isEn=document.documentElement.lang==='en',running=false,t=0,last=0,before=0,px=0,py=0,mx=0,my=0,sc=0,frame
const white=0xfff9ef,wood=0xcb9360,black=0x1d2336,blue=0x243965,orange=0xff812d,skin=0xe7a180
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
// Fine merino stitch and a softer broad highlight across the chest.
const yarn=texture(192,128,(c,w,h)=>{
 c.fillStyle='#22212c';c.fillRect(0,0,w,h)
 for(let x=0;x<w;x+=6)for(let y=0;y<h;y+=8){
  c.strokeStyle='#383643';c.lineWidth=1.45
  c.beginPath();c.moveTo(x,y);c.lineTo(x+3,y+5);c.lineTo(x+6,y);c.stroke()
 }
})
yarn.wrapS=yarn.wrapT=T.RepeatWrapping
yarn.repeat.set(5,5)
const cloth=new T.MeshStandardMaterial({map:yarn,color:0xc2c3cb,roughness:.82})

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
// Studio portrait B. Profile stations in pixels: elevation, left/right outline,
// base depth at the temple, facial plane, occiput, UV axis.
// All surfaces use local head coordinates; the orthographic cameras move independently.
const stations=[
 [56,392,396,1,5,-1,394],[68,332,491,0,72,-76,401],
 [92,262,531,0,142,-132,403],[123,202,578,0,199,-184,405],
 [171,168,614,2,236,-238,402],[223,143,638,5,260,-262,403],
 [284,142,650,6,260,-279,404],[332,153,642,6,242,-274,407],
 [394,178,623,7,222,-270,409],[437,193,608,13,220,-258,412],
 [458,203,605,23,217,-250,413],[491,217,596,20,225,-231,414],
 [532,227,585,21,227,-206,416],[587,240,576,30,214,-175,417],
 [630,254,565,32,222,-119,417],[655,267,554,36,218,-82,417],
 [675,284,538,49,205,-46,418],[703,317,508,83,209,12,418],
 [730,355,476,116,208,64,418],[746,382,451,150,196,109,418],
 [753,405,431,167,179,148,418],[754,417,419,170,171,168,418]
]
const smooth=T.MathUtils.smoothstep
function station(v,table=stations){
 let i=0
 while(i<table.length-2&&v>table[i+1][0])i++
 const a=table[i],b=table[i+1],prev=table[Math.max(i-1,0)],next=table[Math.min(i+2,table.length-1)]
 const d=b[0]-a[0],f=T.MathUtils.clamp((v-a[0])/d,0,1)
 return a.slice(1).map((k,j)=>{
  j++
  const da=(b[j]-prev[j])/(b[0]-prev[0]),db=(next[j]-a[j])/(next[0]-a[0])
  return k+(b[j]-k)*f*f*(3-2*f)+d*f*(1-f)*((1-f)*da-f*db)
 })
}
const bump=(u,v)=>Math.exp(-u*u-v*v)
function relief(x,v){
 const a=Math.abs(x),h=v-455
 const orbit=-18*bump((a-93)/58,h/31)+9*bump((a-94)/70,(h+44)/21)
 const bridge=39*bump(x/29,(h-62)/69)+11*bump(x/46,(h+3)/58)
 const nose=53*bump(x/32,(h-103)/22)+29*bump((a-31)/16,(h-109)/18)-6*bump(x/36,(h-135)/11)
 const cheek=12*bump((a-106)/72,(h-55)/50)
 const lips=10*bump(x/52,(h-169)/14)+13*bump(x/54,(h-190)/14)-5*bump(x/49,(h-215)/19)
 return orbit+bridge+nose+cheek+lips
}
const frontal=patch(140,122,(u,v)=>{
 const angle=(u-.5)*Math.PI,y=754-v*698
 const [left,right,edge,front,,center]=station(y)
 const s=Math.sin(angle),c=Math.cos(angle)
 const x=Math.abs(s)*((s<0?left:right)-center)
 const width=(right-left)*.5
 const round=.32+.31*smooth(y,258,371)
 const depth=edge+(front-edge)*(c+round*c*(1-c))+relief(x,y)*c
 const hair=(1-smooth(y,214,345))+.6*smooth(Math.abs(s),.82,1)*(1-smooth(y,339,409))
 const flow=angle*18+.019*y+Math.sin(angle*6+y*.016)
 const fuzz=hair*(3.2*Math.sin(flow)+2.3*Math.sin(2.4*flow)+1.6*Math.sin(3.1*flow))
 const taper=smooth(Math.abs(s),.66,1)*(1-smooth(y,324,400))
 const uvX=center+x*(1-.163*taper)
 const uvY=y+(1-smooth(y,60,177))*(31+14*Math.abs(s))
 return [s*(width+fuzz),455-y+(1-smooth(y,60,120))*(6*Math.sin(x*.061)+3*Math.cos(x*.112)+3),depth+c*fuzz,uvX/1536,1-uvY/1024]
})
const occiput=patch(70,70,(u,v)=>{
 const t=(u-.5)*Math.PI,y=754-v*698
 const [l,r,z,,back]=station(y),c=Math.cos(t)
 const x=-Math.sin(t)*(r-l)*.5
 const hairline=431+148*c
 const scalp=y<hairline
 const tx=scalp?1316-39*c:496-40*c
 const ty=scalp?192+167*y/hairline:570+60*c
 return [x,455-y+(1-smooth(y,60,120))*(6*Math.sin(x*.061)+3*Math.cos(x*.112)+3),z+(back-z)*c,tx/1536,1-ty/1024]
})
// Only upload the approved texture after the embedded WebP is decoded.
// Both views share geometry, a single map, and a common blink clock.
let hasMap=false
const atlas=new T.TextureLoader().load(portraitURL,()=>{hasMap=true;start()},undefined,()=>{dial.hidden=false})
atlas.colorSpace=T.SRGBColorSpace
atlas.anisotropy=4
function pigmentMap(amount){
 return new T.MeshStandardMaterial({map:atlas,emissiveMap:atlas,emissive:0xffffff,emissiveIntensity:amount,color:0xbfbfbf,roughness:.94})
}
const featureMat=pigmentMap(.53),sideMat=pigmentMap(.27)
const earRings=[
 [441,176,189,615,622],[454,169,198,607,635],
 [483,175,215,593,629],[513,181,223,586,624],
 [548,196,232,580,609],[584,218,241,574,593],[588,226,238,578,585]
]
function auricle(sign){
 return patch(20,32,(u,v)=>{
  const y=588-v*147,rows=station(y,earRings)
  const [l,r]=sign<0?rows:rows.slice(2)
  const a=sign===1?u:1-u
  const uv=l+u*(r-l)
  const z=18+18*Math.sin(a*2.9)-12*bump((a-.65)/.26,(v-.67)/.25)
  return [sign*(Math.abs(uv-406)-12*(1-a)-6*Math.pow(2*v-1,8)),455-y-(1-a)*Math.pow(2*v-1,5)*8,z,(uv+(.5-u)*2)/1536,1-(y+4*v)/1024]
 })
}
const ears=[auricle(-1),auricle(1)]
const gold=new T.MeshStandardMaterial({color:0xd7a253,metalness:.34,roughness:.36})
const glint=new T.MeshBasicMaterial({color:0xffefd1,transparent:true,opacity:.6,depthWrite:false})
function wire(g,m,points,r){
 const path=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)))
 const mesh=shape(g,new T.TubeGeometry(path,points.length*4,r,6),m)
 mesh.castShadow=false;return mesh
}
// Fine contour filaments, rooted on the curved surface and swept towards the crown.
const tufts=[]
function strand(x,y,z,dx,dy,dz,r){
 const vec=new T.Vector3(x,455-y,z)
 const path=new T.QuadraticBezierCurve3(vec,vec.clone().add(new T.Vector3(dx*.45,dy*.84,dz*.72)),vec.clone().add(new T.Vector3(dx,dy,dz)))
 const geo=new T.TubeGeometry(path,6,r,4)
 const pos=geo.getAttribute('position')
 for(let j=0;j<=6;j++){
  const p=path.getPointAt(j/6)
  for(let i=0;i<5;i++){
   const k=j*5+i,v=new T.Vector3().fromBufferAttribute(pos,k).lerp(p,(j/6)**1.7*.97)
   pos.setXYZ(k,v.x,v.y,v.z)
  }
 }
 tufts.push(geo)
}
for(let s of [-1,1]){
 for(let i=0;i<63;i++){
  const y=118+i*3.5,z=-4+38*Math.sin(33*i+s)
  const [l,r]=station(y),w=(r-l)/2
  const scatter=Math.sin(i*178.3+s)
  const lift=1-smooth(y,230,334)
  strand((w-36)*s,y,z,(33+10*scatter+6*lift)*s,(-18+26*Math.cos(i*3.1))*lift-15,11+4*scatter,2.6+i%5*.51)
 }
}
for(let i=0;i<86;i++){
 const x=i*3.6-146+3*Math.cos(i*8),y=89+x*x*.00156
 const lift=.5+.5*Math.sin(x*.057+Math.cos(i*17)*.34)
 strand(x,y,-13+57*Math.sin(i*.511),-37+28*Math.sin(x*.025)+12*Math.sin(i*1.87),27+16*lift+7*Math.cos(i*3.05),4,2.1+i%5*.4)
}
const strands=mergeGeometries(tufts)
tufts.forEach(g=>g.dispose())
const ink=new T.MeshStandardMaterial({color:0x36272a,roughness:.79})
function portrait(head){
 const skull=group(head)
 skull.scale.setScalar(1/507)
 for(const [geo,mat] of [[frontal,featureMat],[occiput,sideMat],[strands,ink]]){
  const obj=shape(skull,geo,mat)
  obj.receiveShadow=false
 }
 for(const s of [-1,1]){
  const ear=shape(skull,ears[s<0?0:1],featureMat)
  ear.receiveShadow=false;ear.material.side=T.DoubleSide
  wire(skull,gold,[[s*174,-4,161],[s*198,-1,138],[s*209,5,58],[s*209,6,-11],[s*200,-24,-24]],3.5)
  wire(skull,glint,[[s*183,-2,153],[s*199,1,129],[s*211,7,62]],1.4)
  const lid=group(skull,0,0,0)
  lid.name='eyelid'
  const ox=s*91
  const panel=patch(24,8,(u,v)=>{
   const x=ox+(u-.5)*100,y=454+(v-.5)*39*Math.sin(u*Math.PI)**.76
   const [l,r,edge,front]=station(y),c=Math.sqrt(1-(2*x/(r-l))**2)
   const z=edge+(front-edge)*(c+.63*c*(1-c))+relief(x,y)*c
   return [x,455-y,z+3,(s<0?315:522)/1536,1-(v>.5?484:427)/1024]
  })
  const cap=shape(lid,panel,featureMat);cap.castShadow=false
  const lashes=[]
  for(let i=0;i<=10;i++){
   const u=i/10,x=ox+(u-.5)*94,y=453+6*Math.sin(u*Math.PI)
   const [l,r,edge,front]=station(y),c=Math.sqrt(1-(2*x/(r-l))**2)
   lashes.push([x,455-y,edge+(front-edge)*(c+.63*c*(1-c))+relief(x,y)*c+5])
  }
  wire(lid,ink,lashes,2);lid.visible=false;eyes.push(lid)
 }
}

// Fingers articulate around the palm, in local wrist space.
function handPose(parent,s,gesture){
 const open=gesture==='wave'
 const hand=group(parent);hand.scale.setScalar(1.1)
 const tint=new T.MeshStandardMaterial({color:0xecaa88,roughness:.78})
 ball(hand,tint,0,0,0,.104,.119,.054)
 ball(hand,tint,-s*.028,-.052,.001,.066,.081,.057)
 for(let i=0;i<4;i++){
  const x=s*(i-1.5)*.049
  const digit=group(hand,x,.067-.011*Math.abs(i-1.2),0)
  const length=[.14,.158,.144,.113][i],width=[.025,.026,.025,.022][i]
  digit.rotation.z=s*(1.5-i)*(open?.183:.026)
  digit.rotation.x=open?.03+i*.023:.166
  line(digit,tint,[0,0,0],[0,length*.56,0],width)
  const knuckle=group(digit,0,length*.56,0)
  knuckle.rotation.x=open?.076:.55
  line(knuckle,tint,[0,0,0],[0,length*.44,0],width*.945)
 }
 line(hand,tint,[-s*.057,-.035,0],[-s*.113,.005,.027],.039)
 line(hand,tint,[-s*.11,.004,.028],[-s*(open?.16:.116),.059,.055],.031)
 return hand
}
const collarGeometry=patch(288,24,(u,v)=>{
 const t=tau*u,p=(v-.25)*tau
 const r=.267+.059*Math.cos(p)+(.004+.003*Math.cos(p))*Math.cos(48*t)
 return [Math.sin(t)*r,1.125+.108*Math.sign(Math.sin(p))*Math.abs(Math.sin(p))**.55-.041*Math.cos(t)+.009*Math.sin(t*2),r*.927*Math.cos(t)-.01]
})
const knit=new T.MeshStandardMaterial({color:0x22212b,roughness:.84})
const chestMesh=patch(60,30,(u,v)=>{
 const a=tau*u
 const r=.475+.208*v+.018*Math.cos(6.5*v)-.494*Math.pow(v,12)+.008*Math.sin(36*v+1.9*Math.sin(a*2))*Math.exp(-5*v)
 return [r*(1.035+.14*v)*Math.sin(a),.052+1.079*v,r*(.71-.053*v)*Math.cos(a)]
})
const neckTone=new T.MeshStandardMaterial({map:texture(128,128,c=>{
 const shade=c.createLinearGradient(0,0,0,128)
 shade.addColorStop(0,'#b7755c');shade.addColorStop(.41,'#efa889');shade.addColorStop(1,'#bc7260')
 c.fillStyle=shade;c.fillRect(0,0,128,128)
}),roughness:.9})
function sweater(torso){
 shape(torso,chestMesh,cloth)
 ball(torso,cloth,0,.1,0,.538,.111,.372)
 const neck=patch(48,12,(u,v)=>{
  const a=u*tau,r=.205+.033*(1-v)**2+.004*v
  return [r*Math.sin(a),1.079+v*.26,.87*r*Math.cos(a),(.5+Math.sin(a)*.25),v]
 })
 shape(torso,neck,neckTone)
 cyl(torso,cloth,0,1.063,0,.222,.144,.276).scale.z=.933
 shape(torso,collarGeometry,knit)
}

function figure(parent,seated){
 const g=group(parent),torso=group(g,0,1.35,0)
 const head=group(torso,0,1.778,0)
 head.name='portrait';sweater(torso);portrait(head)
 const hands=[]
 for(const s of [-1,1]){
 const arm=group(torso,s*.599,.857,0)
 if(seated){
 if(s===-1){
 line(arm,cloth,[0,0,0],[-.248,-.191,.098],.182)
 line(arm,cloth,[-.235,-.192,.099],[-.364,-.247,.176],.153)
 const hand=group(arm,-.355,-.24,.173);hands.push(hand)
 line(hand,cloth,[0,0,0],[0,.331,0],.148);cyl(hand,knit,0,.39,0,.121,.15,.138)
 const palm=handPose(hand,s,'wave');palm.position.set(0,.519,0);palm.rotation.y=-.189
 hand.palm=palm
 }else{
 line(arm,cloth,[0,0,0],[.151,-.267,.133],.185)
 line(arm,cloth,[.151,-.256,.132],[.049,-.46,.392],.153)
 const hand=handPose(arm,s,'rest')
 hand.position.set(.024,-.514,.509)
 hand.rotation.set(1.99,-.17,.12)
 cyl(arm,knit,.043,-.47,.42,.108,.125,.097).rotation.set(-.99,0,-.36)
 }
 line(g,black,[.236*s,1.469,.03],[.35*s,1.415,.782],.217)
 line(g,black,[.35*s,1.415,.785],[.36*s,.651,.89],.192)
 }else{
 line(arm,cloth,[0,0,0],[s*.128,-.29,.014],.185)
 line(arm,cloth,[s*.128,-.28,.016],[s*.147,-.718,.06],.155);cyl(arm,knit,s*.148,-.782,.066,.144,.176,.118)
 const hand=handPose(arm,-s,'down')
 hand.position.set(s*.147,-.959,.062)
 hand.rotation.set(3.018,-s*.86,0)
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
// Sky painted in the glass panel's local coordinates, with a warm west horizon.
const atmosphere=new T.ShaderMaterial({
 uniforms:{dusk:{value:0}},
 vertexShader:`
 varying vec2 pane;
 void main(){
  pane=position.xy;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
 fragmentShader:`
 varying vec2 pane;
 uniform float dusk;
 void main(){
  float horizon=smoothstep(-.72,.95,pane.y);
  vec3 clear=mix(vec3(.94,.81,.55),vec3(.115,.525,1.),horizon);
  clear=mix(clear,vec3(.45,.822,.999),.62*exp(-pow(abs(pane.y+.18)*1.7,2.)));
  vec3 late=mix(vec3(.245,.102,.36),vec3(.009,.019,.107),horizon);
  vec3 c=mix(clear,late,dusk);
  float r=distance(pane,vec2(-1.56,.415));
  c+=mix(vec3(.70,.32,.025),vec3(.17,.265,.55),dusk)*(.65*exp(-r*r*3.)+.37*exp(-r*r*10.));
  c+=vec3(.82,.265,.065)*sin(3.1415926*dusk)*exp(-abs(pane.y+.11)*1.4);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`
})

const glass=tile(view,0,0,.096,4.37,1.83,.04,.246,atmosphere)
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
 atmosphere.uniforms.dusk.value=n
 variable.forEach(({a,b,m})=>m.color.lerpColors(a,b,n))
 sunKey.intensity=2.06-1.51*n
 ambient.intensity=1.72-.87*n
 rim.intensity=1.14+1.96*n
 rim.color.set(0xc6dfff).lerp(cool,n)
 ambient.color.set(0xfff8ff).lerp(cool,n)
 lamp.intensity=n*7.65
 screenGlow.intensity=n*2.55
 stars.visible=lunar.visible=n>.6
 sunOrb.position.y=.433-.185*Math.sin(Math.PI*n)
}
const cool=new T.Color(0x8aa1ff)
// Bookshelf, cactus, coffee cup and kettlebell.
function cactus(g,x,y,z){cyl(g,white,x,y+.159,z,.21,.316,.143);line(g,0x62b96d,[x,y+.248,z],[x,y+.663,z],.101);line(g,0x8acd57,[x-.126,y+.437,z],[x-.177,y+.557,z],.069);line(g,0x8acd57,[x+.13,y+.405,z],[x+.15,y+.481,z],.063)}
box(study,0xe2b377,-2.83,4.04,-.73,1.41,.126,.573)
for(let i=0;i<4;i++)box(study,[blue,0x87badf,orange,0xf4ce57][i],-3.241+i*.154,4.446,-.71,.139,.66+.081*Math.sin(i*4),.362,.026)
cactus(study,-2.398,4.09,-.69)
const mug=group(study,-2.219,2.02,.123)
cyl(mug,orange,0,0,0,.167,.36,.161)
cyl(mug,0x5d3627,0,.181,0,.144,.012)
shape(mug,new T.TorusGeometry(.095,.031,9,30),orange,-.178,-.007,.007)
const bell=group(study,2.071,1.83,.489);ball(bell,blue,0,.196,0,.236,.223,.221)
shape(bell,new T.TorusGeometry(.142,.048,10,32),blue,0,.394,0)
art(bell,.012,.201,.224,.245,.155,(c,w,h)=>{c.fillStyle='#fff';c.font='bold 334px monospace';c.fillText('16',80,303)})
// Potted plant and a pair of weights.
const plant=group(office,3.362,.01,.216)
cyl(plant,0xfaf2e9,0,.39,0,.508,.746,.365);cyl(plant,0xeed5bd,0,.65,0,.526,.138)
cyl(plant,0x623721,0,.767,0,.459,.015)
const foliage=group(plant,0,.706,0)
for(let i=0;i<11;i++){
 let s=group(foliage);s.rotation.y=i*2.399;let h=.78+.266*Math.sin(i*3.55)
 let o=ball(s,[0x85bf31,0x46974e,0xb9da41,0x93d34a][i%4],0,h,.278,.195,h,.114);o.rotation.x=.23+(i%4)*.218
}
shade(plant,0,.017,0,2,1.52)
const weight=group(office,-1.861,.353,2.19);weight.rotation.y=.418
line(weight,0xadb3c5,[-.452,0,0],[.452,0,0],.079)
for(let s of [-1,1]){cyl(weight,0x38394c,s*.356,0,0,.242,.281).rotation.z=1.57;cyl(weight,orange,s*.49,0,0,.167,.038).rotation.z=1.57}
shade(weight,0,-.248,0,1.74,.715,.64)
// Two floor props. Their footprint stays fixed while the instruments move.
const walnut=0x76321d,graphite=0x25293d,brass=0xf9bb61
function faceDisk(parent,material,x,y,z,r,depth){
 const part=cyl(parent,material,x,y,z,r,depth)
 part.rotation.x=Math.PI/2
 return part
}
const acoustic=group(office,-3.46,.06,.55)
acoustic.rotation.y=.75
shade(acoustic,0,.003,0,1.38,.69,.72)
const guitar=group(acoustic)
const shell=new T.Shape()
shell.moveTo(0,0)
for(const s of [1,-1]){
 const path=[
  [0,0,.283,-.009,.46,.116,.461,.345],
  [.461,.345,.462,.535,.29,.591,.292,.717],
  [.292,.717,.292,.817,.377,.831,.369,.99],
  [.369,.99,.359,1.153,.18,1.239,0,1.24]]
 if(s<0)path.reverse()
 for(const p of path){
  const [a,b,c,d,e,f,h,i]=p
  if(s>0)shell.bezierCurveTo(c,d,e,f,h,i)
  else shell.bezierCurveTo(-e,f,-c,d,-a,b)
 }
}
const soundbox=new T.ExtrudeGeometry(shell,{depth:.221,bevelThickness:.041,bevelSize:.033,bevelSegments:4,curveSegments:16})
shape(guitar,soundbox,walnut,0,.074,-.119)
const board=new T.ShapeGeometry(shell,16)
shape(guitar,board,0xffe7ab,0,.074,.144)
shape(guitar,board,0xee9436,0,.093,.146).scale.set(.954,.972,1)
faceDisk(guitar,walnut,0,.814,.15,.198,.006)
faceDisk(guitar,0xffdda7,0,.814,.155,.184,.006)
faceDisk(guitar,0x321c25,0,.814,.161,.164,.008)
const guard=ball(guitar,0x852f18,.205,.624,.153,.082,.158,.008);guard.rotation.z=.44
box(guitar,0x572724,0,.426,.164,.424,.102,.052,.023)
box(guitar,0xffe8ac,0,.448,.192,.256,.018,.013)
box(guitar,walnut,0,1.665,.038,.168,1.215,.177,.041)
box(guitar,0x482833,0,1.665,.146,.171,1.27,.057,.014)
box(guitar,walnut,0,2.49,.077,.227,.471,.137,.046)
for(let j=0;j<13;j++){
 const y=2.237-j*.115+j*j*.002
 box(guitar,0xefcc9c,0,y,.179,.171,.01,.01,0)
 if(j===2||j===4||j===6||j===9)faceDisk(guitar,white,0,y-.042,.178,.016,.012)
}
for(let j=0;j<6;j++){
 const s=j<3?-1:1,y=2.367+(j%3)*.128
 ball(guitar,brass,.145*s,y,.079,.052,.04,.038)
 faceDisk(guitar,brass,.061*s,y,.15,.026,.022)
}
box(guitar,white,0,2.291,.171,.181,.039,.028)
const strings=Array.from({length:6},(_,j)=>box(guitar,0xffefc1,(j-2.5)*.026,1.377,.197,.005,1.857,.006,0))
const tones=[0xff8320,0x2b99dd,0xf0503c].map((color,i)=>{
 const note=group(acoustic)
 const paint=new T.MeshBasicMaterial({color})
 ball(note,paint,0,0,0,.101,.074,.042).rotation.z=.34
 box(note,paint,.076,.134,0,.045,.294,.044,.016)
 box(note,paint,.134,.239,0,.145,.068,.044,.016).rotation.z=-.38
 return note
})
// Video camera with telescoping lens, hinged field monitor and tripod.
const rig=group(office,1.98,.092,2.18)
rig.scale.setScalar(.92)
shade(rig,0,.006,0,1.62,1.23,.56)
for(let i=0;i<3;i++){
 const a=i*tau/3-.41,x=Math.sin(a)*.54,z=Math.cos(a)*.54
 line(rig,graphite,[x,.04,z],[0,1.144,0],.039)
 line(rig,0x53607c,[x*.54,.551,z*.54],[0,1.144,0],.052)
 line(rig,graphite,[x*.58,.52,z*.58],[0,.633,0],.016)
 ball(rig,graphite,x,.048,z,.078,.057,.078)
}
cyl(rig,graphite,0,.962,0,.058,.744)
cyl(rig,orange,0,1.11,0,.124,.057)
cyl(rig,graphite,0,1.294,0,.153,.129)
const pan=group(rig,0,1.354,0)
const camBody=group(pan,0,.262,0)
box(camBody,graphite,0,0,0,.743,.485,.527,.086)
box(camBody,0x43506a,-.304,-.014,.166,.174,.405,.31,.057)
box(camBody,0x485068,0,.258,-.02,.35,.144,.351,.047)
box(camBody,0x171b2a,0,.298,0,.093,.222,.1)
line(camBody,0x41475b,[0,.413,-.22],[0,.413,.207],.102)
line(camBody,graphite,[0,.413,.109],[0,.413,.221],.109)
const tally=new T.MeshBasicMaterial({color:0xff4a30})
const recordLED=faceDisk(camBody,tally,-.297,.123,.326,.042,.02)
faceDisk(camBody,0x111326,.049,0,.26,.234,.138)
faceDisk(camBody,0xf58223,.049,0,.333,.227,.036)
const zoomBarrel=group(camBody,.049,0,.34)
faceDisk(zoomBarrel,graphite,0,0,.106,.204,.252)
faceDisk(zoomBarrel,0x49546c,0,0,.198,.218,.103)
faceDisk(zoomBarrel,0x111524,0,0,.252,.191,.029)
faceDisk(zoomBarrel,0x1e508c,0,0,.271,.143,.01)
faceDisk(zoomBarrel,0x0c1e39,0,0,.278,.106,.009)
ball(zoomBarrel,new T.MeshBasicMaterial({color:0xa9eaff}),-.054,.058,.289,.041,.028,.012).rotation.z=.44
const viewfinder=group(camBody,.349,.013,.06)
box(viewfinder,0x1a2030,.21,0,0,.451,.322,.07,.035)
art(viewfinder,.214,0,.037,.38,.251,(c,w,h)=>{
 c.fillStyle='#7bcaf5';c.fillRect(0,0,w,h)
 c.fillStyle='#fff3ac';c.beginPath();c.arc(439,111,63,0,tau);c.fill()
 c.fillStyle='#22487c';c.fillRect(0,305,w,h)
 for(let j=0;j<9;j++)c.fillRect(j*74,321-(j*41)%159,56,168)
 c.fillStyle='#fa5427';c.fillRect(224,143,22,192);c.beginPath();c.arc(235,210,43,0,tau);c.fill()
})
const reticle=group(zoomBarrel,0,0,.324)
const cyan=new T.MeshBasicMaterial({color:0x75fcf0})
for(const x of [-1,1])for(const y of [-1,1]){
 box(reticle,cyan,.256*x,.334*y,0,.185,.038,.028)
 box(reticle,cyan,.334*x,.256*y,0,.038,.185,.028)
}
// Keep the temporary symbols readable as the desk rotates past them.
for(const effect of [reticle,...tones]){
 effect.traverse(part=>{
  if(!part.isMesh)return
  part.castShadow=part.receiveShadow=false
  part.material.transparent=true
  part.material.depthTest=part.material.depthWrite=false
  part.renderOrder=10
 })
}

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
const projectedHead=duplicate.getObjectByName('portrait')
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
// Miniature Shanghai: folded paper glides over the skyline by day, a meteor by night.
const flight=group(view)
const glider=group(flight)
const tip=[.402,.023,0],fold=[-.209,-.016,0],keel=[-.186,-.163,.032]
function facet(a,b,c,color){
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c],3))
 shape(glider,geo,new T.MeshBasicMaterial({color,side:T.DoubleSide}))
}
facet(tip,fold,[-.366,.18,-.142],0xfffcf0)
facet(tip,fold,keel,0x2b589d)
facet(tip,[-.235,-.075,.067],keel,0x163c7a)
facet(tip,[-.235,-.075,.067],[-.371,-.139,.26],0xfffcf2)
facet(tip,[-.368,-.137,.265],[-.235,-.075,.071],0xff9a3e)
const trail=new T.InstancedMesh(new T.SphereGeometry(1,8,5),new T.MeshBasicMaterial({color:0xfff9e6}),19)
const sparkle=new T.MeshBasicMaterial({color:0xfff4c7})
const shootingStar=group(flight)
for(const spin of [0,Math.PI/2,Math.PI/4,-Math.PI/4]){
 const axis=ball(shootingStar,sparkle,0,0,0,.036,.18,.029)
 axis.rotation.z=spin
 if(Math.abs(spin)===Math.PI/4)axis.scale.y=.098
}
const beamMap=texture(96,96,c=>{
 const blur=c.createRadialGradient(48,48,0,48,48,48)
 blur.addColorStop(0,'#fffffb');blur.addColorStop(.24,'#fffaf696');blur.addColorStop(1,'#fff0d600')
 c.fillStyle=blur;c.fillRect(0,0,96,96)
})
function radiance(root,x,y,z,size,color,opacity){
 const m=new T.SpriteMaterial({map:beamMap,transparent:true,depthWrite:false,blending:T.AdditiveBlending,color,opacity})
 const lamp=add(root,new T.Sprite(m),x,y,z)
 lamp.scale.set(size,size,1);return lamp
}
radiance(shootingStar,0,0,.011,.86,0xffc957,.91)
flight.add(trail)
trail.frustumCulled=false
flight.traverse(o=>{o.castShadow=o.receiveShadow=false})
const flightPoint=new T.Object3D()
function arc(obj,p,meteor){
 const a=Math.PI*p
 if(meteor){
  obj.position.set(1.87-3.58*p,.719-.56*p+.087*Math.sin(a),.725)
  obj.rotation.z=.17
 }else{
  obj.position.set(-1.91+3.922*p,.268+.574*Math.sin(a)-.203*Math.sin(2*a),.805+.125*Math.sin(a))
  obj.rotation.set(.72*Math.sin(a*2),-.36*Math.sin(a*2),Math.atan2(1.8*Math.cos(a)-1.27*Math.cos(a*2),3.92)+.13)
 }
}
const waveLights=new T.InstancedMesh(new T.BoxGeometry(.132,.036,.019),new T.MeshBasicMaterial({color:0xfffdd8}),lights.children.length)
const lampCoords=lights.children.map(item=>item.position.clone())
waveLights.frustumCulled=false
flight.add(waveLights)
function fly(progress,reduced){
 flight.visible=progress<1
 if(!flight.visible)return
 const nightFlight=night>.49
 glider.visible=!nightFlight
 shootingStar.visible=nightFlight
 const p=reduced?.545:Math.min(1,progress*1.31)
 const obj=nightFlight?shootingStar:glider
 arc(obj,p,nightFlight)
 obj.scale.setScalar((reduced?1:smooth(p,0,.09)*(1-smooth(p,.89,1)))*(nightFlight?1:1.06))
 trail.count=nightFlight?19:7
 trail.material.color.set(nightFlight?0xffdc90:0xfffcf3)
 for(let i=0;i<trail.count;i++){
  const point=p-(nightFlight?.025+.013*i:.101+.046*i)
  arc(flightPoint,Math.max(0,point),nightFlight)
  const bright=smooth(point,0,.06)*(1-smooth(point,.875,1))*(1-.79*i/trail.count)
  flightPoint.scale.set(nightFlight?.058:.042,nightFlight?.035:.028,.023).multiplyScalar(bright)
  flightPoint.updateMatrix();trail.setMatrixAt(i,flightPoint.matrix)
 }
 trail.instanceMatrix.needsUpdate=true
 waveLights.visible=nightFlight
 if(nightFlight){
  lampCoords.forEach((coord,i)=>{
   const dt=progress-.162-(1.95-coord.x)*.132
   const energy=reduced?.72:smooth(dt,0,.068)*(1-smooth(dt,.093,.318))
   flightPoint.position.copy(coord);flightPoint.position.z+=.018
   flightPoint.rotation.set(0,0,0)
   flightPoint.scale.set(1,1+energy,1).multiplyScalar(energy)
   flightPoint.updateMatrix();waveLights.setMatrixAt(i,flightPoint.matrix)
  })
  waveLights.instanceMatrix.needsUpdate=true
 }
}
// Three small daisies. Each stem pivots at soil level, keeping the flowers attached.
const garden=group(plant,0,.773,.045)
garden.rotation.y=.405
const daisies=[[-.43,1.184,0xff8b32],[.105,1.597,0xffd052],[.48,.924,0xfff0d4]].map(([x,y,color],i)=>{
 const stem=group(garden)
 const curve=new T.QuadraticBezierCurve3(new T.Vector3(x*.33,0,0),new T.Vector3(x*.47,y*.86,.342),new T.Vector3(x,y,.61))
 shape(stem,new T.TubeGeometry(curve,11,.029,7,false),0x418137)
 const bloom=group(stem,x,y,.61)
 for(let j=0;j<7;j++){
  const angle=j*tau/7
  const petal=ball(bloom,color,Math.sin(angle)*.169,Math.cos(angle)*.169,0,.098,.142,.067)
  petal.rotation.z=-angle
 }
 ball(bloom,0xff9b16,0,0,.055,.134,.13,.087)
 const heart=ball(bloom,new T.MeshBasicMaterial({color:0xffdf6b}),0,0,.105,.105,.105,.056)
 const halo=radiance(bloom,0,0,.169,.871,0xffad36,0)
 bloom.rotation.x=-.318
 batch(bloom)
 return {stem,bloom,halo}
})
function flower(progress,reduced){
 garden.visible=progress<1
 if(!garden.visible){foliage.rotation.set(0,0,0);return}
 daisies.forEach(({stem,bloom,halo},i)=>{
  const p=reduced?.46:(progress-i*.073)*1.175
  const rise=smooth(p,0,.268)*(1-smooth(p,.79,1))
  const open=smooth(p,.104,.286)*(1-smooth(p,.764,.95))
  const sway=reduced?0:Math.sin(14*p)*Math.exp(-2.46*Math.max(0,p-.287))
  stem.scale.set(1,.02+.98*rise,1)
  stem.rotation.z=sway*.121
  bloom.scale.setScalar(Math.max(.001,open*(.946-.137*sway)))
  bloom.rotation.z=.75*open
  halo.material.opacity=.85*night*open
 })
 foliage.rotation.z=reduced?0:Math.sin(progress*18)*Math.sin(Math.PI*progress)*.089
}

batch(foliage)
batch(guitar)
batch(rig,[pan])
batch(camBody,[zoomBarrel,viewfinder,recordLED])
batch(office,[mug,acoustic,rig,flight,foliage,garden,...clouds.map(([obj])=>obj),stars,lunar,sunOrb,bot,coder.g,chair,weight])
batch(stars)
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
const deskPins=[['.book-pin',study,[-3.04,4.68,-.5]],['.bot-pin',study,[2.871,2.952,.022]],['.gym-pin',weight,[-.08,.22,.151]],['.greet',office,[-.185,3.059,1.71]]].map(([id,obj,pt])=>({button:el(id),obj,v:new T.Vector3(...pt)}))
// Use real time for these one-shot reactions, independently of the ambient loop.
// Find the four props in any order. A second round works without a page reload.
const discoveries=new Set()
document.addEventListener('blake-reset',()=>discoveries.clear())
let surprise=-Infinity,tappedAt=-Infinity
const botPin=el('.bot-pin')
const robot={button:el('.bot-play'),obj:bot,v:new T.Vector3(0,.005,.06),width:1.08,height:1.4}
robot.button.addEventListener('click',()=>{
 tappedAt=performance.now()
 start()
})
const candy=new T.Shape()
candy.moveTo(0,-.94)
candy.bezierCurveTo(-.27,-.64,-1.15,-.12,-.93,.55)
candy.bezierCurveTo(-.76,1.02,-.21,.93,0,.56)
candy.bezierCurveTo(.21,.93,.76,1.02,.93,.55)
candy.bezierCurveTo(1.15,-.12,.27,-.64,0,-.94)
const candyMesh=new T.ExtrudeGeometry(candy,{depth:.19,bevelSize:.055,bevelThickness:.046,bevelSegments:2,curveSegments:9})
// A small coffee break. Keep this separate from the four-stamp reward.
const refill={button:el('.espresso'),obj:study,v:new T.Vector3(-2.24,2.05,.123),width:.65,height:.65,began:-Infinity}
refill.button.addEventListener('click',()=>{refill.began=performance.now();start()})
const steamHeart=shape(coffee,candyMesh,new T.MeshBasicMaterial({color:0xff6c46}),0,.49,.03)
steamHeart.castShadow=steamHeart.receiveShadow=false
function sip(u,reduced){
 steamHeart.visible=u<1
 const a=u<1&&!reduced?Math.sin(u*Math.PI):0
 mug.position.y=2.02+.22*a
 mug.rotation.z=a ? .27*a*Math.sin(u*9) : 0
 if(!steamHeart.visible)return
 steamHeart.scale.setScalar(reduced?.16:.22*a)
 steamHeart.position.y=reduced?.5:.25+u*.86
 steamHeart.rotation.y=.23
}
const delight=group(bot)
const pixelHearts=leds.map(led=>{
 const o=shape(delight,candyMesh,new T.MeshBasicMaterial({color:0xff6581}),led.position.x,.06,.351)
 o.scale.setScalar(.093);return o
})
const hearts=Array.from({length:5},(_,i)=>{
 const pink=new T.MeshStandardMaterial({color:i%2?0xff9438:0xff385f,emissive:i%2?0xff6c0b:0xff1840,emissiveIntensity:.7,roughness:.34})
 const o=shape(delight,candyMesh,pink)
 return o
})
delight.traverse(o=>{o.castShadow=o.receiveShadow=false})
function celebrate(progress,reduced,shower){
 const on=progress>=0&&progress<1
 delight.visible=on
 for(const eye of leds)eye.visible=!on
 if(!on)return
 const lift=reduced?1:Math.sin(Math.PI*progress)**.8
 bot.rotation.y+=lift*.34
 bot.rotation.z+=reduced?0:lift*.231*Math.sin(5*Math.PI*progress)
 bot.position.y+=reduced?0:.132*lift
 wings.forEach((wing,i)=>wing.rotation.z+=(i?1:-1)*lift*1.16)
 hearts.forEach((o,i)=>{
  const u=reduced?.5:(progress-i*.112)/.55
  o.visible=shower&&u>0&&u<1&&(!reduced||i<3)
  if(!o.visible)return
  const side=reduced?(i-1):i%2?-1:1
  o.position.set(side*(.417+.475*u)+.05*Math.sin(i*2),.2+(reduced?1.28-.53*Math.abs(side):1.78*u),.49)
  o.rotation.set(-.32,.28*Math.cos(3*u),-.29*side)
  o.scale.setScalar((i%2?.139:.215)*Math.sin(u*Math.PI)**.64)
 })
}

const toys=[
 {button:el('.strum'),obj:acoustic,v:new T.Vector3(.098,1.452,.1),width:1.05,height:2.56},
 {button:el('.film'),obj:rig,v:new T.Vector3(.052,1.122,.126),width:1.34,height:2.12},
 {button:el('.sky-trip'),obj:view,v:new T.Vector3(0,.04,.32),width:4.16,height:1.93},
 {button:el('.flower-pot'),obj:plant,v:new T.Vector3(0,.916,.13),width:1.18,height:1.81}
]
for(const toy of toys){
 toy.began=-Infinity
 toy.button.addEventListener('click',()=>{
  toy.began=performance.now()
  discoveries.add(toy)
  if(discoveries.size===toys.length){
   discoveries.clear()
   surprise=toy.began+(motion.matches?0:350)
  }
  start()
 })
}
let propsResting=false
function playProps(now){
 const small=motion.matches
 const age=(toy,ms=1530)=>Math.max(0,(now-toy.began)/(small?1020:ms))
 const u=age(toys[0]),v=age(toys[1])
 const skyAge=age(toys[2],2240),bloomAge=age(toys[3],2490)
 const reward=(now-surprise)/(small?1750:2350)
 const greeting=Math.max(0,(now-tappedAt)/1850)
 const mugAge=age(refill,1710)
 const done=Math.min(u,v,skyAge,bloomAge,reward,greeting,mugAge)>=1
 if(propsResting&&done)return false
 propsResting=done
 sip(mugAge,small)
 fly(skyAge,small)
 flower(bloomAge,small)
 const shower=reward>=0&&reward<1
 celebrate(shower?reward:greeting,small,shower)
 const ring=Math.min(u,1),shot=Math.min(v,1)
 const stroke=small?0:Math.sin(5*Math.PI*ring)*Math.sin(Math.PI*ring)**.72*(1-ring)*.325
 guitar.rotation.z=-.088+stroke
 guitar.position.y=.011+Math.abs(stroke)*.56
 strings.forEach((o,i)=>o.position.x=(i-2.5)*.026+stroke*.068*Math.cos(i+92*ring))
 tones.forEach((note,i)=>{
  const f=(u-.13*i)/.734
  note.visible=small?u<1:f>0&&f<1
  if(!note.visible)return
  const rise=small?.76-.183*i:f
  note.scale.setScalar(small?1.05:1.46*Math.sin(Math.PI*f)**.48)
  note.rotation.z=i%2?.31:-.23
  note.position.set((i===1?.555:i===2?-.49:-.747)+(small?0:.105*Math.sin(7*f+i)),.97+.035*i+rise*1.62,.558)
 })
 const aim=small?0:smooth(shot,0,.26)*(1-smooth(shot,.66,1))
 pan.rotation.y=-.27+.728*aim
 camBody.rotation.x=-.105-.243*aim
 viewfinder.rotation.y=-.28+.37*aim
 zoomBarrel.position.z=.34+.208*aim
 tally.color.set(v<1?0xff1508:0xeb4936)
 recordLED.scale.setScalar(v<1?1.85:1)
 reticle.rotation.set(small?-.27:0,small?.71:0,0)
 reticle.visible=small?v<1:v>.14&&v<.81
 reticle.scale.setScalar(small?1.32:1.82-.79*smooth(shot,.14,.47))
 cyan.color.set(v<.41?0x258def:0x00efa8)
 return !done
}
const sizedTargets=[...toys,refill,robot]
const hitTargets=[...deskPins,...sizedTargets]
const projected=new T.Vector3(),windowEdge=new T.Vector3()
for (const [i,{button}] of deskPins.entries()){
 function point(){signal=i+1;signalTime=t}
 function away(){signal=0}
 button.addEventListener('pointerenter',point);button.addEventListener('focus',point)
 button.addEventListener('pointerleave',away);button.addEventListener('blur',away)
}
// Compare two material passes of the same geometry. Only draw the second
// pass when requested, and scissor it to the visible portion of the stage.
const modelButton=el('.xray'),cut=el('#cut'),meter=el('#model-view'),openModel=el('.open-model')
let drafting=false
const blueprint=new T.ShaderMaterial({
 vertexShader:`
 varying vec3 wp;
 varying vec3 n;
 varying vec3 v;
 void main(){
  vec4 p=vec4(position,1.);
  vec3 normalLocal=normal;
  #ifdef USE_INSTANCING
   p=instanceMatrix*p;
   normalLocal=mat3(instanceMatrix)*normalLocal;
  #endif
  wp=(modelMatrix*p).xyz;
  n=normalize(normalMatrix*normalLocal);
  v=normalize(mat3(modelMatrix)*normalLocal);
  gl_Position=projectionMatrix*modelViewMatrix*p;
 }`,
 fragmentShader:`
 varying vec3 wp;
 varying vec3 n;
 varying vec3 v;
 void main(){
  vec3 a=wp*3.5;
  vec3 delta=max(fwidth(a),vec3(.0004));
  vec3 grid=(1.-smoothstep(vec3(0.),delta*1.1,abs(fract(a+.5)-.5)))*(1.-pow(abs(v),vec3(8.)));
  float edge=pow(1.-abs(normalize(n).z),2.15);
  float key=max(0.,dot(normalize(n),normalize(vec3(-.43,.85,.4))));
  float lines=max(grid.x,max(grid.y,grid.z));
  vec3 ink=mix(vec3(.034,.11,.32),vec3(.035,.41,.71),key);
  ink+=vec3(.14,.52,.6)*lines*.67;
  gl_FragColor=vec4(mix(ink,vec3(.56,1.,1.),edge),1.);
 }`
})
const decals=[]
office.traverse(o=>{if(o.isMesh&&(o.material.isShadowMaterial||o.geometry.type==='PlaneGeometry'&&o.material.transparent))decals.push(o)})
function draftingMode(on){
 drafting=on
 modelButton.setAttribute('aria-pressed',String(on))
 meter.hidden=!on
 wrapper.classList.toggle('drafting',on)
 start()
}
modelButton.onclick=()=>draftingMode(!drafting)
cut.oninput=start
el('.exit-model').onclick=()=>{draftingMode(false);modelButton.focus({preventScroll:true})}
openModel.onclick=()=>{draftingMode(true);wrapper.scrollIntoView({behavior:motion.matches?'instant':'smooth'});modelButton.focus({preventScroll:true})}
document.addEventListener('keydown',e=>{if(drafting&&e.key==='Escape'&&!el('dialog[open]'))draftingMode(false)})
extras.addEventListener('click',()=>{if(drafting)draftingMode(false)})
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
 height=labMode?Math.max(5.04,3.4/asp):Math.max(innerWidth<=760?8.69:8.64,(innerWidth<=760?8.95:11.56)/asp)
 Object.assign(cam,{top:height/2,bottom:-height/2,right:height*asp/2,left:-height*asp/2});cam.updateProjectionMatrix()
 if(labMode){cam.position.set(.46,3.5,10);cam.lookAt(0,1.99,0)}
 else{cam.position.set(4.72,7.36,12.65);cam.lookAt(innerWidth<=760?-.21:-.96,2.52,.38)}
 }
 resize()
 let state={draw(){
  if(!hasMap||r.getContext().isContextLost())return
  r.render(scene,cam)
  if(!labMode){
   if(modelButton.hidden)modelButton.hidden=openModel.hidden=false
   if(drafting){
    const triangles=r.info.render.triangles
    const label=triangles.toLocaleString('en-US')+(isEn?' triangles':' 个三角面')
    if(el('#facets').textContent!==label)el('#facets').textContent=label
    const x=Math.round(w*(1-Number(cut.value)/100))
    if(x<w){
     const hidden=decals.filter(o=>o.visible)
     hidden.forEach(o=>o.visible=false)
     r.setScissor(x,0,w-x,h);r.setScissorTest(true)
     scene.overrideMaterial=blueprint
     r.shadowMap.enabled=false
     try{r.render(scene,cam)}finally{
      r.shadowMap.enabled=true;scene.overrideMaterial=null;r.setScissorTest(false)
      hidden.forEach(o=>o.visible=true)
     }
    }
   }
   const axis=windowEdge.set(1,0,0).applyMatrix4(view.matrixWorld).project(cam)
   projected.set(0,0,0).applyMatrix4(view.matrixWorld).project(cam)
   const angle=Math.atan2((projected.y-axis.y)*h,(axis.x-projected.x)*w)
   for(const {button,obj,v} of hitTargets){
    projected.copy(v).applyMatrix4(obj.matrixWorld).project(cam)
    let x=(projected.x+1)*w/2,y=(1-projected.y)*h/2
    // Keep the link clear of the moving face, including small touch screens.
    if(button===botPin){x+=Math.max(24,.62*h/height);y-=Math.max(36,.54*h/height)}
    button.style.transform='translate3d('+x.toFixed(0)+'px,'+y.toFixed(0)+'px,0) translate(-50%,-50%)'+(obj===view?' rotate('+angle+'rad)':'')
   }
   greet.style.width=greet.style.height=1.63*h/height+'px'
   for(const prop of sizedTargets){
    prop.button.style.width=Math.max(44,prop.width*h/height)+'px'
    prop.button.style.height=Math.max(44,prop.height*h/height)+'px'
   }
   extras.hidden=dial.hidden=false
  }
  if(!div.classList.contains('ready'))div.classList.add('ready')
 },resize}
 r.domElement.addEventListener('webglcontextlost',e=>{
  e.preventDefault();div.classList.remove('ready');if(labMode)deck.hidden=true
  if(!labMode){modelButton.hidden=openModel.hidden=true;draftingMode(false);roomLost=true;target=night>=.5?1:0;theme()}
 })
 r.domElement.addEventListener('webglcontextrestored',()=>{resize();if(!labMode){roomLost=false;theme()}start()})
 return state
}
let a,b,skipLab=false,roomLost=false
function theme(){
 toys[2].button.setAttribute('aria-label',target?(isEn?'Send a shooting star over Shanghai':'点亮上海夜空的流星'):(isEn?'Fly a paper plane over Shanghai':'放飞上海窗外的纸飞机'))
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
 coder.head.rotation.set(-.332+.034*Math.sin(t*1.17)+my*.077,-.315+.055*Math.cos(t*.72)+mx*.209,-.018+greeting*.059*Math.cos(t*5))
 coder.hands[0].rotation.z=.231+greeting*.329*Math.sin((t-hello)*9.12)+.05*Math.sin(t*2.52)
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
// Scrolling, scrubbing and dragging are independent of the ambient pose.
const deck=el('.scan-deck'),scrub=el('#slice'),percent=el('#percent')
let depth=null,spin=0,turnAt=-Infinity,drag=null
scrub.addEventListener('input',()=>{depth=Number(scrub.value)/100;start()})
el('.turntable').addEventListener('click',()=>{
 if(motion.matches){spin+=Math.PI/2;turnAt=-Infinity}
 else turnAt=performance.now()
 start()
})
scanner.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0)return
 drag={x:e.clientX,origin:spin}
 turnAt=-Infinity
 scanner.setPointerCapture(e.pointerId)
})
scanner.addEventListener('pointermove',e=>{
 if(!drag||!e.isPrimary)return
 spin=drag.origin+(e.clientX-drag.x)*.019
 start()
})
scanner.addEventListener('lostpointercapture',()=>{drag=null})
function draw(now){
 running=false
 if(document.hidden||document.querySelector('dialog[open]'))return
 if(now-last<31&&(playing||!propsResting)){start();return}
 const dt=Math.min(70,now-last);last=now
 if(playing)t+=dt*.001
 const bounds=el('#about').getBoundingClientRect()
 const top=hero.getBoundingClientRect().bottom>0
 const next=bounds.top<innerHeight&&bounds.bottom>0
 if(top||next){
 if(playing){mx+=(px-mx)*.116;my+=(py-my)*.116;if(Math.abs(px-mx)<.003)mx=px;if(Math.abs(py-my)<.003)my=py}
 const blink=playing&&(t+.8)%4.36<.084
 eyes.forEach(e=>e.visible=blink)
 if(top&&a&&!roomLost){
 night=playing?night+(target-night)*(1-Math.exp(-dt*.008)):target
 if(Math.abs(night-target)<.004)night=target
 pose();const reacting=playProps(now);a.draw()
 if(reacting)start()}
 if(next&&a&&!skipLab){
 try{
 if(!b)b=setup(scanner,lab,true)
 let step=Math.min(1,Math.max(0,(innerHeight*.04-bounds.top)/Math.max(1,bounds.height-innerHeight)))
 const s=depth??(playing&&bounds.height>innerHeight+2?.1+.79*step:.36)
 const turn=Math.max(0,Math.min(1,(now-turnAt)/1370))
 if(turn<1)start()
 const rotation=spin+Math.PI*2*(turn*turn*(3-2*turn))
 scan.value=4.25*s;plane.constant=-scan.value;bar.position.y=scan.value;bar.visible=s>.01&&s<.99
 stand.g.rotation.y=duplicate.rotation.y=rotation+.206*Math.sin(t*.77)+mx*.186;stand.head.rotation.x=projectedHead.rotation.x=-.12
 const value=String(Math.round(s*100))
 if(scrub.value!==value)scrub.value=value
 if(percent.textContent!==value+'%')percent.textContent=value+'%'
 dots.rotation.y=t*.16;orbits.visible=bar.visible
 orbits.rotation.y=t*1.16;orbits.position.y=scan.value
 b.draw()
 deck.hidden=!scanner.classList.contains('ready')
 }catch{skipLab=true;scanner.classList.remove('ready');deck.hidden=true}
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
 document.addEventListener('close',start,true)
 theme();start()
}catch(err){dial.hidden=false;theme();console.warn('Static studio preview enabled.')}
