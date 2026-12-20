import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {teddy} from './farewell.js'

export const toys=[[-24,1.8,-30,'Alphabet aisle'],[17,1.8,-13,'Giant duck'],[0,7.7,-28,'Castle balcony']]
export const bearSpot=[-8,-6]
export function toyHall({scene,mesh,orb,box,texture,walls,low}){
 let seed=6841
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const maps=[]
 function print(draw,n=512){
 const map=texture(draw,n);maps.push(map);return map
 }
 const pi=Math.PI,tau=2*pi
 const red=0xcc474a,blue=0x4561a9,gold=0xffc64a,cream=0xffdfae,mint=0x55aaa0
 function speckle(g,n,count){
 for(let i=0;i<count;i++){
 g.fillStyle=rand()<.5?'#ffffff24':'#09031835'
 g.fillRect(rand()*n,rand()*n,1+rand()*2,rand()*4)
 }
 }
 const carpet=print((g,n)=>{
 g.fillStyle='#324a84';g.fillRect(0,0,n,n)
 for(let i=0;i<100;i++){
 g.save();g.translate((i%10+.3+rand()*.4)*n/10,(Math.floor(i/10)+.3+rand()*.4)*n/10)
 g.rotate(rand()*1.7-.85)
 g.fillStyle=['#e48b71','#efb453','#89a6bf','#ccb884'][i%4]
 if(i%5===1){
 g.beginPath();g.arc(0,0,20,0,tau);g.fill()
 g.strokeStyle='#e7c596';g.lineWidth=4;g.beginPath();g.ellipse(0,0,33,7,0,0,tau);g.stroke()
 }else if(i%3===0){
 g.beginPath()
 for(let j=0;j<10;j++){let r=j%2?10:22;g.lineTo(Math.sin(j*pi/5)*r,Math.cos(j*pi/5)*r)}
 g.closePath();g.fill()
 }else {g.beginPath();g.arc(0,0,6+rand()*11,0,tau);g.fill()}
 g.restore()
 }
 speckle(g,n,136000)
 },1024)
 carpet.repeat.set(5,5)
 const floor=mesh(new T.PlaneGeometry(80,76),new T.MeshStandardMaterial({map:carpet,roughness:1,bumpMap:low?null:carpet,bumpScale:.005}))
 floor.rotation.x=-pi/2;floor.position.set(0,0,-26)
 const ceiling=print((g,n)=>{
 g.fillStyle='#e9d8bd';g.fillRect(0,0,n,n);speckle(g,n,5500);g.strokeStyle='#897e76';g.lineWidth=4;g.strokeRect(0,0,n,n)
 },256)
 box(0,17,-26,80,.26,76,0xb1a5a3,false,ceiling)
 const glow=print((g,n)=>{
 const ramp=g.createRadialGradient(n/2,n/2,1,n/2,n/2,n/2)
 ramp.addColorStop(0,'#fffada');ramp.addColorStop(.22,'#ffdea687');ramp.addColorStop(1,'#ffeece00')
 g.fillStyle=ramp;g.fillRect(0,0,n,n)
 },128)
 const bulb=new T.SpriteMaterial({map:glow,transparent:true,opacity:.6,depthWrite:false,blending:T.AdditiveBlending,fog:false})
 const shadowMap=print((g,n)=>{
 const grad=g.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2)
 grad.addColorStop(0,'#1a1025df');grad.addColorStop(.64,'#20163192');grad.addColorStop(1,'#170e2600')
 g.fillStyle=grad;g.fillRect(0,0,n,n)
 },128)
 function shadow(x,z,w,d){
 const o=mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false}))
 o.rotation.x=-pi/2;o.position.set(x,.012,z)
 }
 const panels=[]
 for(let x=-32;x<=32;x+=16)for(let z=-56;z<=8;z+=12){
 panels.push([x,16.79,z]);const s=new T.Sprite(bulb);s.scale.set(10,6,1);s.position.set(x,16.55,z);scene.add(s)
 }
 const fixtures=new T.InstancedMesh(new T.BoxGeometry(3.75,.09,1.68),new T.MeshBasicMaterial({color:0xfff9d5,fog:false}),panels.length)
 panels.forEach((v,i)=>fixtures.setMatrixAt(i,new T.Matrix4().makeTranslation(...v)));scene.add(fixtures)
 // Toy packaging in separately culled shelf runs.
 const labels=['ROBOT','PLAY','MOON','123','SPACE','TINY','KIT','STAR']
 const wraps=labels.map((label,j)=>print((g,n)=>{
 const color=['#ee6d62','#6093c9','#ad85ad','#f4be5c','#52748c','#77b6a4','#fb8865','#a4596b'][j]
 g.fillStyle=color;g.fillRect(0,0,n,n);g.fillStyle='#ffe9aa';g.fillRect(9,8,n-18,n-16)
 g.fillStyle=color;g.font='900 29px sans-serif';g.textAlign='center';g.fillText(label,n/2,43)
 g.fillRect(17,52,n-34,n-74)
 g.fillStyle='#e7d7a7'
 if(j%2){g.beginPath();g.arc(81,90,25,0,tau);g.fill()}
 else g.fillRect(54,63,51,43)
 g.fillStyle='#3c455f';g.fillRect(66,81,7,7);g.fillRect(88,81,7,7)
 },160))
 const packGeo=new T.BoxGeometry()
 const packMats=wraps.map(map=>new T.MeshLambertMaterial({map}))
 function shelf(x,z,rot,bays,levels){
 const group=new T.Group();scene.add(group);group.position.set(x,0,z);group.rotation.y=rot
 const w=bays*4
 const pieces=wraps.map(()=>[]),mat=new T.Matrix4()
 function plank(a,y,b,width,h,d,color){
 const o=mesh(new T.BoxGeometry(width,h,d),new T.MeshLambertMaterial({color}),group)
 o.position.set(a,y,b)
 }
 plank(0,levels*.95,-.8,w,levels*1.9,.18,0x443b56)
 for(let i=0;i<=bays;i++)plank(i*4-w/2,levels*.95,0,.18,levels*1.9,1.86,0x7d939a)
 for(let k=0;k<=levels;k++){
 plank(0,k*1.9+.08,0,w,.19,1.9,k%2?0xa9bbc0:0x9f7670)
 if(k===levels)continue
 for(let j=0;j<bays;j++){
 let kind=Math.floor(rand()*8)
 for(let b=0;b<3;b++){
 if(rand()<.11)continue
 const h=.83+rand()*.77
 pieces[kind].push(mat.makeScale(1.13,h,1.12).setPosition(-w/2+j*4+b*1.22+.78,h/2+k*1.9+.19,.14+rand()*.16).clone())
 }
 }
 }
 pieces.forEach((list,k)=>{
 if(!list.length)return
 const o=new T.InstancedMesh(packGeo,packMats[k],list.length)
 list.forEach((m,i)=>o.setMatrixAt(i,m));group.add(o)
 })
 walls.push([x,z,rot%pi===0?w/2+.34:1.32,rot%pi===0?1.32:w/2+.34])
 }
 for(let s of [-1,1]){
 box(39*s,8,-26,.5,18,76,0xc0aac6,true)
 box(0,8,-26+37*s,78,18,.5,0xc8b7b2,true)
 shelf(37*s,-26,-s*pi/2,18,7)
 shelf(0,-26+35*s,s>0?pi:0,18,7)
 shelf(28*s,-32,-s*pi/2,7,4)
 shelf(19*s,-54,0,6,4)
 }
 // The bear stays in its own local frame for its eye and paw animation.
 const bearRoom=new T.Group()
 bearRoom.rotation.y=.55
 bearRoom.position.set(-11+30*Math.sin(.55),0,-11+30*Math.cos(.55))
 scene.add(bearRoom)
 const wave=teddy(bearRoom,orb)
 const plush=print((g,n)=>{
 g.fillStyle='#efdbc3';g.fillRect(0,0,n,n);speckle(g,n,36000)
 })
 plush.repeat.set(4,3)
 bearRoom.traverse(o=>{if(o.isMesh&&o.material.color.getHex()===0xcf8655){
 o.material.map=plush;o.material.bumpMap=plush;o.material.bumpScale=.022;o.material.roughness=1
 }})
 walls.push([-11,-11,5.75,4.76])
 shadow(-11,-11,18,14)
 function rounded(x,y,z,w,h,d,c){
 const o=mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(w,h,d)*.21),new T.MeshStandardMaterial({color:c,roughness:.43}))
 o.position.set(x,y,z);return o
 }
 // Oversized rubber duck on a toy gondola.
 shelf(20,-10,-pi/2,4,3)
 shelf(22,-10,pi/2,4,3)
 orb(19.65,8.25,-10,4.3,2.73,5.1,gold)
 orb(18.65,11.86,-9.8,3.04,3.02,3.1,gold)
 for(const s of [-1,1]){
 orb(16.26,12.33,-9.8+s*1.66,.47,.54,.47,0x372039)
 orb(15.97,12.48,-9.8+s*1.89,.12,.12,.12,0xfff2d2,scene,true)
 orb(15.53,11.2+s*.29,-9.8,1.84,.39,1.82,0xed7137)
 }
 orb(16.32,8.3,-11,1.25,1.45,3.25,0xf5a333)
 box(21,5.87,-10,5.6,.33,16.3,0x537599)
 box(21,5.64,-10,5.83,.12,16.5,gold)
 // Red pedal car.
 rounded(10,1,-17,5.6,1.5,2.9,red);rounded(10,2,-17,3.32,1.88,2.62,red)
 rounded(10,2.37,-17,2.98,1.03,2.74,0x375469)
 for(let s of [-1,1])for(let q of [-1,1]){
 const tyre=orb(10+s*1.81,.76,-17+q*1.36,.81,.81,.36,0x342c44)
 orb(tyre.position.x,.76,-17+q*1.68,.37,.37,.16,cream)
 }
 walls.push([10,-17,3.2,2.2]);shadow(10,-17,9,6)
 function cube(x,z,size,label,col){
 const map=print((g,n)=>{
 g.fillStyle=col;g.fillRect(0,0,n,n);g.fillStyle='#ffe2ad';g.fillRect(12,12,n-24,n-24)
 g.fillStyle=col;g.font='bold 176px sans-serif';g.textAlign='center';g.fillText(label,n/2,189)
 },256)
 const o=rounded(x,size/2,z,size,size,size,0xffffff);o.material.map=map;o.rotation.y=rand()*.5-.25
 walls.push([x,z,size*.61+.28,size*.61+.28]);shadow(x,z,size*2,size*2)
 }
 cube(-6,-1,2.4,'B','#c85366');cube(-8,-2,1.84,'C','#df9c48')
 cube(7,-2,2.45,'A','#ae455a');cube(10,-4,1.43,'D','#478d91')
 cube(-21,-27,3.4,'Z','#5377ab');cube(-22,-34,3,'Y','#c76174');cube(-19,-31,2.23,'X','#df993e')
 // A raised deck, stairs at the back and twin chutes down to the carpet.
 box(0,3,-28,13,6,10,0x5370b4)
 box(0,5.91,-28,13.3,.28,10.3,gold)
 for(const x of [-4.6,-2.3,0,2.3,4.6]){
 rounded(x,3.8,-22.92,1.3,2.13,.19,0x272852)
 box(x,3.8,-22.79,.084,2.06,.04,cream)
 box(x,4.1,-22.78,1.28,.074,.04,cream)
 }

 for(const s of [-1,1]){
 const roof=mesh(new T.ConeGeometry(1.05,2.64,16),new T.MeshStandardMaterial({color:blue}))
 roof.position.set(s*3,10.32,-32.4)
 box(s*3,7.53,-32.4,1.26,3.15,1.26,cream)
 }

 for(let s of [-1,1]){
 for(let z of [-23,-33]){
 const h=z===-23?(s<0?11.8:10.4):10.7
 const tower=mesh(new T.CylinderGeometry(1.81,1.96,h,26),new T.MeshStandardMaterial({color:cream}))
 tower.position.set(s*6,h/2,z)
 for(let y of [1,h-2,h-.2]){
 const band=mesh(new T.CylinderGeometry(2.04,2.04,.45,26),new T.MeshStandardMaterial({color:red}))
 band.position.set(s*6,y,z)
 }
 const spire=mesh(new T.ConeGeometry(2.54,4.35,26),new T.MeshStandardMaterial({color:blue}))
 spire.position.set(s*6,h+2.35,z)
 box(s*6,h+5,z,.082,2,.082,0xffd079)
 box(s*6+.67,h+5.61,z,1.32,.81,.062,gold)
 rounded(s*6,h-3.42,z+1.79,1.05,1.88,.28,0x473b65)
 walls.push([s*6,z,2.18,2.18])
 }
 for(let k=0;k<8;k++)box(6*s,6.51,-24-k*1.14,.91,1.18,.71,red)
 for(let n=0;n<24;n++)box(2.18*s,6-n*.25+.56,-33.25-n*.5,.34,1.12,.51,red)
 }
 for(let k=0;k<24;k++){
 let h=6-k*.25
 box(0,h/2,-33.25-k*.5,4.19,h,.5,k%2?gold:cream)
 }
 for(let j=0;j<7;j++)if(j!==1&&j!==2&&j!==6)box(j-3,6.5,-23.25,.67,1,.62,cream)
 const paths=[
 new T.CatmullRomCurve3(Array.from({length:34},(_,i)=>{
 const f=i/33,a=f*pi*2.35
 return new T.Vector3(-1.6+2.19*Math.sin(a),6.28-5.91*f,-19.94-2.9*Math.cos(a)+4.8*f)
 })),
 new T.CatmullRomCurve3([new T.Vector3(3,6.23,-23),new T.Vector3(3,5.8,-21),new T.Vector3(4,1,-14),new T.Vector3(4,.3,-12)])
 ]
 paths.forEach((path,j)=>{
 const o=mesh(new T.TubeGeometry(path,76,j?1.06:1.26,20,false),new T.MeshStandardMaterial({color:j?gold:red,roughness:.31,side:T.DoubleSide}))
 for(let u of [.03,.29,.55,.81,.98]){
 const band=mesh(new T.TorusGeometry(j?1.06:1.26,.072,6,20),new T.MeshStandardMaterial({color:0xfd9e56}))
 band.position.copy(path.getPointAt(u));band.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),path.getTangentAt(u))
 }
 })
 shadow(0,-24,24,28)
 walls.push([-1.6,-17,3.8,4.82],[4,-16,1.6,5.6])
 return {bearRoom,wave,paths,dispose(){for(const m of maps)m.dispose()}}
}

export function deckHeight(x,z){
 if(Math.abs(x)<6.5&&z>=-33&&z<=-23)return 6
 if(Math.abs(x)<=2.06&&z>=-45&&z< -33)return (45+z)*.5
 return 0
}
export function castleBlocked(x,z,eye){
 const a=Math.abs(x)
 if(a<=1.81&&z<=-24.65)return false
 if(eye>7&&a<4.96&&z>=-32.5&&z<=-24.65)return false
 return (a<6.87&&z> -33.34&&z< -22.64)||(a<2.66&&z>=-45&&z< -33)
}
