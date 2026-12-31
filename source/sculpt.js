// Local axes are ear-to-ear, up, forward. Units are 1/510 of a studio unit.
// All landmarks, hair locks and optical parts have depth and work from either side.
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const {sin,cos,abs,pow,exp,PI,sqrt}=Math, V=(...p)=>new T.Vector3(...p), tau=2*PI
const smooth=T.MathUtils.smoothstep, clamp=T.MathUtils.clamp
const bump=(x,y)=>exp(-x*x-y*y)
const tables=new Map()
const color=n=>{if(!tables.has(n))tables.set(n,new T.Color(n));return tables.get(n)}
const mix=(a,b,k)=>color(a).clone().lerp(color(b),k)
const template=new Map()
export function makeHead(toy=false){
 if(!template.has(toy))template.set(toy,sculpt(toy))
 const head=template.get(toy).clone()
 const open=head.getObjectByName('eyes'),shut=head.getObjectByName('closed')
 head.blink=closed=>{open.visible=!closed;shut.visible=closed}
 return head
}
function sculpt(toy){
 const meshSets=new Map()
 function store(layer,geometry,tint){
  const a=geometry.attributes.position
  if(!geometry.attributes.color){
   const rgb=new Float32Array(a.count*3)
   for(let i=0;i<a.count;i++)color(tint).toArray(rgb,3*i)
   geometry.setAttribute('color',new T.BufferAttribute(rgb,3))
  }

  geometry.deleteAttribute('uv')
  if(!meshSets.has(layer))meshSets.set(layer,[])
  meshSets.get(layer).push(geometry)
 }
 function sheet(layer,n,m,point,closed=false){
  const pos=[],rgb=[],idx=[]
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const [x,y,z,c]=point(i/n,j/m)
   pos.push(x,y,z)
   const tint=c.isColor?c:color(c)
   rgb.push(tint.r,tint.g,tint.b)
   if(i<n&&j<m){
    const k=j*(n+1)+i
    idx.push(k,k+1,k+n+1,k+1,k+n+2,k+n+1)
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  g.setIndex(idx);g.computeVertexNormals()
  if(closed){
   const a=g.attributes.normal
   for(let i=0;i<=m;i++){
    const k=i*(n+1),d=V().fromBufferAttribute(a,k).add(V().fromBufferAttribute(a,k+n)).normalize()
    for(const t of [k,k+n])a.setXYZ(t,d.x,d.y,d.z)
   }
  }
  store(layer,g)
 }
 function oval(layer,c,x,y,z,w,h,d,angle=0,turn=0){
  const g=new T.SphereGeometry(1,16,10)
  g.scale(w,h,d);g.rotateZ(angle);g.rotateY(turn);g.translate(x,y,z)
  store(layer,g,c)
 }
 function cord(layer,c,path,r,loop=false){
  const curve=new T.CatmullRomCurve3(path.map(a=>V(...a)),loop)
  store(layer,new T.TubeGeometry(curve,Math.max(9,path.length*2),r,7,loop),c)
 }
 // Elevation, temple radius, center plane, front, rear. Jaw turns forward below the ears.
 const rows=[
  [-292,.1,144,145,143],[-289,25,141,166,116],[-276,58,121,185,71],
  [-255,91,110,198,37],[-224,130,80,203,-16],[-191,151,45,211,-59],
  [-150,165,23,213,-116],[-111,174,9,207,-184],[-62,185,2,215,-221],
  [-15,191,-3,215,-241],[38,194,-4,215,-246],[94,194,-9,211,-243],
  [164,190,-16,198,-235],[218,175,-21,173,-219],[267,146,-26,134,-189],
  [305,99,-26,79,-135],[324,53,-28,26,-85],[331,.1,-28,-27,-29]
 ]
 function station(y){
  let i=0
  while(i<rows.length-2&&y>rows[i+1][0])i++
  const a=rows[i],b=rows[i+1],p=rows[Math.max(i-1,0)],q=rows[Math.min(i+2,rows.length-1)]
  const d=b[0]-a[0],u=clamp((y-a[0])/d,0,1)
  return [1,2,3,4].map(k=>a[k]+(b[k]-a[k])*u*u*(3-2*u)+d*u*(1-u)*((1-u)*(b[k]-p[k])/(b[0]-p[0])-u*(q[k]-a[k])/(q[0]-a[0])))
 }
 const orbitWidth=toy?59:47,orbitHeight=toy?28:16.3,eyeX=toy?85:87
 function relief(x,y){
  const a=abs(x)
  const brow=11*bump((a-86)/68,(y-42)/23)
  const socket=-19*bump((a-eyeX)/63,y/34)
  const nose=31*bump(x/25,(y+63)/74)+10*bump(x/33,(y+4)/47)+33*bump(x/28,(y+96)/22)+21*bump((a-29)/16,(y+104)/18)-6*bump(x/40,(y+130)/13)
  const cheeks=14*bump((a-109)/63,(y+61)/49)
  const mouth=7*bump(x/68,(y+165)/33)-6*bump((a-68)/13,(y+160)/12)-5*bump(x/42,(y+202)/13)
  return brow+socket+nose*(toy?.69:1)+cheeks+mouth+5*bump(x/46,(y+232)/25)
 }
 function surface(x,y){
  const [r,edge,front]=station(y),k=sqrt(Math.max(0,1-x*x/(r*r)))
  return edge+(front-edge)*k*(1+.59*(1-k))+k*relief(x,y)
 }
 const skin=0xfac1a1
 sheet('clay',toy?100:150,toy?88:128,(u,v)=>{
  const a=tau*(u-.5),y=-292+623*v,[r,edge,,back]=station(y),x=r*sin(a),k=cos(a)
  const z=k>0?surface(x,y):edge+(edge-back)*k
  const X=abs(x),front=smooth(k,0,.46)
  const warmth=.34*bump((X-112)/54,(y+70)/35)+.22*bump(x/46,(y+109)/20)
  const shade=.39*bump((X-eyeX)/65,(y-3)/33)+.23*bump(x/50,(y+120)/11)+.21*bump(x/51,(y+197)/14)
  const c=mix(skin,0xf26b5a,warmth*front)
  c.lerp(color(0x952d25),Math.min(.64,shade*front+.43*smooth(y,106,220)+.26*(1-smooth(y,-291,-231))))
  return [x,y,z,c]
 },true)
 for(const s of [-1,1]){
  // Outer helix, bowl and tragus.
  oval('clay',0xe9a07c,s*191,-59,1,41,75,31,-s*.24)
  oval('clay',0xc06a54,s*203,-51,21,23,47,14,-s*.28,s*.47)
  cord('clay',skin,[[s*175,-13,24],[s*192,4,25],[s*215,5,21],[s*231,-15,14],[s*224,-66,16],[s*203,-104,22],[s*181,-113,21]],9)
  cord('clay',0xf0a47f,[[s*191,-82,30],[s*207,-54,34],[s*212,-32,31],[s*202,-24,32]],6)
  oval('clay',skin,s*183,-64,33,10,18,9)
  const nz=surface(21,-113)
  oval('clay',0x713327,s*21,-113,nz-1,8,2.8,4,s*.16,s*.4)
  // Almond opening is a slice of a convex eye. The iris follows the corneal arc.
  function eye(a,h){
   const x=s*(eyeX+a*orbitWidth)
   const y=4*a+(h+.11)*orbitHeight*pow(Math.max(0,1-a*a),.72)
   const w=(1-a*a)*(1-h*h)
   return [x,y,surface(x,y)+1.2+11*w]
  }
  sheet('eyes',toy?34:44,22,(u,v)=>{
   const a=s*(2*u-1),h=2*v-1,[x,y,z]=eye(a,h)
   const R=toy?32:20.1,r=Math.hypot(abs(x)-eyeX+2.5,y-4)/R
   const c=mix(0xffeddd,0xb3705c,.66*smooth(abs(a),.64,1)+.41*smooth(h,.24,1))
   c.lerp(mix(0x241824,0x8b5239,(1-h)*.42).lerp(color(0x1e1420),smooth(r,.7,.96)),1-smooth(r,.98,1.04))
   c.lerp(color(0x17141b),1-smooth(r,.44,.55))
   return [x,y,z,c]
  })
  for(const [dx,h,r] of [[-7,.41,4.4],[6,.1,1.95]]){
   const [x,y,z]=eye((dx*s-3)/orbitWidth,h)
   oval('eyes',0xfffdf5,x,y,z+.9,r,r,2.3)
  }
  for(const side of [-1,1]){
   sheet('eyes',28,3,(u,v)=>{
    const a=s*(2*u-1),[x,y,z]=eye(a,side)
    const height=(side===1?(toy?11:7.6):2.2)*pow(sin(PI*u),.52)
    return [x,y+height*(v-(side===1?.42:.68)),z+1+sin(v*PI),side===1?0x30191b:0x9e5541]
   })
  }
  const crescent=[]
  for(let i=0;i<=12;i++){
   const a=i/6-1,x=s*(eyeX+a*orbitWidth),y=6-10*a*a
   crescent.push([x,y,surface(x,y)+3])
  }
  cord('closed',0x361e19,crescent,3.6)
  // Brows have an arched ridge and tapered ends.
  sheet('clay',26,6,(u,v)=>{
   const a=s===1?u:1-u,x=s*(31+126*a)
   const b=toy?68:53,y=b+12*sin(PI*a*.97)+6*a-6*pow(a,6)+(v-.5)*(toy?26:17)*pow(sin(PI*a),.68)
   return [x,y,surface(x,y)+1.5+6*sin(PI*v)*sin(PI*a),mix(0x281e24,0x573628,.26*v+.13*sin(u*57))]
  })
 }
 oval('clay',0x753e2b,-114,-122,surface(-114,-122),3.2,3.2,3.2)
 oval('clay',0x713720,65,145,surface(65,145),3,2,2)
 function smile(x){return -163+6*x*x+4*pow(x,6)}
 for(const top of [true,false]){
  sheet('clay',40,8,(u,v)=>{
   const a=2*u-1,x=69*a,h=top?v:1-v
   const y=smile(a)+(top?10+3*bump((abs(a)-.28)/.17,0): -16)*h*pow(1-a*a,.87)
   const c=mix(top?0xbb6454:0xdb7a63,top?0xdd7d69:0xf7a384,h)
   return [x,y,surface(x,y)+.9+(4+3*sin(PI*h))*(1-h*h)*(1-a*a),c]
  })
 }
 cord('clay',0x602625,Array.from({length:21},(_,i)=>{
  const a=i/10-1,x=69*a,y=smile(a)
  return [x,y,surface(x,y)+2+4.6*(1-a*a)]
 }),2.1)
 // Transparent, softly squared lenses. The fittings sit above the glass.
 const gold=0xd89132
 const glassZ=(x,y)=>248-.0014*x*x+.042*y
 for(const s of [-1,1]){
  function rim(t,k=1){
   const f=n=>Math.sign(n)*pow(abs(n),.49)
   const y=-12+f(sin(t))*k*(toy?58:49),x=s*(96+f(cos(t))*k*(toy?81:74)+.036*y)
   return [x,y,glassZ(x,y)+2.2*(1-k*k)]
  }
  const ring=Array.from({length:56},(_,i)=>rim(tau*i/56))
  cord('metal',0xeec184,ring,toy?4.2:2.55,true)
  sheet('lens',52,5,(u,v)=>[...rim(s*u*tau,1-v*.998),0xfff4e3],true)
  cord('lights',0xfff8e6,Array.from({length:9},(_,i)=>rim(1.15+i*.13)),1.15)
  const end=toy?175:169
  cord('metal',gold,[[s*(end-11),4,glassZ(end-11,4)+4],[s*end,4,glassZ(end,4)+3],[s*195,5,201],[s*207,6,133],[s*208,7,51],[s*210,12,1],[s*205,-22,-32]],toy?6:4.4)
  oval('metal',gold,s*end,4,glassZ(end,4)+5,15,7,6,0,s*.42)
  oval('lights',0xffebae,s*end,5,glassZ(end,5)+11,3,2,2)
  oval('metal',gold,s*24,4,251,7,5,4)
  cord('metal',gold,[[s*25,-5,249],[s*24,-16,246],[s*28,-24,237],[s*30,-27,219]],2.6)
  oval('lens',0xffe2cf,s*28,-29,226,8,15,6,-s*.32)
 }
 cord('metal',gold,[[-24,4,250],[-12,9,256],[0,10,257],[12,9,256],[24,4,250]],toy?5.5:3.8)
 cord('lights',0xffefb8,[[-20,7,254],[0,12,260],[20,7,254]],1.1)
 // Undercut and swept locks. Vary both the cross-section and the bend of
 // each lock, so the outline, temples and the part also read in profile.
 const dark=0x151421, warm=0x43313a
 sheet('hair',84,35,(u,v)=>{
  const a=tau*(u-.5),f=cos(a),q=sin(a)
  const edge=12+162*Math.max(f,0)**1.5+13*sin(7*a)+4*cos(31*a)+143*Math.min(f,0)-41*bump((abs(q)-.975)/.029,(f-.28)/.26)
  const y=edge+v*(330.9-edge)
  const [r,m,z,b]=station(y)
  const d=(10+19*smooth(y,78,260))*(1-smooth(y,296,334))
  return [(r+d)*q,y+17*v*v,m+(f<0?m-b+d:(z-m)*(1+.59*(1-f))+d)*f,mix(0x18151f,0x3e2e30,.2+.18*sin(98*a-4*v))]
 },true)
 let id=0
 function lock(path,w,d,axis=[0,0,1],gloss=.8){
  const curve=new T.CubicBezierCurve3(...path.map(p=>V(...p)))
  const tint=mix(dark,warm,.07+.07*cos(++id*12.7))
  const up=V(...axis).normalize()
  const lockId=id
  const n=toy?9:12,m=toy?11:15
  let P,A,B,fade
  sheet('hair',n,m,(u,v)=>{
   if(!u){
    P=curve.getPoint(v)
    const tangent=curve.getTangent(v)
    A=V().crossVectors(tangent,up).normalize()
    B=V().crossVectors(A,tangent).normalize()
    fade=(.14+.88*pow(sin(PI*pow(v,.82)),.78))*(1-.99*v**6)
   }
   const a=u*tau,outer=cos(a)
   const p=P.clone().addScaledVector(A,w*fade*sin(a)).addScaledVector(B,d*fade*(outer+.044*cos(3*a)))
   const c=tint.clone().lerp(color(0x554451),gloss*(.34+.13*sin(a*4+.3))*(.36+.64*sin(v*PI))*Math.max(0,outer))
   return [...p.toArray(),c]
  },true)
  if(!toy&&w>18){
   // Directional fine strands curve out from the mass and taper to individual ends.
   const count=lockId<=58?3:6
   for(let i=0;i<count;i++){
    const angle=-1.15+2.3*(i+.35)/count,seed=sin(i*23.3+lockId*5.37)
    const tint=mix(0x191827,0x68505a,.12+.41*(i%3===1?1:.24)+.05*seed)
    let P,A,B,axis
    sheet('hair',4,12,(u,v)=>{
     if(u===0){
      const t=Math.min(.999,v*(1.02+.032*seed))
      const tangent=curve.getTangent(t),a=angle+.15*sin(PI*v+seed)
      A=V().crossVectors(tangent,up).normalize()
      B=V().crossVectors(A,tangent).normalize()
      const f=(.15+.91*pow(sin(PI*pow(t,.82)),.78))*(1-.75*t**6)
      P=curve.getPoint(t).addScaledVector(A,w*f*sin(a)).addScaledVector(B,d*f*cos(a))
      if(v>.5)P.addScaledVector(tangent,(9+12*seed)*v**5)
     }
     const r=(1.5+seed*.7)*(1-v*v)
     const p=P.clone().addScaledVector(A,r*cos(u*tau)).addScaledVector(B,r*sin(u*tau))
     return [...p.toArray(),tint]
    },true)
   }
  }
 }
 // Back of head and occipital fan, with overlapping tiers above the ears.
 for(let i=0;i<=16;i++){
  const a=1.18+3.92*i/16,S=sin(a),C=cos(a)
  const pos=(r,y,k=0)=>[r*sin(a+k),y,-27+1.13*r*cos(a+k)]
  const end=15+134*Math.min(C,0)+12*sin(i*7.3)
  lock([pos(108,262),pos(227,224,-.14),pos(218,58,-.09),pos(194-abs(C)*17,end)],37,21,[S,0,C],.45)
  lock([pos(38,332),pos(209,369,-.21),pos(231,162,-.12),pos(216+14*sin(i*9),64+46*Math.min(C,0)+23*cos(i*5))],46,28,[S,.4,C],.65)
 }
 // A second whorl bridges the crown to the back and breaks up the profile.
 for(let i=0;i<12;i++){
  const a=.8+4.7*i/11,S=sin(a),C=cos(a)
  const pt=(r,h,k=0)=>[r*sin(a+k),h,-8+r*cos(a+k)*1.19]
  lock([pt(15,321),pt(158,375+21*cos(i),-.33),pt(203,270,-.14),pt(218+17*sin(i*7),150+37*cos(i*5),.11)],49,30,[S*.7,.8,C*.7],.76)
  lock([pt(69,312),pt(180,332,-.27),pt(207,322,-.25),pt(238,235+27*sin(i*3),.16)],31,24,[S,.5,C])
 }
 // Successive sweeps from the offset part out to both temples.
 for(const s of [-1,1]){
  const p=(x,y,z)=>[s*x,y,z]
  for(let i=0;i<4;i++){
   const f=i/3
   lock([p(112,218,122),p(185+25*f,233,128-60*f),p(214+12*f,118,76-63*f),p(183+28*f,32+66*f,66-80*f)],30,21,[s*.88,0,.55])
  }
 }
 const locks=[
  [[30,192,147],[-38,226,209],[-66,152,243],[-45,89,225],32,23],
  [[49,195,171],[12,217,233],[-23,149,256],[1,113,237],27,20],
  [[36,213,170],[-38,276,233],[-111,162,243],[-99,90,203],34,28],
  [[15,212,150],[-75,262,189],[-167,182,193],[-149,81,162],36,26],
  [[-18,210,126],[-118,240,162],[-176,101,143],[-185,56,88],31,21],
  [[28,232,148],[-32,328,210],[-143,223,230],[-179,146,187],41,31],
  [[-8,253,125],[-91,311,160],[-174,229,180],[-218,112,94],37,25],
  [[48,242,174],[12,303,255],[-87,282,271],[-120,175,237],36,23],
  [[53,232,181],[5,278,246],[-78,211,268],[-65,104,245],26,18],
  [[49,182,153],[90,215,197],[141,156,196],[127,101,180],27,25],
  [[44,201,176],[82,233,236],[104,161,248],[89,104,223],29,21],
  [[55,223,168],[150,239,205],[167,138,170],[160,78,139],33,22],
  [[47,241,178],[127,279,244],[142,166,219],[200,126,147],32,25],
  [[50,239,161],[136,315,175],[175,211,153],[230,167,80],35,29],
  [[36,236,190],[108,339,224],[188,243,163],[231,216,80],34,25],
  [[20,257,147],[111,369,178],[179,250,121],[222,287,7],31,26],
  [[62,250,168],[35,339,226],[-120,310,161],[-185,263,102],42,30],
  [[39,224,155],[10,350,206],[-130,293,133],[-219,220,83],38,31],
  [[36,279,124],[-40,350,190],[-118,317,149],[-161,365,48],29,28],
  [[45,273,122],[5,380,150],[-61,321,90],[-134,417,16],34,34],
  [[42,273,99],[63,362,120],[-3,366,33],[-29,433,-42],35,28],
  [[63,273,79],[89,366,93],[135,345,18],[90,422,0],29,24],
  [[56,237,131],[103,365,138],[181,330,48],[203,315,-23],32,26],
  [[46,263,139],[-55,366,147],[-180,272,96],[-219,307,6],28,24],
  [[37,241,161],[31,309,230],[18,338,150],[-53,373,85],38,26]
 ]
 for(const [a,b,c,d,w,h] of locks)lock([a,b,c,d],w,h,[0,.18,1])
 for(const s of [-1,1]){
  lock([[s*166,141,79],[s*190,116,67],[s*199,56,64],[s*184,-37,64]],23,14,[s,.03,.18])
  lock([[s*177,147,29],[s*223,151,65],[s*212,91,34],[s*223,47,26]],26,15,[s,.04,.35])
  lock([[s*144,169,117],[s*209,163,127],[s*193,133,94],[s*196,58,100]],22,15,[s,.13,.57])
 }
 if(!toy){
  // Smaller ribbons break up the edge of the fringe in the adult portrait.
  for(let i=0;i<18;i++){
   const [a,b,c,d,w]=locks[i]
   const shift=(v,k,t)=>[v[0]+k*w,v[1]+t,v[2]+9]
   lock([a,shift(b,.35,8),shift(c,.68,-7),shift(d,.33,-14-8*sin(i))],7+4*(i%2),6,[0,.16,1],.9)
  }
 }
 const head=new T.Group()
 head.scale.set(toy?1/424:1/493,toy?1/574:1/510,toy?1/475:1/512)
 for(const [name,parts] of meshSets){
  const opts={vertexColors:true,side:T.DoubleSide}
  if(name==='lens')Object.assign(opts,{transparent:true,opacity:.075,depthWrite:false,roughness:.24})
  if(name==='metal')Object.assign(opts,{roughness:.26,metalness:.31})
  if(name==='hair')Object.assign(opts,{roughness:.62})
  const m=name==='lights'?new T.MeshBasicMaterial(opts):new T.MeshStandardMaterial(opts)
  const mesh=new T.Mesh(mergeGeometries(parts),m)
  mesh.name=name
  mesh.visible=name!=='closed'
  mesh.castShadow=['clay','hair'].includes(name)
  head.add(mesh)
  for(const part of parts)part.dispose()
 }
 return head
}
