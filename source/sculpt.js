import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import portraitURL from './blake-b.webp'

let finish
export const portraitReady=new Promise(resolve=>{finish=resolve})
// Decode the original B portrait once for the studio, scanner and figurine.
const atlas=new T.TextureLoader().load(portraitURL,()=>finish(true),undefined,()=>finish(false))
atlas.colorSpace=T.SRGBColorSpace
atlas.anisotropy=4
function shape(parent,geometry,material){
 const mesh=new T.Mesh(geometry,material)
 mesh.castShadow=mesh.receiveShadow=true
 parent.add(mesh)
 return mesh
}
export function patch(nx,ny,point){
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
let create
export function makeHead(){
 if(!create)create=buildPortrait()
 return create()
}
function buildPortrait(){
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
 const columns=140,rows=122
 const frontal=patch(columns,rows,(u,v)=>{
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
 const occiput=patch(70,rows,(u,v)=>{
  const t=(u-.5)*Math.PI,y=754-v*698
  const [l,r,z,,back]=station(y),c=Math.cos(t)
  const x=-Math.sin(t)*(r-l)*.5
  const hairline=431+148*c
  const scalp=y<hairline
  const tx=scalp?1316-39*c:496-40*c
  const ty=scalp?192+167*y/hairline:570+60*c
  // Share the temple contour so the original hair relief cannot leave pinholes.
  const pos=frontal.attributes.position
  const index=Math.round(v*rows)*(columns+1)+(u<.5?columns:0)
  const blend=1-smooth(Math.min(u,1-u),0,.09)
  const yy=455-y+(1-smooth(y,60,120))*(6*Math.sin(x*.061)+3*Math.cos(x*.112)+3)
  return [x+(pos.getX(index)-Math.sign(x)*(r-l)*.5)*blend,
   T.MathUtils.lerp(yy,pos.getY(index),blend),z+(back-z)*c,tx/1536,1-ty/1024]
 })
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
 return function portrait(){
  const head=new T.Group(),eyes=[]
  const skull=new T.Group()
  head.add(skull)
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
   const lid=new T.Group()
   skull.add(lid)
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
  head.blink=closed=>eyes.forEach(lid=>lid.visible=closed)
  return head
 }
}
