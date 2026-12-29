// Blake's Shanghai studio. Original scene, inspired by David Heckhoff's portfolio https://david-hckh.com/
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const el=s=>document.querySelector(s),hero=el('.stage'),scanner=el('.person'),motion=matchMedia('(prefers-reduced-motion: reduce)')
let playing=!motion.matches, pause=el('#pause'),isEn=document.documentElement.lang==='en',running=false,t=0,last=0,before=0,px=0,py=0,mx=0,my=0,sc=0,frame
const white=0xfff9ef,wood=0xcb9360,black=0x232338,blue=0x243965,orange=0xff812d,skin=0xffba84,hair=0x292337
const mats=new Map(),geo=new Map()
function material(m){if(m.isMaterial)return m;if(!mats.has(m))mats.set(m,new T.MeshStandardMaterial({color:m,roughness:.71}));return mats.get(m)}
function add(g,o,x=0,y=0,z=0){g.add(o);o.position.set(x,y,z);return o}
function group(g,...coords){return add(g,new T.Group(),...coords)}
function shape(g,geometry,m,...coords){let v=add(g,new T.Mesh(geometry,material(m)),...coords);v.castShadow=v.receiveShadow=true;return v}
function box(g,m,x,y,z,w,h,d,r=.05){let k=[w,h,d,r].join('-');if(!geo.has(k))geo.set(k,r?new RoundedBoxGeometry(w,h,d,2,Math.min(w/2,h/2,d/2,r)):new T.BoxGeometry(w,h,d));return shape(g,geo.get(k),m,x,y,z)}
const sphere=new T.SphereGeometry(1,28,20)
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
function figure(parent,seated){
 const g=group(parent),torso=group(g,0,1.35,0)
 cyl(torso,blue,0,.54,0,.45,.89,.52).scale.z=.78;ball(torso,blue,0,.95,0,.45,.19,.354)
 ball(torso,blue,0,.14,0,.514,.148,.406)
 cyl(torso,0xeae5de,0,1.105,0,.23,.09)
 cyl(torso,skin,0,1.19,0,.18,.24)
 const head=group(torso,0,1.865,0)
 ball(head,skin,0,-.045,.018,.734,.674,.672)
 ball(head,hair,0,.14,-.126,.782,.753,.73)
 for(const s of [-1,1]){
 ball(head,skin,.715*s,-.105,0,.132,.166,.105)
 ball(head,0xe68768,.755*s,-.106,.078,.065,.09,.025)
 let eye=group(head,.275*s,-.082,.626);eyes.push(eye);eye.rotation.y=s*.31
 ball(eye,0x322127,0,0,.012,.065,.099,.046);ball(eye,0xffffff,.022,.042,.05,.019)
 let ring=shape(head,new T.TorusGeometry(.205,.018,9,40),black,.283*s,-.068,.68);ring.rotation.y=s*.23;ring.scale.y=.87
 line(head,black,[.487*s,-.02,.63],[.77*s,.005,.02],.018)
 line(head,hair,[s*.18,.128,.671],[s*.359,.154,.603],.032)
 ball(head,0xf48b76,s*.443,-.243,.506,.094,.035,.018).rotation.y=s*.67
 ball(head,hair,.650*s,.169,.175,.11,.31,.224).rotation.z=s*.13
 }
 line(head,black,[-.084,-.044,.73],[.084,-.044,.73],.019)
 const smile=shape(head,new T.TorusGeometry(.121,.014,8,28,1.33),0x8e463f,0,-.186,.64);smile.rotation.z=-2.24;smile.rotation.x=-.46
 for(let i=0;i<7;i++){
 const x=(i-3)*.182;ball(head,hair,x,.514-.052*Math.abs(i-3)+.052*Math.sin(i*5),.405-.055*Math.abs(i-3),.228,.29+.065*Math.cos(i*3),.225).rotation.z=-.45
 }
 ball(head,hair,-.12,.71,.139,.292,.26,.282);ball(head,hair,.24,.694,.01,.31,.22,.32)
 const hands=[]
 for(const s of [-1,1]){
 const arm=group(torso,s*.43,.845,0)
 if(seated){
 line(arm,blue,[0,0,0],[s*.135,-.18,.224],.177)
 line(arm,skin,[s*.125,-.17,.245],[s*.09,-.105,.74],.123)
 const hand=ball(arm,skin,s*.09,-.105,.85,.15,.111,.172);hands.push(hand)
 line(g,black,[.236*s,1.469,.03],[.35*s,1.415,.782],.217)
 line(g,black,[.35*s,1.415,.785],[.36*s,.651,.89],.192)
 }else{
 line(arm,blue,[0,0,0],[s*.156,-.29,.014],.172)
 line(arm,skin,[s*.185,-.36,.012],[s*.227,-.832,.08],.12)
 ball(arm,skin,s*.228,-.922,.073,.137,.162,.131)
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
const office=group(room),coder=figure(office,true);coder.g.position.set(-.28,-.16,1.26);coder.g.rotation.y=Math.PI-.36
const study=group(office,0,0,-.18)
const floor=shape(office,new T.PlaneGeometry(30,26),new T.ShadowMaterial({opacity:.066}),0,-.025,0);floor.rotation.x=-Math.PI/2;floor.castShadow=false
for(let i=0;i<5;i++)box(office,[0xd97913,0xffcc4a,0xffa120,0xffcf5b,0xffb337][i],-.095,i*.014,1.41,7.49-i*.72,.07,5.52-i*.7,.033)
shade(office,0,.107,1.15,5.8,3.75,.49)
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
const chair=group(office,-.28,0,1.37)
box(chair,white,0,1.116,.008,1.121,.197,1.065,.095)
box(chair,0xfff6ea,0,1.567,.483,1.172,.991,.181,.088).rotation.x=.093
cyl(chair,0x746c76,0,.638,0,.093,.79)
for(let i=0;i<5;i++){let s=group(chair);s.rotation.y=i*2*Math.PI/5;line(s,0x746c76,[0,.324,0],[0,.213,.625],.052);ball(s,0x353343,0,.178,.628,.092,.082,.066)}
// Cork board with an original Shanghai skyline print and pinned notes.
const board=group(study,-.077,4.407,-1.023)
box(board,0xe7bb7b,0,0,0,3.365,1.431,.151,.063);box(board,0xb58c68,0,0,.08,3.202,1.266,.021)
const print=group(board,-.409,0,.11);print.rotation.z=.07
art(print,0,0,0,1.788,.977,(c,w,h)=>{
 c.fillStyle='#86c7e4';c.fillRect(0,0,w,h);c.fillStyle='#ffdc85';c.beginPath();c.arc(421,91,61,0,7);c.fill()
 for(let i=0;i<20;i++){c.fillStyle=i%2?'#5079a0':'#608db2';c.fillRect(i*31,145+(Math.cos(i*35)*51),30,200)}
 c.fillStyle='#30517e';c.fillRect(0,249,w,100);c.fillRect(311,55,27,230);c.fillRect(363,102,27,172);c.fillRect(309,38,9,32);c.fillRect(167,19,7,253)
 for(let y of [100,182]){c.beginPath();c.fillStyle='#df6259';c.arc(170,y,y==100?22:31,0,7);c.fill()}
 c.fillStyle='#fff';c.font='bold 24px monospace';c.fillText('SHANGHAI',420,298)
})
const note=group(board,1.031,-.051,.125);note.rotation.z=-.142
box(note,0xffedaa,0,0,0,.72,.77,.027,.01)
art(note,0,0,.02,.638,.622,(c,w,h)=>{c.fillStyle='#514d66';c.font='bold 148px monospace';c.fillText('AI +',120,236);c.fillText('GYM',144,425)})
for(const x of [-1.091,.953]){cyl(board,0xeb5842,x,.365,.173,.052,.116).rotation.x=1.57;ball(board,0xff6044,x,.367,.239,.084,.084,.058)}
// Bookshelf, cactus, coffee cup and kettlebell.
function cactus(g,x,y,z){cyl(g,white,x,y+.159,z,.21,.316,.143);line(g,0x62b96d,[x,y+.248,z],[x,y+.663,z],.101);line(g,0x8acd57,[x-.126,y+.437,z],[x-.177,y+.557,z],.069);line(g,0x8acd57,[x+.13,y+.405,z],[x+.15,y+.481,z],.063)}
box(study,0xe2b377,-2.746,4.04,-.73,1.41,.126,.573)
for(let i=0;i<4;i++)box(study,[blue,0x87badf,orange,0xf4ce57][i],-3.241+i*.154,4.446,-.71,.139,.66+.081*Math.sin(i*4),.362,.026)
cactus(study,-2.398,4.09,-.69)
cyl(study,orange,-2.088,2.02,.357,.167,.36,.161);cyl(study,0x5d3627,-2.088,2.201,.357,.144,.012)
shape(study,new T.TorusGeometry(.095,.031,9,30),orange,-2.266,2.013,.364)
const bell=group(study,2.276,1.812,.361);ball(bell,blue,0,.196,0,.236,.223,.221)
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
duplicate.traverse(o=>{if(o.isMesh){o.material=holo;o.castShadow=false;o.receiveShadow=false}})
lab.add(duplicate)
const plane=new T.Plane(new T.Vector3(0,1,0),0)
const clipped=new Map()
stand.g.traverse(o=>{if(o.isMesh){if(!clipped.has(o.material)){let m=o.material.clone();m.clippingPlanes=[plane];clipped.set(o.material,m)}o.material=clipped.get(o.material)}})
const bar=shape(lab,new T.TorusGeometry(1.115,.016,8,64),light,0,0,0);bar.rotation.x=1.57

function setup(div,scene,labMode){
 const r=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power',preserveDrawingBuffer:false})
 r.localClippingEnabled=labMode;r.shadowMap.enabled=!labMode;r.shadowMap.type=T.PCFSoftShadowMap
 let cam=new T.OrthographicCamera(-1,1,1,-1,.1,72)
 r.domElement.setAttribute('aria-hidden','true')
 div.append(r.domElement)
 function resize(){let w=div.clientWidth,h=div.clientHeight,asp=w/h;if(!w||!h)return
 r.setPixelRatio(Math.min(devicePixelRatio,1.65));r.setSize(w,h,false)
 let height=labMode?Math.max(5.25,3.4/asp):Math.max(6.99,(innerWidth<=760?6.48:10.95)/asp)
 Object.assign(cam,{top:height/2,bottom:-height/2,right:height*asp/2,left:-height*asp/2});cam.updateProjectionMatrix()
 if(labMode){cam.position.set(.6,3.8,10);cam.lookAt(0,1.945,0)}
 else{cam.position.set(5.14,7.44,11.35);cam.lookAt(innerWidth<=760?-.18:-.64,2.52,.26)}
 }
 resize()
 let state={draw(){if(r.getContext().isContextLost())return;r.render(scene,cam);div.classList.add('ready')},resize}
 r.domElement.addEventListener('webglcontextlost',()=>{div.classList.remove('ready');playing=false;pause.hidden=true})
 return state
}
let a,b
function draw(now){
 running=false
 if(now-last<30&&playing){start();return}
 const dt=Math.min(70,now-last);last=now
 if(playing)t+=dt*.001
 const bounds=el('#about').getBoundingClientRect()
 const top=hero.getBoundingClientRect().bottom>0
 const next=bounds.top<innerHeight&&bounds.bottom>0
 if(top||next){
 mx+=(px-mx)*.085;my+=(py-my)*.085
 const blink=playing&&t%4.36<.107?.12:1
 eyes.forEach(e=>e.scale.y=blink)
 if(top){
 office.rotation.y=mx*.116-.026;office.rotation.x=my*.034
 coder.head.rotation.y=-.38+.24*Math.sin(t*.81)+.23*mx
 coder.head.rotation.x=.03+.042*Math.sin(t*1.08)
 coder.torso.position.y=1.35+.013*Math.sin(t*2.3)
 coder.hands.forEach((v,i)=>v.position.y=-.095+.028*Math.sin(t*10+i*3))
 a.draw()}
 if(next){
 if(!b)b=setup(scanner,lab,true)
 let step=Math.min(1,Math.max(0,(innerHeight*.04-bounds.top)/Math.max(1,bounds.height-innerHeight)))
 const s=motion.matches&&!playing?.36:step
 scan.value=4.2*s;plane.constant=-scan.value;bar.position.y=scan.value;bar.visible=s>.01&&s<.99
 stand.g.rotation.y=duplicate.rotation.y=.28*Math.sin(t*.77)+mx*.21
 el('#percent').textContent=String(Math.round(s*100)).padStart(3,'0')
 b.draw()}
 if(playing)start()
 }
}
function start(){if(!running){running=true;frame=requestAnimationFrame(draw)}}
function button(){document.body.classList.toggle('paused',!playing);pause.setAttribute('aria-pressed',String(!playing));pause.setAttribute('aria-label',playing?(isEn?'Pause motion':'暂停动画'):(isEn?'Play motion':'播放动画'))}
try{
 if(motion.matches)playing=false
 if(!window.WebGL2RenderingContext) throw new Error('WebGL 2 unavailable')
 a=setup(hero,room,false)
 addEventListener('pointermove',e=>{if(playing){px=e.clientX/innerWidth*2-1;py=e.clientY/innerHeight*2-1}},{passive:true})
 addEventListener('scroll',start,{passive:true});addEventListener('resize',()=>{a.resize();b?.resize();start()})
 pause.addEventListener('click',()=>{playing=!playing;button();start()});pause.hidden=false
 button();start()
}catch(err){pause.hidden=true;console.warn('Static studio preview enabled.')}
