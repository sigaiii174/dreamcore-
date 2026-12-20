import {aqualis,cityFloor,destination} from './aqualis.js'
let city=null
import {afterlight,rise,doorZ} from './afterlight.js'
let revealAt=0,meadowEnd=null
import {landing} from './landing.js'
let swing=null
const unlocked=new Set()
import {meadow,village,cloudMap} from './meadow.js'
let updateMeadow=null
import {teddy,celebration} from './farewell.js'
let vignette=null,waveBear=null
function celebrate(star,n){
 keys={};book.open=false
 vignette=celebration({scene,cam,star,bear:waveBear,room:rooms[n],tone})
 $('bars').textContent='';$('bars').hidden=false
}
import {fort} from './fort.js'
import {flotilla} from './floats.js'
let haven=null,flock=null
import {bed} from './waking.js'
import {channel} from './channel.js'
import {lens} from './lens.js'
let pickup=0,tray,turn=0,tilt=0,tablet,eyeStart=new T.Vector3()
let swim=null,tablets=false,doze=0,bedtime=0
import {atmosphere} from './atmosphere.js'
import {book,echoes,recover} from './echoes.js'
let air,optional
recover()
import {toyHall,toys,bearSpot,deckHeight,castleBlocked} from './toyhall.js'
let hall=null
import {gloves} from './loft.js'
import {picture} from './haunt-view.js'
let portraits=[],viewHands,ride=null,upper=false,reach=0
import {scenery} from './scenery.js'
import {surface} from './waves.js'
let waves,activity=0
let details
function decor(){return details??=scenery({T,box,orb,mesh,texture,walls,height,parts,tile,paper,rug,wood})}
import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {Reflector} from 'three/examples/jsm/objects/Reflector.js'
const $=id=>document.getElementById(id),V=T.Vector3,C=T.Color,pi=Math.PI,{sin,cos,abs,min,max,floor}=Math
let seed=643,rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const r=new T.WebGLRenderer({antialias:true}),cam=new T.PerspectiveCamera(72,1,.045,1500),p=new V()
document.body.prepend(r.domElement)
const renderLens=lens(r,cam)
let vhs=false,mode=1,flashes=!matchMedia('(prefers-reduced-motion: reduce)').matches
try{vhs=localStorage.vhs==='true';mode=Number(localStorage.quality??1);flashes=JSON.parse(localStorage.flashes??String(flashes))}catch{}
cam.layers.enable(1)
let low=mode===0
function settings(){
 low=mode===0;r.shadowMap.enabled=!low
 $('vhs').checked=vhs;document.body.classList.toggle('tape',vhs)
 $('quality').selectedIndex=mode;$('flash').checked=flashes
 try{localStorage.vhs=vhs;localStorage.quality=mode;localStorage.flashes=flashes}catch{}
 resize()
}
$('vhs').onchange=e=>{vhs=e.target.checked;settings()}
$('flash').onchange=e=>{flashes=e.target.checked;settings()}
function quality(n){
 if(city?.moving||meadowEnd?.opening||vignette||ride||shot||doze||pickup){settings();return}
 mode=n;settings()
 if(!cin&&!shot){
 let pos=p.clone(),a=yaw,b=pitch,roof=city?.roof
 load(stage,true);city?.restore(roof);p.copy(pos);yaw=a;pitch=b;cam.rotation.set(b,a,0,'YXZ');orient()
 }
 say(['Potato','Normal','Ultra'][mode])
}
$('quality').onchange=e=>quality(e.target.selectedIndex)

let dirty=true
function resize(){dirty=true;r.setPixelRatio(low?.62:mode===2?min(2,max(1.25,devicePixelRatio)):min(devicePixelRatio,1.4));r.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
onresize=resize;resize()
settings();r.shadowMap.type=T.PCFSoftShadowMap
let scene,stage,clock=false,playing=false,elapsed=0,t=0,yaw=0,pitch=0,keys={},walls,actions,parts,lights,grass,eyes,man,sky,sun,ambient,water,shards,clocks,cin=0,steps=0,msg='',until=0,ending=false,muted=false,night=0
let audio,gain,wind,filter,echo
function sound(){
 if(audio)return audio.resume()
 audio=new AudioContext();gain=audio.createGain();gain.gain.value=muted?0:.45;gain.connect(audio.destination)
 echo=audio.createDelay();echo.delayTime.value=.34;let wet=audio.createGain();wet.gain.value=.38;echo.connect(wet);wet.connect(echo);wet.connect(gain)
 let b=audio.createBuffer(1,88200,44100),data=b.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=rnd()*2-1
 wind=audio.createBufferSource();wind.buffer=b;wind.loop=true;filter=audio.createBiquadFilter();filter.frequency.value=400;wind.connect(filter);filter.connect(gain);wind.start()
 for(let f of [55,55.3,82.41])tone(f,36000,.046)
}
function tone(f,d,v,end=f){
 if(!audio)return
 let o=audio.createOscillator(),g=audio.createGain(),a=audio.currentTime
 o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(end,a+d);g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(v,a+min(.018,d/4));g.gain.exponentialRampToValueAtTime(.0001,a+d)
 o.connect(g);g.connect(gain);if(d<100)g.connect(echo);o.start();o.stop(a+d)
}
function texture(draw,n=512){
 let c=document.createElement('canvas');c.width=c.height=n;draw(c.getContext('2d'),n)
 let m=new T.CanvasTexture(c);m.wrapS=m.wrapT=T.RepeatWrapping;m.colorSpace=T.SRGBColorSpace;m.anisotropy=4;return m
}
function fabric(base,type){
 return texture((g,n)=>{
 g.fillStyle=base;g.fillRect(0,0,n,n)
 for(let i=0;i<62000;i++){g.fillStyle=rnd()<.5?'#00000012':'#ffffff22';g.fillRect(rnd()*n,rnd()*n,2,2)}
 for(let x=0;x<n;x+=64)for(let y=0;y<n;y+=64){
 if(type==1){g.strokeStyle='#85684440';g.strokeRect(x+6,y+6,52,52);g.font='23px serif';g.fillStyle='#88522270';g.fillText('✥',x+22,y+40)}
 if(type==2){g.fillStyle='rgba(22,104,121,'+rnd()*.18+')';g.fillRect(x,y,64,64);g.strokeStyle='#819798';g.lineWidth=3;g.strokeRect(x,y,64,64);g.strokeStyle='#fff9';g.lineWidth=1;g.strokeRect(x+2,y+2,60,60)}
 if(type==3){g.fillStyle='#56504988';g.fillRect(x,y,64,2);g.fillRect(x,y+3,64,1)}
 }
 })
}
const paper=fabric('#efd9ad',1),tile=fabric('#f3f6eb',2),wood=fabric('#fff4de',3),rug=fabric('#914741',1),turf=fabric('#96b34f',0)
const dial=texture((g,n)=>{g.fillStyle='#fff4d8';g.fillRect(0,0,n,n);g.translate(256,256);g.fillStyle='#261c19';g.font='46px Georgia';g.textAlign='center'
for(let i=1;i<=60;i++){g.rotate(pi/30);g.fillRect(-3,-241,6,i%5?10:24);if(i%5==0){g.save();g.translate(0,-182);g.rotate(-i*pi/30);g.fillText(i/5,0,15);g.restore()}}
})
const arrows=texture(g=>{
 g.translate(256,256);g.rotate(pi/4);g.fillStyle='#fff36b';g.strokeStyle='#c39719';g.lineWidth=9
 g.beginPath();g.roundRect(-174,-174,348,348,20);g.fill();g.stroke();g.rotate(-pi/4)
 g.fillStyle=g.strokeStyle='#987316';g.lineWidth=29
 for(let i=0;i<3;i++){
 g.rotate(2*pi/3);g.beginPath();g.arc(0,0,108,-1.47,-.21);g.stroke()
 g.beginPath();g.moveTo(69,-38);g.lineTo(110,25);g.lineTo(148,-38);g.fill()
 }
})
function signs(){
 const mat=new T.MeshBasicMaterial({map:arrows,alphaTest:.5,side:T.DoubleSide})
 for(let [x,z] of [[4.9,10],[9,-14],[17,-41],[25,-67],[34,-81],[-12,-24]]){
 let y=height(x,z)
 box(x,y+1,z,.1,2.7,.1,0x939998,true)
 let o=mesh(new T.PlaneGeometry(1.86,1.86),mat);o.position.set(x,y+2.35,z+.08);o.rotation.y=-.22;o.castShadow=true
 }
}
let hands=[],bob,mirror,rings=[],stride=0
function mechanism(g){
 for(let [radius,width,color] of [[1.05,.07,0xe4ac52],[.97,.016,0x704526],[.71,.008,0xbda270]]){
 let ring=mesh(new T.TorusGeometry(radius,width,8,64),new T.MeshStandardMaterial({color}),g);ring.position.z=.14
 }
 for(let [len,w,color] of [[.5,.075,0x211313],[.79,.042,0x231613],[.9,.018,0xa51409]]){
 let hand=mesh(new T.BoxGeometry(w,len+.19,.012).translate(0,len/2-.095,0),new T.MeshBasicMaterial({color}),g)
 hand.position.z=.16+hands.length*.02;hands.push(hand)
 }
 orb(0,0,.24,.079,.079,.04,0xc89034,g)
 bob=new T.Group();g.add(bob)
 let stem=mesh(new T.CylinderGeometry(.02,.02,1.6),new T.MeshStandardMaterial({color:0xd9ac63}),bob)
 stem.position.set(0,-.8,-.12);orb(0,-1.55,-.12,.21,.21,.05,0xd7a242,bob)
}
function polish(w,d,x,z,parent=scene){
 if(mode!==2)return
 mirror=new Reflector(new T.PlaneGeometry(w,d),{textureWidth:1024,textureHeight:768,color:0xaaaaaa,multisample:0})
 mirror.rotation.x=-pi/2;mirror.position.set(x,.006,z);parent.add(mirror)
 mirror.material.transparent=true;mirror.material.opacity=.32
 mirror.material.fragmentShader=mirror.material.fragmentShader.replace(/gl_FragColor = vec4\( blendOverlay.*;/,'gl_FragColor = vec4(base.rgb,0.32);')
}
function basin(){
 water=mode!==2?mesh(new T.PlaneGeometry(144,swim?220:180),new T.MeshBasicMaterial({color:stage==="channel"?0x105660:0x379ea6,transparent:true,opacity:.68,side:T.DoubleSide})):
 new Reflector(new T.PlaneGeometry(144,swim?220:180),{textureWidth:mode===2?1024:512,textureHeight:mode===2?1024:512,color:0x338e9b,multisample:0})
 scene.add(water);water.rotation.x=-pi/2
 water.material.transparent=true
 waves=surface(water.material,mode,walls,swim?(x,z)=>swim.wall(x,z)||swim.deck(x,z):null)
 if(mode===2&&swim){
 const underside=mesh(new T.PlaneGeometry(144,swim?220:180),new T.MeshBasicMaterial({side:T.BackSide,color:0x8be4dd,transparent:true,opacity:.48}))
 underside.rotation.x=-pi/2
 }
}
// Logical -Z measures travel along the floor. Every metre stores a local
// coordinate frame shared by the corridor mesh and the walking camera.
let path=[],layout=Math.random(),rooms=[]
const Q=T.Quaternion
let shortcut=false,stars=0,prizes=[]
function playHint(){
 if(ride)return 'PLAYROOM   ·   Spiral slide'
 const remaining=toys.filter((_,i)=>!(stars&(1<<i)))
 const target=remaining.length?remaining[0]:[bearSpot[0],0,bearSpot[1],'Wake the bear']
 let [x,y,z,label]=target
 if(y>6&&!upper){x=0;z=-46;label='Stairs behind the castle'}
 const a=Math.atan2(x-p.x,p.z-z)+yaw
 return '★ '+(3-remaining.length)+'/3   ·   '+label+'   ·   '+Math.round(Math.hypot(x-p.x,p.z-z))+' m   '+(cos(a)>.85?'↑':cos(a)<-.85?'↓':sin(a)>0?'→':'←')
}
function prize(){
 let star=new T.Shape()
 for(let j=0;j<10;j++){let a=j*pi/5,r=j%2?.54:1.2;star[j?'lineTo':'moveTo'](r*sin(a),r*cos(a))}
 star.closePath()
 let o=mesh(new T.ExtrudeGeometry(star,{depth:.26,bevelThickness:.08,bevelSize:.08,bevelSegments:2}),new T.MeshStandardMaterial({color:0xffcc24,emissive:0xff9511,emissiveIntensity:.75}))
 return o
}
function playroom(){
 scene.fog=new T.FogExp2(0xb6a3bd,.03);scene.background=new C(0x9588a6)
 ambient.color.set(0xffdfdf);ambient.groundColor.set(0xb19ec8);ambient.intensity=.93
 sun.intensity=.42
 p.set(0,1.65,7);pitch=.20;yaw=-.095
 hall=toyHall({scene,mesh,orb,box,texture,walls,low})
 rooms=[scene,scene,scene,hall.bearRoom];waveBear=hall.wave
 lamp(-9,12,-5,0xffcb98,62,20);lamp(1,13,-21,0xffdeb3,91,26);lamp(16,12,-4,0xffcb9a,64,22)
 toys.forEach(([x,y,z],i)=>{
 const o=prize();o.position.set(x,y,z);o.visible=!(stars&(1<<i));prizes.push(o)
 action(x,z,'Take star '+(i+1),()=>{
 if(!o.visible)return
 stars|=1<<i;save();celebrate(o,i)
 },2.3)
 actions.at(-1).toy=i
 })
 for(let j=0;j<2;j++){
 action(j?3:0,-25,j?'Ride yellow slide':'Ride spiral slide',()=>{ride={u:0,j};keys={};tone(387,.94,.13,110)},1.64)
 actions.at(-1).slide=true
 }
 action(...bearSpot,'Wake the bear',()=>{if(stars!==7)return say(playHint());celebrate(null,3)},3.5)
}
function onSlide(dt){
 ride.u=min(1,ride.u+dt*(ride.j?.56:.33))
 const curve=hall.paths[ride.j],u=ride.u
 p.copy(curve.getPointAt(u))
 const tangent=curve.getTangentAt(u)
 yaw=Math.atan2(-tangent.x,-tangent.z);pitch=Math.asin(tangent.y)
 cam.rotation.set(pitch,yaw,-.08*sin(u*pi),'YXZ')
 if(u===1){p.set(ride.j?4:-1.6,1.65,ride.j?-9.65:-11.4);ride=null;upper=false;yaw=pi;pitch=0;keys={}}
}
function giant(){
 scene.fog=new T.FogExp2(0x372031,.043);scene.background=new C(0x201625)
 ambient.intensity=.68;sun.intensity=.48
 const frame=(a,b,c)=>new Q().setFromEuler(new T.Euler(a,b,c,'YXZ'))
 const roll=layout*2*pi,turn=layout<.5?-1:1
 let orientations=[frame(0,0,roll),frame(.36*sin(roll),.58*turn,roll+turn*pi*.61),frame(0,0,pi),frame(.64*turn,-.52,roll-.7)]
 orientations.push(frame(.18,.37,roll+pi),frame(-.35,-.3,pi/2),frame(.25,.33,roll-.45))
 const end=orientations.length-1
 path=[];rooms=[]
 let center=new V()
 for(let i=0;i<=end*72+36;i++){
 let n=min(end,floor(i/72)),u=max(0,(i%72-36)/36)
 let q=orientations[n].clone().slerp(orientations[min(end,n+1)],u*u*(3-2*u))
 if(i)center.add(new V(0,0,-1).applyQuaternion(q.clone().slerp(path[i-1].q,.5)))
 path.push({q,c:center.clone()})
 }
 for(let n=0;n<=end;n++){
 let k=n*72,f=path[k],group=new T.Group();scene.add(group);rooms.push(group)
 group.position.copy(f.c);group.quaternion.copy(f.q)
 let first=scene.children.length,wi=walls.length
 const walnut=0x543029,gold=0xd39b57
 if([0,2,3].includes(n)){
 decor().atrium(n)
 if(!n)swing=landing({scene,box,orb,wood,rug,paper,action,walls,tone,opened:unlocked})
 }else{
 box(0,-.2,-18,48,.4,36,0xbb8863,false,wood)
 box(0,20,-18,48,.4,36,0x927562)
 box(0,.026,-18,3,.04,36,0xffffff,false,rug)
 for(let s of [-1,1]){
 for(let z of [-7.5,-28.5])box(s*24,10,z,.4,20,15,0xffffff,true,paper)
 box(s*24,13,-18,.4,14,6,0xffffff,false,paper)
 // Identical bays wrap out in the dark. Turning around leads back.
 box(s*72,-.16,-18,96,.32,6,0xa07957,false,wood)
 box(s*72,6,-18,96,.3,6,walnut)
 for(let z of [-15,-21])box(s*72,3,z,96,6,.35,0xffffff,true,paper)
 for(let j=28;j<120;j+=8){
 orb(s*j,5.62,-18,.28,.22,.28,0xffcf88,scene,true)
 for(let z of [-15.22,-20.78]){
 box(s*j,2,z,2.4,4,.18,walnut)
 box(s*j,2,z,2,3.55,.25,0x885538,false,wood)
 }
 }
 for(let z of [0,-36]){
 box(s*13.5,10,z,21,20,.36,0xffffff,true,paper)
 box(s*3.1,3.55,z,.36,7.1,.7,walnut,true)
 box(s*1.5,13.45,z,3,13.1,.42,walnut)
 }
 for(let y of [.35,3.8,19.5])for(let z of [-7.5,-28.5])box(s*23.65,y,z,.45,.6,15,walnut)
 for(let z=-3;z>-36;z-=5){
 if(z===-18)continue
 box(s*23.6,2,z,.36,4,.27,walnut)
 box(s*23.7,11,z,.55,10,3.6,walnut)
 box(s*23.35,11,z,.12,9.5,3.2,0xaac3cb)
 box(s*23.2,11,z,.2,9.6,.18,walnut)
 box(s*23.2,11,z,.2,.2,3.4,walnut)
 }
 if(n===4){
 for(let z of [-8,-27]){
 box(s*13,7,z,11,14,2,walnut,false,wood);walls.push([s*13,z+.5,5.83,1.83])
 for(let j=0;j<7;j++){
 box(s*13,j*2+.16,z+1,11,.27,2,walnut)
 for(let b=0;b<14;b++){
 let h=1.3+.3*cos(b*j+z)
 box(s*13-4.8+b*.73,j*2+.3+h/2,z+1.25,.67,h,1,[0x723239,0x366254,0xc58244][(j+b)%3],false,wood)
 }
 }
 }
 }else if(n===5){
 for(let z of [-7,-14,-21,-28]){
 box(s*9,8,z,6,16,.6,walnut,true,wood)
 face(s*9,10,z+.5,2.4)
 orb(s*9,4,z+.55,1.4,1.4,.22,gold)
 }
 }else if(n===6){
 for(let z of [-7,-16,-25]){
 box(s*11,9,z,10,18,.5,walnut,true,wood)
 box(s*11,9,z+.35,9,17,.4,0x201624)
 orb(s*8,6,z+.85,.55,.55,.5,gold)
 }
 }else{
 // Oversized upholstered chairs, one suspended from the ceiling.
 for(let z of [-10,-26]){
 let x=s*12,flip=(s===1)===(n%2===0)&&z===-26
 let piece=(a,y,b,w,h,d,c,solid=false)=>box(x+a,flip?20-y:y,z+b,w,h,d,c,solid&&!flip,wood)
 for(let a of [-3,3])for(let b of [-3,3])piece(a,2.5,b,.64,5,.64,walnut,true)
 piece(0,5,0,8,.75,8,walnut);piece(0,5.6,0,7.8,.65,7.8,n%2?0x435f59:0x892e36)
 for(let j=-3;j<=3;j++)piece(s*3.5,9,j,.42,7,.35,walnut)
 piece(s*3.5,12,0,.8,1,8,walnut)
 }
 }
 for(let z of [-9,-27]){
 box(s*2, .035,z,.07,.04,18,gold)
 box(s*4,15,z,.07,10,.07,walnut)
 orb(s*4,10,z,1.3,1,1.3,0xffd18c,scene,true)
 }
 }
 // A door high in the wall and a second one small enough for a mouse.
 for(let [x,y,h] of [[-11,6,12],[8,0,1.1]]){
 box(x,y+h/2,-35.6,h*.54,h,.44,walnut)
 for(let j of [1,3])box(x,y+h*j/4,-35.3,h*.43,h*.39,.18,0x754338,false,wood)
 orb(x+h*.18,y+h*.45,-35,h*.035,h*.035,h*.035,gold)
 }
 // Suspended brass orrery and wall panelling
 for(let j=0;j<3;j++){
 let band=mesh(new T.TorusGeometry(3+j*.52,.085,6,56),new T.MeshStandardMaterial({color:gold}))
 band.position.set(0,11,-18);band.rotation.set(.3+j*.54,j*.8,n+j)
 }
 orb(0,11,-18,1.52,1.52,1.52,0xffdf99,scene,true)
 box(0,16,-18,.11,8,.11,gold)
 for(let s of [-1,1]){
 for(let j=4;j<=23;j+=2){
 box(s*j,2.2,-35.62,.16,4.4,.16,walnut)
 box(s*(j+.9),2.2,-35.77,1.7,3.8,.12,0x714338,false,wood)
 }
 for(let y of [.22,4.39])box(s*13.5,y,-35.66,21,.29,.45,walnut)
 }
 for(let s of [-1,1]){
 box(s*3.9,2.1,-35.28,1.55,1.84,.12,gold)
 portraits.push(picture(scene,texture,s*3.9,2.1,-35.19,0))
 }
 if(!n)box(0,4,0,6,8,.4,walnut,true)
 if(n===end){box(0,3.5,-36,6,7,.5,walnut,true);face(0,3,-35.6,1.4)}
 }
 flush()
 for(let obj of scene.children.slice(first))group.add(obj)
 for(let i=wi;i<walls.length;i++)walls[i][1]-=k
 if(n===end)continue
 let vertices=[],uv=[],indices=[]
 for(let i=k+36;i<=k+72;i++){
 let {q,c}=path[i]
 for(let [x,y,u] of [[-3,0,0],[3,0,6],[3,7,13],[-3,7,19],[-3,0,26]]){
 vertices.push(...new V(x,y,0).applyQuaternion(q).add(c).toArray());uv.push(u/3,i/3)
 }
 if(i>k+36)for(let j=0;j<4;j++){
 let a=vertices.length/3-10+j;indices.push(a,a+1,a+5,a+1,a+6,a+5)
 }
 if(i%4===0){
 let arch=new T.Group();scene.add(arch);arch.position.copy(c);arch.quaternion.copy(q)
 for(let s of [-1,1])box(s*2.94,3.5,0,.16,7,.16,walnut)
 box(0,6.86,0,6,.22,.2,walnut);flush();arch.add(scene.children.at(-1))
 orb(0,6.6,0,.38,.16,.25,0xffcf88,arch,true)
 }
 }
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(indices);geo.computeVertexNormals()
 mesh(geo,new T.MeshStandardMaterial({color:0xffffff,map:paper,side:T.DoubleSide}))
 }
 lamp(0,0,0,0xffc18c,58,24)
 action(0,-467,'Enter the ticking house',()=>{load('house');save();say(hint(),7)})
 polish(47,35.9,0,-18,rooms[0])
}
function orient(){
 cam.position.copy(p)
 if(!(stage==='giant'))return
 let d=max(0,min(path.length-1.01,-p.z)),i=floor(d),a=path[i],b=path[i+1]
 let q=a.q.clone().slerp(b.q,d-i)
 cam.position.set(p.x,p.y,0)
 cam.position.applyQuaternion(q).add(a.c).addScaledVector(b.c.clone().sub(a.c),d-i)
 cam.quaternion.premultiply(q)
 const bay=min(rooms.length-1,floor((d+18)/72))
 const base=path[bay*72],local=d-bay*72
 const nearLamp=xs=>xs.reduce((a,b)=>abs(a-local)<abs(b-local)?a:b)
 const balcony=[0,2,3].includes(bay)
 let bulb=lights[0].position
 if(local>36||local<0){
 let f=path[min(path.length-1,Math.round(d/4)*4)]
 bulb.set(0,6.32,0).applyQuaternion(f.q).add(f.c)
 }else{
 if(stage==='giant'){
 if(bay===0&&p.x<-3.1)bulb.set(-6.9,3.32,-nearLamp([8,21,31]))
 else if(balcony)bulb.set(0,4.1,-nearLamp([4,16,29]))
 else bulb.set(0,9.3,-18)
 }else if(bay===3)bulb.set(0,11.4,-nearLamp([5,16,29]))
 else bulb.set(-3,7.63,-nearLamp([3,8,13,18,23,28,33]))
 bulb.applyQuaternion(base.q).add(base.c)
 }
 if(stage==="giant")rooms.forEach((g,n)=>g.visible=abs(n*72+18-d)<110||!!shot)
 if(mirror){
 let idx=min(rooms.length-1,floor((d+18)/72))
 mirror.visible=![0,2,3].includes(idx)
 rooms[idx].add(mirror)
 }
 if(stage==='giant'){
 lights[0].intensity=balcony?39:123
 lights[0].color.set(0xffbe72)
 }
}

function mesh(geo,mat,parent=scene){let o=new T.Mesh(geo,mat);parent.add(o);return o}
function box(x,y,z,w,h,d,color,solid=false,map=null){
 let geo=new T.BoxGeometry(),uv=geo.attributes.uv
 if(map)for(let i=0;i<24;i++){let face=floor(i/8);uv.setXY(i,uv.getX(i)*(face===0?d:w)/2,uv.getY(i)*(face===1?d:h)/2)}
 geo.scale(w,h,d);
 geo.translate(x,y,z)
 let key=color+'_'+(map?.id||0)
 ;(parts[key]??={color,map,list:[]}).list.push(geo)
 if(solid)walls.push([x,z,w/2+.33,d/2+.33])
}
function flush(){for(let {color,map,list} of Object.values(parts)){
 let o=mesh(mergeGeometries(list),new T.MeshStandardMaterial({color,map,roughness:map===tile?.2:stage==="play"?.29:.84,emissive:color===0xffba57?0xf59830:color===0xe0ffff?0xb5ffff:0}));o.castShadow=o.receiveShadow=true
}parts={}}
function orb(x,y,z,w,h,d,c,parent=scene,lit=false){
 let o=mesh(new T.SphereGeometry(1,22,14),lit?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c}),parent);o.scale.set(w,h,d);o.position.set(x,y,z);return o
}
function lamp(x,y,z,c,power,range){let l=new T.PointLight(c,power,range,1.6);scene.add(l);l.position.set(x,y,z);lights.push(l);return l}
function face(x,y,z,size){
 let group=new T.Group();scene.add(group);group.position.set(x,y,z);group.scale.setScalar(size)
 let rim=mesh(new T.CylinderGeometry(1.09,1.09,.22,48),new T.MeshStandardMaterial({color:0xaa7130,metalness:.45}),group);rim.rotation.x=pi/2
 let o=mesh(new T.CircleGeometry(1,48),new T.MeshBasicMaterial({map:dial}),group);o.position.z=.12
 if(stage==='house')mechanism(group)
 else for(let j of [0,1]){
 let hand=mesh(new T.BoxGeometry(.045,.65,.02).translate(0,.3,0),new T.MeshBasicMaterial({color:0x261c19}),group)
 hand.position.z=.14;hand.rotation.z=j*pi/2
 }
 return group
}
function say(s,d=4){msg=s;until=t+d}
function action(x,z,label,fn,range=3){const a={x,z,label,fn,range};actions.push(a);return a}
function skybox(){
 sky=mesh(new T.SphereGeometry(970,40,28),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{clouds:{value:cloudMap()},time:{value:0},dark:{value:0}},vertexShader:`varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 v;uniform float time,dark;
 float hash(vec2 p){return fract(sin(dot(mod(p,1000.),vec2(41.3,289.1)))*43758.54);}
 uniform sampler2D clouds;
 float fb(vec2 p){return texture2D(clouds,p*.125).r;}
 void main(){vec3 d=normalize(v);float h=max(0.,d.y);vec2 q=d.xz/(h+.09)*2.1+time*.009;float a=fb(q),b=fb(q+vec2(.13,.06));float cloud=smoothstep(.47,.67,a)*smoothstep(0.,.16,h);
 vec3 col=mix(vec3(.94,.97,.94),vec3(.09,.43,.83),pow(h,.48));col=mix(col,mix(vec3(.61,.71,.83),vec3(1.,.99,.93),clamp(.65+(a-b)*4.,0.,1.)),cloud);
 float s=max(0.,dot(d,normalize(vec3(-.55,.52,-1.))));col+=vec3(1.,.8,.56)*(.36*pow(s,14.)+pow(s,500.));
 col=mix(col,vec3(.015,.026,.092)+cloud*.09+pow(s,1600.)+step(.998,hash(floor(q*140.)))*h,dark);gl_FragColor=vec4(col,1.);}`}))
 sky.renderOrder=10
}
const height=(x,z)=>3*sin(x*.049+z*.023)+2.4*cos(z*.061)+.55*sin(x*.15+z*.09)+.26*cos(z*.21-x*.12)
import {pieces,cloth} from './figure.js'
const fabricMap=new T.TextureLoader().load(cloth)
fabricMap.flipY=false;fabricMap.colorSpace=T.SRGBColorSpace
const mask=texture((g,n)=>{
 g.fillStyle='#08070d';g.fillRect(0,0,n,n)
 g.fillStyle='#fff7d4';g.textAlign='center';g.font='bold 455px Georgia';g.fillText('?',256,413)
})
function businessman(){
 const root=new T.Group(),decode=(s,A)=>new A(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer)
 for(let [name,v,i,u] of pieces){
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(Float32Array.from(decode(v,Int16Array),x=>x/16000),3))
 geo.setIndex(new T.BufferAttribute(decode(i,Uint16Array),1))
 if(u)geo.setAttribute('uv',new T.BufferAttribute(decode(u,Float32Array),2))
 geo.computeVertexNormals()
 mesh(geo,new T.MeshStandardMaterial({color:u?0xaaaaaf:name==='maleBody'?0x171421:0x100e16,map:u?fabricMap:null,side:T.DoubleSide}),root)
 }
 const face=mesh(new T.SphereGeometry(1,32,20),new T.MeshBasicMaterial({map:mask}),root)
 face.position.set(0,1.58,.059);face.scale.set(.103,.13,.075)
 // Project the symbol onto the front hemisphere.
 let pos=face.geometry.attributes.position,uv=face.geometry.attributes.uv
 for(let i=0;i<pos.count;i++)uv.setXY(i,.5+.51*pos.getX(i),.5+.51*pos.getY(i))
 return root
}
const visitor=businessman()
let shot='',age=0,seen=0,stinger=false
function finishShot(){
 visitor.removeFromParent();shot='';age=0;cam.fov=72;cam.updateProjectionMatrix();$('bars').hidden=true
}
function beginShot(name){
 shot=name;age=0;stinger=false;keys={}
 scene.add(visitor);visitor.visible=false
 tone(68,1.6,.23,34)
}
function direct(dt){
 if(!shot){
 if(stage==='giant'&&-p.z>=221&&-p.z<251&&!(seen&8)){seen|=8;beginShot('rush')}
 }
 if(!shot){
 if(stage==='field'&&elapsed>=2&&elapsed<2.5){
 if(!visitor.parent){scene.add(visitor);tone(385,.37,.14,66)}
 visitor.visible=true;visitor.scale.setScalar(1.48)
 visitor.position.set(3.45,height(3.45,9.6),9.6);visitor.rotation.set(0,Math.atan2(p.x-3.45,p.z-9.6),0)
 return
 }
 // A second glimpse during free movement, in the inverted hall and library.
 let n=floor(-p.z/72),d=-p.z%72
 if(stage==='giant'&&(n===1||n===2||n===4||n===6)&&d<27){
 let x=n===2?-2:-4,z=-25,dist=Math.hypot(p.x-x,d+z)
 if(dist<4){if(visitor.parent)tone(85,.45,.2,28);visitor.removeFromParent();return}
 if(!visitor.parent)rooms[n].add(visitor)
 visitor.visible=true;visitor.scale.setScalar(1.65)
 visitor.position.set(x,.04*sin(t*2),z)
 visitor.rotation.set(0,Math.atan2(p.x-x,-d-z),.035*sin(t))
 }else visitor.removeFromParent()
 return
 }
 age+=dt
 const rush=true,duration=2.45
 if(age>=duration){finishShot();return}
 $('bars').hidden=false
 let at=new V(),eye=new V(),q=new Q(),origin=new V()
 visitor.scale.setScalar(1.48)
 {
 let k=216,x=0
 origin.copy(path[k].c);q.copy(path[k].q)
 let reach=min(1,max(0,(age-1.18)/.38)),front=reach**3
 let z=-20+front*15.51
 visitor.visible=age<1.97
 visitor.position.set(x,0,z).applyQuaternion(q).add(origin)
 visitor.quaternion.copy(q).multiply(new Q().setFromEuler(new T.Euler(0,0,0)))
 eye.set(0,2.34,-4);at.set(0,2.34,-24);cam.fov=48+front*22
 if(rush&&age>=1.43&&!stinger){
 stinger=true
 for(let f of [73,93,128,387,584])tone(f,.66,.095,f*.24)
 }
 if(rush&&age>=1.55&&age<1.97)eye.x+=.009*sin(age*70)
 eye.applyQuaternion(q).add(origin);at.applyQuaternion(q).add(origin)
 lights[0].position.set(0,4.1,-4).applyQuaternion(q).add(origin)
 }
 cam.position.copy(eye)
 cam.quaternion.setFromRotationMatrix(new T.Matrix4().lookAt(eye,at,new V(0,1,0).applyQuaternion(q)))
 cam.updateProjectionMatrix()
 $('veil').style.background='#090810'
 $('veil').style.opacity=max(0,1-age*6,1-(duration-age)*6,rush&&age>=1.97?1:0)
}

function field(){
 skybox();scene.fog=new T.FogExp2(0xdce9ea,.0075)
 const tiles=meadow(scene,turf,height,low)
 let blades=new T.InstancedBufferGeometry(),offset=[]
 // Preserve dense blades around the bed. The wider layer fades into the turf.
 for(const [span,count] of [[48,low?9500:mode===2?66000:42000],[24,low?5500:mode===2?28000:19400]])
 for(let i=0;i<count;i++)offset.push((rnd()-.5)*span,(rnd()-.5)*span,rnd(),span)
 blades.setAttribute('position',new T.Float32BufferAttribute([-.021,0,0,.021,0,0,.042,.28,0],3));blades.setAttribute('off',new T.InstancedBufferAttribute(new Float32Array(offset),4))
 grass=mesh(blades,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{time:{value:0},dark:{value:0}},vertexShader:`attribute vec4 off;uniform float time;varying vec3 c;void main(){vec2 pt=mod(off.xy-cameraPosition.xz+off.w*.5,off.w)-off.w*.5;if(dot(pt,pt)>off.w*off.w*.25||dot(pt,vec2(-viewMatrix[0][2],-viewMatrix[2][2])) < -2.){gl_Position=vec4(2.,2.,2.,1.);return;}vec2 a=pt+cameraPosition.xz;float x=a.x,z=a.y;
 float y=3.*sin(x*.049+z*.023)+2.4*cos(z*.061)+.55*sin(x*.15+z*.09)+.26*cos(z*.21-x*.12);
 float h=smoothstep(0.,.17,max(abs(x)-1.3,abs(z-12.)-1.9))*position.y*(.55+off.z)*(1.-smoothstep(.31,.5,length(pt)/off.w));c=mix(vec3(.23,.36,.065),vec3(.77,.85,.32),position.y*3.+off.z*.16);
 gl_Position=projectionMatrix*viewMatrix*vec4(x+position.x*cos(off.z*18.)+h*.44*sin(time*1.7+x*.72+z),y+h-.03,z+position.x*sin(off.z*18.),1.);}`,fragmentShader:`varying vec3 c;uniform float dark;void main(){gl_FragColor=vec4(c*(1.-dark*.91),1.);}`}))
 grass.frustumCulled=false
 sun.castShadow=true;sun.shadow.mapSize.set(mode===2?3072:2048,mode===2?3072:2048);Object.assign(sun.shadow.camera,{left:-52,right:52,top:52,bottom:-52,far:240});sun.shadow.normalBias=.06;scene.add(sun.target)
 const first=scene.children.length
 {
 const x=0,y=0,z=0
 box(x,y+1,z,10,6,8,0xfffaeb,false,wood)
 for(let side of [-1,1]){
 let roof=new T.BoxGeometry(5.96,.24,9);roof.rotateZ(-side*.39);roof.translate(x+side*2.7,y+5.06,z);(parts.roof??={list:[],color:0x493a37}).list.push(roof)
 if(side===1)for(let k=0;k<12;k++)box(x,y+4+k*.165,z,10-k*.8,.18,8,0xeee9da)
 let a=x+side*3
 box(a,y+1.86,z+4,2,1.9,.15,0xede8cf);box(a,y+1.86,z+4.09,1.8,1.7,.06,0x293f4b)
 box(a,y+1.86,z+4.14,.08,1.7,.05,0xffffff);box(a,y+1.86,z+4.14,1.8,.08,.05,0xffffff)
 }
 box(x,y+1.38,z+4,1.7,2.76,.18,0x57362a);box(x+.57,y+1.3,z+4.14,.12,.12,.12,0xffca53)
 box(x+3.45,y+5.33,z-2,1.05,3,1.1,0x854d39,false,wood)
 box(x+3.45,y+6.84,z-2,1.25,.25,1.3,0x43332a)
 for(let s of [-1,1]){
 box(x+s*.95,y+1.48,z+4.16,.19,2.96,.28,0x412c24)
 box(x+s*3,y+.87,z+4.17,2.3,.14,.42,0xeeeada)
 for(let a of [-1,1])box(x+s*3+a*1.24,y+1.86,z+4.12,.41,1.92,.17,0x36554d,false,wood)
 }
 box(x,y+2.9,z+4.36,2.4,.15,1,0x382722)
 for(let a of [.68,2])box(x,y+a,z+4.12,1.31,1.04,.07,0x724436,false,wood)
 }
 flush()
 const templates=scene.children.slice(first),sites=[]
 for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++){
 let target=i===1&&j===-2,x=target?30:i*67+16+sin(j*3+i)*18,z=target?-93:j*63-19+cos(i+j)*12,y=height(x,z+4)-.08
 sites.push([x,y,z]);walls.push([x,z,5.33,4.33])
 if(target){face(x,y+3.45,z+4.2,.54);lamp(x,y+3,z+5,0xffb842,11,8)}
 action(x,z+4,'Knock',()=>{tone(95,.42,.6,43);if(target){load('giant');save();say('THE GIANT HOUSE   /   E opens the three doors on the left',7)}else say('Nobody home. Listen for the ticking.')})
 }
 updateMeadow=village(scene,templates,sites,tiles,sun)
 signs();eyes=[];for(let i=0;i<26;i++){let a=i*2.4,g=new T.Group();scene.add(g);g.position.set(sin(a)*44,10+rnd()*14,cos(a)*44);orb(0,0,0,2.35,1,.75,0xfff2db,g,true);orb(0,0,.56,.78,.85,.28,0xad6e44,g,true);orb(0,0,.8,.41,.69,.14,0x070817,g,true);orb(.18,.28,.94,.13,.13,.06,0xffffff,g,true);eyes.push(g)}
 man=new T.Group();scene.add(man);for(let [x,y,w,h] of [[0,3.55,.29,.45],[0,2.43,.44,.84],[-.2,1,.14,1.15],[.2,1,.14,1.15],[-.46,2.14,.105,1.08],[.46,2.14,.105,1.08]])orb(x,y,0,w,h,w,0x010103,man,true)
}
function house(){
 scene.fog=new T.FogExp2(0x302138,.052)
 box(0,-.12,3.8,100,.24,72.4,0xffffff,false,wood);for(let s of [-1,1])box(s*27,-.12,-36.2,46,.24,7.6,0xffffff,false,wood);box(0,5,0,100,.2,80,0xecd8b9)
 const wall=(x,z,w,d)=>{box(x,2.45,z,w,4.9,d,0xffffff,true,paper);for(let y of [.14,4.72])box(x,y,z,w+.08,.28,d+.08,0x553320)}
 for(let s of [-1,1]){
 wall(s*50,0,.3,80);wall(0,s*40,100,.3)
 for(let x of [4,26]){
 for(let z of [-36,36])wall(s*x,z,.28,8)
 for(let z of [-20,0,20])wall(s*x,z,.28,16)
 }
 for(let z of [-20,0,20])wall(s*22,z,36,.3);wall(s*41,0,.3,55)
 for(let z of [-30,-10,10,30]){
 box(s*15,.02,z,14,.04,10,0xffffff,false,rug)
 box(s*39,2.4,z,1,3.3,9,0x452920,true)
 for(let k=-3;k<=3;k++)box(s*38.45,2.4,z+k,.1,3,.83,0x714631)
 if(z===10){box(s*15,.42,z,5,.82,8,0xeee7d5,true);box(s*15,1,z-3,4,.4,1.4,0xffffff)}
 else if(z===-10){for(let k=-3;k<=3;k++)orb(s*15+k,1.2+cos(k),z+k, .53,.53,.53,k%2?0xa63321:0xe9b239)}
 else {box(s*15,1,z,5,.18,2,0x734328,true);for(let a of [-2,2])for(let b of [-.8,.8])box(s*15+a,.5,z+b,.18,1,.18,0x342119)}
 for(let k=0;k<4;k++){box(s*33,.55,z+k*1.6,1.2,1.1,.9,0x673620,true);box(s*33,1.45,z+k*1.6,.18,.8,.9,0x673620)}
 }
 }
 polish(99,72,0,3.8)
 for(let s of [-1,1])for(let z=-24;z<=24;z+=6){
 box(s*3.82,1,z,.16,2,.29,0x432526)
 box(s*3.8,2,z,.24,.14,5.94,0x593226)
 box(s*3.79,3.27,z,.22,1.83,1.54,0xad8149)
 box(s*3.66,3.27,z,.09,1.61,1.34,0x211920)
 portraits.push(picture(scene,texture,s*3.59,3.27,z,-s*pi/2))
 }
 box(0,.01,3.8,3,.02,72,0xffffff,false,rug)
 for(let z=-36;z<=36;z+=6){box(0,4.3,z,.05,1,.05,0x352014);orb(0,3.81,z,.38,.28,.38,0xffebad,scene,true)}
 for(let x of [11,19]){
 box(x,2.4,-35,3.4,4.8,1,0x372124,true,wood)
 for(let j=0;j<5;j++){
 box(x,.2+j*.92,-34.39,3.5,.1,1,0x67432a)
 for(let k=0;k<14;k++){
 let h=.48+.28*abs(sin(k*4+j))
 box(x-1.42+k*.22,.25+j*.92+h/2,-34.24,.19,h,.51,[0x6a2a27,0x2d4840,0x895032,0x432834][(k+j)%4],true)
 }
 }
 }
 for(let s of [-1,1]){
 box(15+s*.8,1.45,-30,.17,.77,.24,0x573020)
 orb(15+s*.8,1.9,-30,.12,.12,.12,0xb2773e)
 }
 box(15,1.13,-30,2,.15,.57,0x472015)
 box(0,1.8,-39.7,3,3.6,.25,0x31201b);orb(0,2,-39.5,.71,.71,.1,0x100b09)
 for(let i=-4;i<=4;i++)for(let j=0;j<7;j++){let o=mesh(new T.BoxGeometry(.92,.2,1.1),new T.MeshStandardMaterial({color:0x976749,map:wood}));o.position.set(i*.92,-.1,-39.55+j*1.1);shards.push(o)};if(!clock){face(15,1.98,-30,.76);lamp(15,3,-29,0xffbc47,26,10)}
 action(15,-30,'Take the clock',()=>{clock=true;save();tone(660,3,.26);load('house',true);say('The hands point to the basement door.')})
 action(0,-39,'Basement  /  '+(clock?'Insert clock':'Examine'),()=>{if(!clock)return say('A round recess. Brass dust on the rim.')
 face(0,2,-39.27,.64);cin=.001;keys={};tone(120,3,.65,22)
 })
 action(0,39,'Follow the corridor',()=>{p.z=-35;say('You have been here before.')})
 box(0,1.8,39.7,4,3.6,.2,0x21150e)
}
function fall(){
 skybox();clocks=[]
 let proto=face(0,0,0,1)
 for(let i=0;i<(low?85:320);i++){let o=i?proto.clone():proto;scene.add(o);let a=i*2.4,d=4+rnd()*32;o.position.set(d*sin(a),15-rnd()*138,d*cos(a));o.scale.setScalar(.4+rnd()*2);clocks.push(o)}
}
function pools(){
 scene.fog=new T.FogExp2(0x175e64,.037);scene.background=new C(0xa6fff6)
 let slab=(x,y,z,w,h,d,solid=true)=>box(x,y,z,w,h,d,0xffffff,solid&&y-h/2<1.6,tile)
 slab(0,-1.2,0,144,.4,180,false)
 for(let s of [-1,1]){slab(s*72,6,0,1,16,180);slab(0,6,s*90,144,16,1)}
 slab(0,11,0,144,.6,180,false)
 for(let z=-80;z<90;z+=10)for(let x=-60;x<=60;x+=12)
 box(x,10.6,z,2,.12,2,0xe0ffff)
 for(let [x,z,r] of [[-48,57,9],[7,72,5],[2,20,7],[-33,12,11],[50,-11,10],[-42,-21,8],[40,-54,12],[-21,-56,9]]){
 slab(x,4.9,z,r,12,r)
 slab(x,10,z,r+3,1,r+3)
 }
 decor().baths()
 lamp(-12,10.22,70,0x91fff7,123,24)
 lamp(24,10.22,20,0x9befff,134,22)
 for(let [z,x] of [[42,-30],[2,30],[-38,-10],[-68,10]]){
 slab((x-77)/2,5,z,x+67,13,2);slab((x+77)/2,5,z,67-x,13,2);slab(x,8,z,10,6,2)
 for(let s of [-1,1]){slab(x+s*4.5,4.9,z,1,1,2);slab(x+s*3.9,5.6,z,1,1,2)}
 orb(x,4,z+1.1,.46,.46,.22,0xffcb71,scene,true);lamp(x,4,z+1.54,0xffca7a,30,12)
 }
 basin()
 box(10,2,-89,4,6,.45,0x0e383e);face(10,3,-88.6,1)
 action(10,-88,'Enter Aqualis',()=>{load('city');save();say('AQUALIS   /   Follow the gold markers across six bridges',6)})
}
function save(){if(shortcut)return;try{localStorage.stillHour=JSON.stringify([stage,clock,elapsed,ending,layout,stars,tablets])}catch{}}
let saved;try{saved=JSON.parse(localStorage.stillHour)}catch{}
function load(s,keep=false){
 revealAt=playing&&!keep&&stage!==s?t+.84:0
 if(scene&&playing&&!keep&&s!==stage){
 keys={}
 if(!['field','fall','morning'].includes(s)&&stage!=='fall')renderLens.depart(scene,s,t)
 tone(['channel','pools'].includes(s)?108:155,1.2,.085,51)
 }
 hall?.dispose();hall=null
 city?.dispose();city=null
 meadowEnd=null
 vignette=waveBear=null;$('bars').textContent='SPACE · SKIP'
 const restore=keep&&swim?{air:swim.air,vy:swim.vy,wet:swim.wet,riding:swim.riding,under:swim.under,dead:swim.dead,pos:swim.rail.position.clone()}:null
 swing=null;if(!keep)unlocked.clear()
 updateMeadow=null;haven?.dispose();haven=flock=null
 swim=null;doze=pickup=0;tray=tablet=null
 if(!keep)bedtime=0
 $('pack').hidden=true;$('breath').hidden=true
 for(let f of portraits)f.canvas.dispose()
 portraits=[];ride=null;if(!keep)upper=false;reach=0

 finishShot()
 waves?.dispose();waves=null;activity=0;prizes=[];mirror?.dispose();water?.dispose?.();water=mirror=bob=null;hands=[];rings=[];rooms=[];path=[]
 if(scene){scene.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.isSpotLight)o.dispose();o.geometry?.dispose();o.material?.dispose()});sun.shadow.dispose()}
 details=null;scene=new T.Scene();stage=s;parts={};walls=[];actions=[];lights=[];shards=[];sky=null;cin=0;night=0
 ambient=new T.HemisphereLight(0xfffaff,0xb4a787,1.67);sun=new T.DirectionalLight(0xffdeac,2.1);sun.position.set(-45,64,-50);scene.add(ambient,sun)
 if(!keep){yaw=pitch=0;p.set(0,1.65,0)}
 if(s==='bedroom'||s==='field'){
 let inside=s==='bedroom',h=inside?0:height(0,12)
 if(inside){
 scene.background=new C(0x191932);scene.fog=new T.FogExp2(0x211c36,.042)
 ambient.intensity=.83;sun.intensity=.11
 lamp(-2.2,1.8,10.36,0xffb064,6,5);lamp(1.4,2.55,11.7,0xa9bdff,4.7,6)
 }else{field()}
 const pack=bed({scene,box,paper,wood,h,inside,refresh:()=>dirty=true})
 p.set(0,h+1.04,12.85);yaw=.28;pitch=-.22
 if(inside){
 tray=pack;pack.visible=!tablets
 tablet=mesh(new T.CylinderGeometry(.012,.012,.008,20),new T.MeshStandardMaterial({color:0xfff9e3}));tablet.visible=false
 if(!tablets)action(1.4,11.98,'Pick up the tablets',()=>{
 eyeStart.copy(p);pickup=.001;turn=yaw;tilt=pitch;keys={};actions=[];tone(690,.31,.12,186)
 action(0,12,'Go to sleep',sleepNow,2.4)
 },2.3)
 else action(0,12,'Go to sleep',sleepNow,2.4)
 }
 }
 if(s==='morning'){
 scene.background=new C(0xfde5c8);scene.fog=new T.FogExp2(0xf8d9ba,.036)
 ambient.intensity=1.27;sun.intensity=.55
 lamp(-2,2.4,10.6,0xffcb89,16,6)
 bed({scene,box,paper,wood,h:0,inside:true,refresh:()=>dirty=true}).visible=false
 p.set(0,1.35,12.85);yaw=-.96;pitch=-.26
 for(let i=0;i<3;i++){
 const star=prize()
 star.scale.setScalar(.066);star.position.set(1.21+.22*i,.79,12.1+(i-1)*.16)
 star.rotation.y=-.83
 }
 action(0,12,'Remember the dream',()=>{
 book.open=false;load('afterlight');save()
 $('hud').textContent='';$('dot').hidden=true
 $('badge').hidden=$('journal').hidden=true
 tone(98,8,.13,196);tone(147,8,.09,294)
 },2.4)
 }
 if(s==='afterlight'){
 scene.fog=new T.FogExp2(0x1b3556,.005)
 scene.background=new C(0x172b47)
 ambient.intensity=.93;sun.intensity=.9
 p.set(0,rise(0,0)+1.65,0);pitch=.45
 meadowEnd=afterlight({scene,mesh,low,walls,action,tone,p})
 }
 if(s==='city'){
 skybox();scene.fog=new T.FogExp2(0x9bdcff,.0047)
 scene.background=new C(0x75ccff)
 ambient.color.set(0xddfaff);ambient.groundColor.set(0x77c5d6);ambient.intensity=1.62
 sun.color.set(0xffffeb);sun.intensity=2.24
 city=aqualis({scene,mesh,texture,mode,tone})
 p.set(-2,cityFloor(-2,-10)+1.65,-10);pitch=.095;yaw=-.24
 action(0,destination,'Enter PLAYROOM',()=>{stars=0;load('play');save();say('PLAYROOM   /   Collect three stars',5)},4)
 }
 if(s==='fort'){
 ambient.intensity=.62;ambient.color.set(0xdedaff);sun.intensity=.56
 haven=fort({scene,box,walls,texture,mesh,low,action,say,tone})
 action(0,-65,'Enter the Underpass',()=>{load('channel');save();say('THE UNDERPASS   ·   Tap Space to stay afloat',6)})
 }
 if(s==='channel'){
 scene.background=new C(0x24565e);scene.fog=new T.FogExp2(0x24565e,.082)
 ambient.color.set(0xb9e8ef);ambient.intensity=.64;sun.intensity=.27
 p.set(0,1.85,0);pitch=-.19
 swim=channel({scene,box,tile,lamp,glow:(x,y,z)=>orb(x,y,z,.41,.045,.15,0xc0fbff,scene,true)})
 if(restore){Object.assign(swim,restore);swim.rail.position.copy(restore.pos)}
 basin()
 action(2,-93,'Leave the channel',()=>{load('pools');save();say('THE POOLS',5)})
 }
 if(s==='play')playroom()
 if(s==='giant'){p.z=-3;giant()}
 if(s==='house'){if(!keep)p.z=34;ambient.intensity=.28;sun.intensity=.09;house();for(let j=0;j<3;j++)lamp(0,3.54,0,0xffdc99,21,11)}
 if(s==='fall'){fall();cin=3}
 if(s==='pools'){ambient.color.set(0xcdfaff);ambient.groundColor.set(0x53c1c9);ambient.intensity=.85;sun.intensity=.38;p.set(-10,.94,78);yaw=.52;pitch=.19;sun.castShadow=false;sun.shadow.mapSize.set(mode===2?3072:2048,mode===2?3072:2048);Object.assign(sun.shadow.camera,{left:-105,right:105,top:110,bottom:-110,far:350});sun.position.set(-38,172,-58);sun.shadow.normalBias=.045;pools();flock=flotilla(scene,walls)}
 flush()
 air=atmosphere(scene,stage,rooms,cam,mode,height)
 optional=echoes({stage,scene,rooms,p,height,tone,say})
 viewHands=gloves(scene,()=>dirty=true);cam.rotation.set(pitch,yaw,0,'YXZ');orient()
}
function sleepNow(){if(!doze){eyeStart.copy(p);turn=yaw;tilt=pitch;doze=.001;keys={};tone(120,1.7,.22,31)}}
function hint(){
 if(city){
 if(city.roof>=0)return 'E   ·   Return to promenade'
 const dx=-p.x,dz=p.z-destination,a=Math.atan2(dx,dz)+yaw
 return 'Golden arch   ·   '+Math.round(Math.hypot(dx,dz))+' m   ·   '+(cos(a)>.93?'ahead':sin(a)>0?'turn right':'turn left')
 }
 if(meadowEnd){
 const dist=Math.hypot(p.x,p.z-doorZ),a=Math.atan2(-p.x,p.z-doorZ)+yaw
 return 'The door   ·   '+Math.round(dist)+' m   ·   '+(cos(a)>.94?'ahead':sin(a)>0?'turn right':'turn left')
 }
 if(stage==='morning')return 'Three stars on the nightstand. Press E to remember.'
 if(stage==='bedroom')return tablets?'Press E to go to sleep.':'Take the tablets from the nightstand.'
 if(haven)return 'Follow the amber lights past the drop to the skyline. Squeeze between cushions. You crawl automatically under throws.'
 if(swim)return 'Follow the ledge. Tap Space to swim up, C to dive, E to board or leave the lifebuoy.'
 if(stage==='play')return playHint()
 if(stage==='field'){let a=Math.atan2(30-p.x,p.z+89)+yaw;return 'The ticking house  ·  '+Math.round(Math.hypot(30-p.x,p.z+89))+' m  ·  '+(cos(a)>.97?'ahead':sin(a)>0?'turn right':'turn left')}
 if(stage==='giant'&&abs(p.x)>24)return 'Return to the red carpet.'
 if(stage==='giant')return 'Follow the ceiling lights to the clock door  ·  '+Math.round(468+p.z)+' m'
 if(stage==='house')return clock?'Fit the clock into the dark door at the end of the red runner.':'Follow the red runner toward the round recess. Last room on the right, on the table.'
 let [x,z]=[[ -30,42],[30,2],[-10,-38],[10,-68],[10,-88]].find(([x,z])=>p.z>z-1.6)||[10,-88]
 let a=Math.atan2(x-p.x,p.z-z)+yaw
 return (z===-88?'Aqualis':'Amber gate')+' · '+Math.round(Math.hypot(x-p.x,z-p.z))+' m · '+(cos(a)>.97?'ahead':sin(a)>0?'turn right':'turn left')
}
function near(){
 if(city){
 if(city.moving)return
 const lift=city.near(p)
 if(lift)return lift
 }
 if(meadowEnd?.opening||vignette)return
 if(haven?.fall)return
 if(flock?.riding)return flock.near(p)
 if(flock&&!actions.some(a=>Math.hypot(p.x-a.x,p.z-a.z)<3)&&!optional.near(upper)){
 const ring=flock.near(p);if(ring)return ring
 }
 if(swim){
 if(swim.dead)return
 if(swim.riding||p.y>-.6&&Math.hypot(p.x-swim.rail.position.x,p.z-swim.rail.position.z)<1.9)
 return {label:swim.riding?'Leave lifebuoy':'Climb into lifebuoy',fn:()=>swim.mount(p)}
 }
 return (stage==='bedroom'||swim?null:optional.near(upper))||actions.find(a=>(a.toy===undefined||prizes[a.toy].visible&&(a.toy!==2||upper))&&(!a.slide||upper)&&!(clock&&a.x===15&&stage==='house')&&Math.hypot(p.x-a.x,p.z-a.z)<a.range)}
function pause(){
 $('badge').hidden=$('journal').hidden=true;book.open=false; $('bars').hidden=true; $('objective').hidden=true;dirty=true;playing=false;keys={};document.exitPointerLock?.();$('menu').hidden=false;$('hud').innerHTML='';audio?.suspend()
 $('chapter').textContent=ending?'STILL HOUR   /   GAME COMPLETE':'Dream suspended   /   '+stage
 $('note').textContent=ending?book.mask===31?'All five echoes return. Sunlight floods the meadow beyond the door.':'You opened the last door. The dream is complete.':cin?'The floor is giving way.':hint()
 $('start').textContent=ending?'Dream again':'Resume';$('reset').hidden=ending
}
function start(fresh){
 if(fresh||ending){seen=0;shortcut=false;stars=0;layout=Math.random();elapsed=0;clock=ending=tablets=false;load('bedroom');save()}
 else if(saved){let [s,c,e]=saved;tablets=!!saved[6];stars=saved[5]||0;layout=saved[4]??layout;clock=c;elapsed=e;load(s);say(hint(),7)}
 saved=null;playing=true;if(vignette)$('bars').hidden=false;$('menu').hidden=true;sound();r.domElement.requestPointerLock?.()?.catch(()=>{})
}
$('city').onclick=()=>{shortcut=true;saved=null;ending=false;book.open=false;load('city');start(false);say('AQUALIS   /   Follow the gold markers across six bridges',5)}
$('afterlight').onclick=()=>{shortcut=true;saved=null;ending=false;book.open=false;load('afterlight');start(false);until=0}
$('fort').onclick=()=>{shortcut=true;saved=null;ending=false;load('fort');start(false);say(hint(),6)}
$('playroom').onclick=()=>{shortcut=true;saved=null;ending=false;stars=0;layout=Math.random();load('play');start(false);say('Find three stars and bring them to the bear.',5)}
$('start').onclick=()=>start(false);$('reset').onclick=()=>start(true)
r.domElement.onclick=()=>{if(playing)r.domElement.requestPointerLock?.()}
document.onpointerlockchange=()=>{if(!document.pointerLockElement&&playing)pause()}
onblur=()=>{if(playing)pause()}
onmousemove=e=>{if(playing&&!meadowEnd?.opening&&!vignette&&!cin&&!shot&&!pickup&&!doze&&(document.pointerLockElement||e.buttons)){yaw-=e.movementX*.002;pitch=max(-1.5,min(1.5,pitch-e.movementY*.002))}}
onkeyup=e=>keys[e.code]=false
onkeydown=e=>{
 let k=e.code;if(e.repeat)return
 if(k==='KeyF')return document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
 if(k==='KeyQ'&&(shot||ride))return
 if(k==='KeyQ')return quality((mode+1)%3)
 if(k==='KeyM'){muted=!muted;if(gain)gain.gain.value=muted?0:.45;say(muted?'Sound off':'Sound on')}
 if(!playing)return
 if(k==='Escape')return pause()
 if(meadowEnd?.opening||vignette)return
 if(shot){if(k==='Space')finishShot();return}
 if(cin||ride||doze||pickup||swim?.dead)return
 if(k==='KeyJ'){book.open=!book.open;tone(420,.12,.08,590);return}
 if(k==='KeyL'){book.torch=!book.torch;tone(175,.08,.08,66);return}
 keys[k]=true
 if(k==='KeyE'&&near()){reach=1;near().fn()}
 if(k==='KeyH')say(hint(),7)
}
function move(dt){
 if(stage==='bedroom'||stage==='morning'){
 yaw+=((+!!keys.ArrowLeft)-(+!!keys.ArrowRight))*dt*1.9
 pitch=max(-1.45,min(1.45,pitch+((+!!keys.ArrowUp)-(+!!keys.ArrowDown))*dt*1.6))
 if(!tablets&&stage==='bedroom')p.y=1.04+.26*min(1,bedtime/1.4)
 cam.rotation.set(pitch,yaw,0,'YXZ');return
 }
 if(ride)return onSlide(dt)
 let k=a=>+!!keys[a]
 yaw+=(k('ArrowLeft')-k('ArrowRight'))*dt*1.9;pitch=max(-1.48,min(1.48,pitch+(k('ArrowUp')-k('ArrowDown'))*dt*1.6))
 let x=k('KeyD')-k('KeyA'),z=k('KeyS')-k('KeyW'),speed=(k('ShiftLeft')||k('ShiftRight')?8:4)*dt/max(1,Math.hypot(x,z))
 if(stage==='pools')speed*=.78
 if(swim&&!swim.deck(p.x,p.z))speed*=.64
 if(haven?.crawl)speed*=.45
 if(city?.moving||swim?.dead||haven?.fall||meadowEnd?.opening)speed=0
 let block=()=>city&&city.blocked(p.x,p.z)||swim&&swim.wall(p.x,p.z)||stage==='play'&&castleBlocked(p.x,p.z,p.y)||stage==="giant"&&(p.z>-.55||p.z< -467.45||(-p.z%72>35.55&&abs(p.x)>2.57))||abs(p.x)>420||(stage!=='giant'&&abs(p.z)>420)||(walls.some(([x,z,w,d])=>abs(p.x-x)<w&&abs(p.z-z)<d))
 let a=p.x,b=p.z;p.x+=(x*cos(yaw)+z*sin(yaw))*speed;if(block())p.x=a;p.z+=(z*cos(yaw)-x*sin(yaw))*speed;if(block())p.z=b
 if(stage==='house'&&abs(p.x)>42&&abs(p.z)<26&&abs(b)<26&&b*p.z<=0&&b!==p.z&&b!==0){
 if(!keys.KeyS){p.z+=20*Math.sign(b);keys.loop=true;say('Again.',2)}
 }
 if(abs(p.x)<42||abs(p.z)>25)keys.loop=false
 if(stage==='giant'&&abs(p.x)>64){
 p.x-=Math.sign(p.x)*16;a=p.x;say('Turn back. The doors repeat.',3)
 }
 if(abs(p.z-b)>10)b=p.z;let prev=steps;steps+=Math.hypot(p.x-a,p.z-b)
 if(floor(steps/1.82)>floor(prev/1.82)){tone(stage==='house'?136:86,.22,.21,35);if(stage==='pools')tone(450,.34,.12,950)}
 if(swim){
 let submerged=swim.under
 swim.update(p,dt,keys,a,b,t)
 if(swim.under!==submerged)tone(swim.under?310:130,.55,.13,swim.under?55:390)
 }
 else if(haven){
 if(haven.update(p,dt,keys)){yaw=pitch=0;keys={}}
 if(haven.fall)pitch+=(-1.16-pitch)*dt*3
 }
 else if(stage==='bedroom'||stage==='field'&&abs(p.x)<1.12&&abs(p.z-12)<1.86){
 let on=abs(p.x)<1.12&&abs(p.z-12)<1.86
 p.y=(stage==='bedroom'?0:height(0,12))+(on?1.04+.49*min(1,bedtime/2):1.65)
 }
 else if(city)p.y=city.height(p.x,p.z)+1.65+.027*sin(steps*3.45)
 else if(meadowEnd)p.y=rise(p.x,p.z)+1.65+.033*sin(steps*3.45)
 else p.y=(stage==='field'?height(p.x,p.z)+1.65:['house','giant'].includes(stage)?1.65:.93)+.036*sin(steps*3.45)
 if(hall){
 const h=deckHeight(p.x,p.z);upper=h>=5.9
 p.y=h+1.65+.023*sin(steps*3.45)
 prizes.forEach((o,i)=>{o.rotation.y=t*1.52;o.position.y=toys[i][1]+.17*sin(t*3+i)})
 }
 cam.rotation.set(pitch,yaw,.009*sin(steps*1.73),'YXZ')
}
function tick(dt){
 t+=dt
 if(playing&&meadowEnd){
 if(meadowEnd.update(p,dt)){
 ending=true;save();pause();return
 }
 if(meadowEnd.opening){
 keys={}
 const delta=Math.atan2(p.x,p.z-doorZ)-yaw
 yaw+=Math.atan2(sin(delta),cos(delta))*min(1,dt*6)
 pitch*=Math.exp(-dt*5)
 }
 }
 if(playing){
 if(swing)swing(dt)
 bedtime+=dt
 if(pickup){
 pickup+=dt
 const u=min(1,pickup/.85),f=u*u*(3-2*u)
 yaw=turn+Math.atan2(sin(-1.01-turn),cos(-1.01-turn))*f;pitch=tilt+(-.44-tilt)*f
 p.copy(eyeStart).lerp(new V(.79,1.12,12.39),f)
 cam.rotation.set(pitch,yaw,-.035*f,'YXZ')
 if(pickup>2.25){
 pickup=0;tablets=true;tray.visible=false;tone(360,.2,.08,170);save()
 }
 }
 else if(doze){
 doze+=dt
 let u=min(1,max(0,(doze-1.03)/1.4)),f=u*u*(3-2*u)
 p.copy(eyeStart).lerp(new V(0,.81,13.04),f)
 pitch=tilt+(.97-tilt)*f;yaw=turn*(1-f);cam.rotation.set(pitch,yaw,-.13*f,'YXZ')
 if(doze>2.95){load('field');save();say('The same bed. No walls.   ·   H for directions',6)}
 }
 else if(vignette)cam.rotation.set(pitch,yaw,0,"YXZ")
 else if(!cin&&!shot)move(dt)
 else if(shot)cam.rotation.set(pitch,yaw,0,"YXZ")
 else{
 let prev=cin;cin+=dt
 if(stage==='house'){
 p.x*=Math.exp(-dt*4);p.z+=(-36.8-p.z)*min(1,dt*4);yaw-=Math.atan2(sin(yaw),cos(yaw))*min(1,dt*5);pitch+=((cin<1.3?.12:-1.38)-pitch)*min(1,dt*4)
 if(prev<1.65&&cin>=1.65)for(let i=0;i<13;i++)tone(65+i*16,1.5,.19,21)
 shards.forEach((o,i)=>{let x=floor(i/7)-4,z=i%7-3,d=Math.hypot(x,z),a=max(0,cin-1.46-d*.135-.09*sin(i*13))
 o.position.y=-.1-9*a*a+.04*sin(44*a);o.position.x=x*(.92+a*.28);o.position.z=-36.25+z*(1.1+a*.3)
 o.rotation.set(a*(2*sin(i)+z),a*.44*cos(i),a*(x+sin(i*4)))})
 p.y=1.65-9*max(0,cin-2.27)**2;cam.rotation.set(pitch,yaw,.08*sin(cin*7),'YXZ')
 if(cin>=3)load('fall')
 }else{
 let a=cin-3;p.y=-3-a*14;let u=min(1,a/6);cam.rotation.set(-1.38+1.62*sin(pi*u)**2,a*.43,.48*sin(a*.8),'YXZ')
 clocks.forEach((o,i)=>{o.lookAt(p);o.rotateZ(a*sin(i)*.45)})
 if(cin>=11){load('fort');save();say('PILLOW FORT   ·   Follow the amber lights',6);tone(90,4,.65,26);tone(910,2,.17,200)}
 }
 }
 filter.frequency.value=stage==='fall'?1450:stage==='pools'?620:stage==='house'?93:310+90*sin(t*.4)
 if(floor(t)>floor(t-dt)){
 let d=stage==='field'?Math.hypot(p.x-30,p.z+89):stage==='house'?Math.hypot(p.x-15,p.z+30):90
 if(d<70||cin)tone(floor(t)%2?860:580,.092,cin?.28:.34/(1+d*.1))
 if(floor(t)%11===0)tone([220,277,329,415][floor(t/11)%4],6,.065)
 if(stage==='pools')tone(780,1,.04,490)
 }
 }
 if(stage==='field'){
 if(playing)elapsed+=dt
 let u=elapsed%1800;night=min(1,max(0,(u-870)/60),max(0,(1830-u)/60))
 if(u<30&&elapsed>1800)night=(30-u)/60
 updateMeadow(p);sun.intensity=2.1*(1-night);ambient.intensity=1.65-1.48*night
 scene.fog.color.set(0xdce9ea).lerp(new C(0x101735),night)
 grass.material.uniforms.time.value=t;grass.material.uniforms.dark.value=night
 eyes.forEach((o,i)=>{o.visible=night>.5;o.position.x=p.x+44*sin(i*2.4);o.position.z=p.z+44*cos(i*2.4);o.position.y=15+6*sin(i+t*.24);o.lookAt(p);o.scale.y=max(.04,min(1,18*abs(sin(t*.45+i))))})
 man.visible=night>.6&&elapsed%53<13;let a=floor(elapsed/53)*2.4,x=p.x+41*sin(a),z=p.z-41*cos(a);man.position.set(x,height(x,z),z)
 }
 if(city)city.update(p,t,playing?dt:0)
 if(sky){sky.position.copy(p);sky.material.uniforms.time.value=t;sky.material.uniforms.dark.value=night}
 if(stage==='house'){
 let pulse=flashes?max(0,1-abs((t%13.7)-7)*4):0
 ambient.intensity=.28+pulse*1.45
 for(let i=-1;i<=1;i++){
 let bulb=lights.at(i-2),z=(Math.round(p.z/6)+i)*6
 bulb.position.set(0,3.54,z)
 bulb.intensity=abs(z)>36?0:(22+2*sin(t*3+z)+pulse*38)*min(1,max(0,(9-abs(p.z-z))/3))
 }
 let rate=t*4+sin(t*3)*6+cin**3*3
 hands.forEach((h,i)=>h.rotation.z=rate*[.41,-1,2.3][i%3])
 if(bob)bob.rotation.z=.55*sin(t*6+cin**2)
 }
 if(!playing&&(stage==='giant'))cam.rotation.set(pitch,yaw,0,'YXZ')
 orient()
 if(vignette&&vignette.update(playing?dt:0)){
 const finale=vignette.name==='goodnight'
 vignette=null;keys={};$('bars').hidden=true
 if(finale){load('morning');save();tone(523,3,.12);say(hint(),4)}
 else say(stars===7?'Wake the bear by the entrance.':playHint(),3)
 }
 $('objective').hidden=!!vignette||!playing||stage!=='play'
 if(stage==='play'&&!vignette)$('objective').textContent=playHint()
 if(waves&&playing)activity=waves.update(p,dt,swim?.rail.position,!swim||(!swim.deck(p.x,p.z)&&p.y>-.7))
 $('pack').hidden=!(playing&&stage==='bedroom'&&tablets&&!doze)
 if(flock&&playing)flock.update(p,dt,waves.sample)
 $('breath').hidden=!playing||!swim
 if(swim){
 $('breath').textContent=swim.dead?'Drowned · Returning to the landing':swim.riding?'Lifebuoy   ·   WASD paddle   /   E leave':swim.under?'AIR   '+swim.air.toFixed(1)+' s   ·   Space to surface':'SPACE swim up   ·   C dive   ·   E lifebuoy'
 if(filter)filter.frequency.value=swim.under?115:670
 }
 $('veil').style.background=flashes?'#e1e9ed':'#090912'
 $('veil').style.opacity=stage==='fall'?max(0,cin-10,1-(cin-3)*2):stage==='house'?max(0,(cin-2.5)*2):0
 if(playing)direct(dt)
 air(t,night,book.torch&&playing&&!vignette&&!haven?.fall&&!shot&&!cin)
 if(swim?.under)scene.fog.density=.165
 optional.update(playing?dt:0,t,playing&&!vignette&&!cin&&!shot&&!ride&&!doze)
 for(let f of portraits)f.follow(cam.position)
 if(playing)reach=max(0,reach-dt*2.8)
 let grab=pickup?min(1,pickup/.95)*min(1,(2.25-pickup)/.5):0
 const bring=min(1,doze/1.08),raise=bring*bring*(3-2*bring)
 const right=viewHands(cam,t,steps,playing&&!meadowEnd&&!vignette&&!haven?.fall&&!shot&&!cin&&doze<1.24,sin(reach*pi),grab,raise)
 if(tablet){
 tablet.visible=!!right&&doze>0&&doze<1.03
 if(tablet.visible){
 right.updateWorldMatrix(true,false)
 tablet.position.set(.007,-.009,-.124).applyMatrix4(right.matrixWorld)
 right.getWorldQuaternion(tablet.quaternion)
 }
 }
 if(pickup&&tray){
 let f=min(1,max(0,(pickup-.88)/.65)),g=f*f*(3-2*f)
 const dest=new V(.048,-.088,-.39).applyQuaternion(cam.quaternion).add(p)
 tray.position.set(1.4,.69,11.98).lerp(dest,g)
 tray.rotation.set(g*.48,.27-g*1.23,g*.08)
 tray.scale.setScalar(1-.48*g)
 if(pickup>1.72)tray.position.y-=.53*((pickup-1.72)/.53)**2
 }
 let label=meadowEnd?.opening||vignette||cin||pickup||doze||shot||!playing?'':near()?'E   /   '+near().label:t<until?msg:''
 if(t<revealAt){
 $('breath').hidden=$('objective').hidden=$('badge').hidden=true
 label=''
 }
 $('hud').innerHTML=label?'<span>'+label+'</span>':'';$('dot').hidden=!!meadowEnd||t<revealAt||!!vignette||!playing||!!cin||!!shot
}
load('bedroom')
if(saved){ending=saved[3];$('start').textContent=ending?'Dream again':'Continue';$('reset').hidden=ending}
window.render_game_to_text=()=>JSON.stringify({rooftop:city?.roof,sequence:meadowEnd?.opening?"door":vignette?.name,crawl:haven?.crawl,fallTime:haven?.fall,floatCount:flock?.items.length,aboard:!!flock?.riding,pickup,tablets,doze,air:swim?.air,under:swim?.under,dead:swim?.dead,riding:swim?.riding,wet:swim?.wet,echoes:book.mask,tickets:book.tickets,bunny:book.bunny,torch:book.torch,upper,ride:ride?.u,vhs,portraits:portraits.length,shot,age,monster:!!visitor.parent&&visitor.visible,mode,ripples:activity,stars,up:(stage==='giant')?new V(0,1,0).applyQuaternion(path[floor(-p.z)].q).toArray():[0,1,0],stage,playing,clock,cin,ending,night,position:p.toArray(),yaw,near:near()?.label,axes:'Y up, forward -Z'})
window.advanceTime=ms=>{while(ms>0){tick(min(ms,16)/1000);ms-=16}drawGame()}
let last=performance.now()
function drawGame(){
 let fade=city?.moving?city.fade:meadowEnd?meadowEnd.fade:vignette?vignette.fade:haven?.fall?min(1,haven.fall**3):doze?min(1,max(0,(doze-1.68)/.94)):swim?.dead?min(1,swim.dead*2):['field','bedroom','morning','fort'].includes(stage)&&playing?max(0,1-bedtime*1.18):0
 renderLens(scene,stage,t,mode,flashes,night,swim,fade,playing,vhs)
}
function frame(now){
 if(playing||dirty){dirty=false;tick(min(.08,(now-last)/1000));drawGame()}
 last=now;requestAnimationFrame(frame)
}
frame(last)
