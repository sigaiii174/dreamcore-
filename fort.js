import {throws} from './throws.js'
import lightsBelow from './night-photo.js'
import * as T from 'three'
import {pillows,note} from './pillow-assets.js'
const {abs,min,max,sin,cos,PI}=Math
const decode=(s,A)=>new A(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer)
const aerial=new T.TextureLoader().load(lightsBelow)
aerial.colorSpace=T.SRGBColorSpace
const palette=[0xffeddb,0x9bd2cd,0xde7e66,0x666791,0xffcb76,0xb998b5,0xf5dfc2,0x456482]
const openings=[[-7.55,-7],[-7.55,-18],[7.55,-45],[7.55,-57]]
export function fort({scene,box,walls,texture,mesh,low,action,say,tone}){
 let seed=8129
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const weave=texture((g,n)=>{
 g.fillStyle='#eee6df';g.fillRect(0,0,n,n)
 for(let j=0;j<n;j+=3){
 g.fillStyle='rgba(69,54,49,'+(.07+.16*rand())+')';g.fillRect(j,0,1,n);g.fillRect(0,j,n,1)
 }
 for(let i=0;i<3200;i++){
 g.fillStyle=rand()<.5?'#ffffff66':'#48372725'
 g.fillRect(rand()*n,rand()*n,2,rand()*8)
 }
 })
 weave.wrapS=weave.wrapT=T.RepeatWrapping
 const ink=new T.TextureLoader().load(note);ink.colorSpace=T.SRGBColorSpace
 const cloth=new T.MeshStandardMaterial({map:weave,bumpMap:low?null:weave,bumpScale:.0025,roughness:.96,side:T.DoubleSide})
 const batches=new Map(),assets=new Map()
 for(const [id,p,i,uv] of pillows){
 let geo=new T.BufferGeometry(),pos=Float32Array.from(decode(p,Int16Array),v=>v/(id<100?30000:1400))
 geo.setAttribute('position',new T.BufferAttribute(pos,3))
 geo.setIndex(new T.BufferAttribute(decode(i,Uint16Array),1))
 geo.computeVertexNormals()
 let tex=[]
 for(let j=0;j<pos.length;j+=3)tex.push((pos[j]+pos[j+1]*.32)*2,(pos[j+2]+pos[j+1]*.86)*2)
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv&&uv.length===tex.length?uv:tex,2))
 if(id<100){assets.set(id,geo);continue}
 const mat=id===130?new T.MeshStandardMaterial({map:ink,side:T.DoubleSide}):cloth.clone()
 if(id!==130)mat.color.set(id===104?0xf9d3a9:palette[(id*3)%8])
 const piece=mesh(geo,mat)
 piece.position.set(-16,0,-12.5);piece.castShadow=piece.receiveShadow=true
 }
 // Reuse the collection meshes, grouping by shape and section for culling.
 function pillow(id,x,y,z,w,h,d,angle=0,tilt=0,c=palette[Math.floor(rand()*8)]){
 id=({0:11,2:20,4:16,7:15,9:19})[id]??id
 const k=id+'-'+Math.floor(-z/16)
 if(!batches.has(k))batches.set(k,{id,list:[]})
 let o=new T.Object3D()
 o.position.set(x,y,z);o.scale.set(w,h,d)
 o.rotation.set(tilt,angle,(rand()-.5)*.11,'YXZ')
 o.updateMatrix();batches.get(k).list.push([o.matrix,c])
 }
 function stack(x,z,length,alongZ=true,levels=5,lift=0){
 const count=Math.ceil(length/4.5),step=length/count
 for(let j=0;j<levels;j++)for(let i=0;i<count;i++){
 let at=(i+.5)*step-length/2
 pillow(rand()<.6?4:7,x+(alongZ?0:at)+(rand()-.5)*.19,lift+.46+j*.88,z+(alongZ?at:0)+(rand()-.5)*.19,1.86,1.34,step+.84,(alongZ?0:PI/2)+(rand()-.5)*.095,(rand()-.5)*.13,palette[(j*3+Math.floor(-z/9)+i%3+16)%8])
 }
 if(!lift)walls.push([x,z,alongZ?1.16:length/2+.39,alongZ?length/2+.39:1.16])
 }
 function bulb(parent,x,y,z,c,r=.085){
 let o=mesh(new T.SphereGeometry(r,8,6),new T.MeshBasicMaterial({color:c}),parent)
 o.position.set(x,y,z)
 }
 const covers=throws({texture,mesh,low,rand})
 const throats=[[-12.5,4.8,1.18],[-20.4,2.38,1.42],[-50,5.3,1.16],[-60,2.7,1.3]]
 for(let side of [-1,1]){
 const x=side*7.55
 let start=1
 for(let [,z] of openings.filter(a=>a[0]===x)){
 let end=z+1.6
 stack(x,(start+end)/2,start-end)
 stack(x,z,3.55,true,3,1.72)
 covers.drape(x,z,true,1.29,4.78,1.12,side<0?0:1)
 for(let s of [-1,1]){
 const flank=z+s*1.86
 walls.push([x,flank,2.37,1.55])
 for(let i=0;i<3;i++)pillow(16,x,.47+i*.81,flank,1.93,1.15,4.2,PI/2,s*.045)
 }
 for(let s of [-1,1])bulb(scene,x-s*2.39,1.11,z,0x98ffef,.11)
 start=z-1.6
 }
 stack(x,(start-62)/2,start+62)
 // The two wings loop back into the fort at the next low doorway.
 let center=side<0?-12.5:-51
 stack(22.5*side,center,21,true,6)
 for(let s of [-1,1])stack(15*side,center+s*10,15,false,5)
 covers.drape(side*16,center,true,5.2,7.2,3.62,side<0?1:2)
 }
 walls.push([-16,-12.5,4.12,4.57])
 // A spiral of tilted cushions frames a second hidden chamber.
 for(let i=0;i<7;i++){
 let z=-45-i*2.15,x=15+sin(i)*1.6
 for(let j=0;j<4;j++)pillow([0,2,9,14][j],x,.64+j*1.05,z,2.4,1.5,2.5,i*.72,.16*sin(j+i))
 walls.push([x,z,1.52,1.42])
 }
 stack(0,1.9,16,false)
 // The tall stacks support the roof. Inner rows leave a shoulder-width slot.
 for(const [i,[z,length,height]] of throats.entries()){
 for(let s of [-1,1]){
 const center=s*3.93
 walls.push([center,z,3.65,length/2+.24])
 for(let j=0;j<4;j++)for(let row=0;row<3;row++){
 const x=s*(1.9+row*2.04+.08*sin(j+i))
 pillow(16,x,.49+j*.91,z,2.3,1.27,length+.15,(rand()-.5)*.064,s*.05,palette[(row*2+j+i*3)%8])
 }
 for(let end of [-1,1])bulb(scene,s*.91,.42,z+end*(length/2+.12),0xffb565,.07)
 }
 covers.drape(0,z,false,1.32,length+.34,height,i)
 // Layer more fabric above the low bridge to close the space between it and the canopy.
 for(let j=0;j<2;j++)pillow(16,0,height+1.06+j*.83,z,3.35,1.25,length+.05,.03*j)
 }
 covers.drape(0,-3.6,false,6.99,4.2,2.46,1)
 covers.drape(0,-32,false,7.12,6.5,2.52,2)
 covers.drape(0,-42.6,false,6.98,3.2,2.38,0)
 // Woven runners mark the way, with a herringbone stitch at the borders.
 const runner=texture((g,n)=>{
 g.fillStyle='#56394c';g.fillRect(0,0,n,n)
 for(let x=0;x<n;x+=4){
 g.fillStyle=x%8?'#d7855f23':'#210f2730';g.fillRect(x,0,2,n)
 }
 for(let y=0;y<n;y+=32)for(let x of [18,n-18,50,n-50,256]){
 g.save();g.translate(x,y);g.rotate(PI/4);g.fillStyle=x===256?'#825264':'#ca956e'
 g.fillRect(-6,-6,12,12);g.restore()
 }
 })
 for(let z of [-11,-52])box(0,.002,z,2,.006,22,0xffffff,false,runner)
 const floor=(x,z,w,d)=>box(x,-.21,z,w,.42,d,0x947d7c,false,weave)
 floor(0,-11.5,15,27);floor(0,-53,15,30)
 floor(-15,-12.5,15,21);floor(15,-51,15,21)
 for(let s of [-1,1]){
 floor(s*4.85,-31.5,5.3,13)
 // The lip is low enough to see the streets while standing. Keep the two walks clear.
 for(let j=0;j<6;j++){
 const z=-26.05-j*2.18
 pillow(j%2?11:16,s*2.7,.16,z,1.12,.53,2.44,rand()*.16,.07*sin(j),j%2?0x9384aa:0xffd5a4)
 bulb(scene,s*3.36,.096,z,0xffb965,.075)
 }
 for(let j=0;j<3;j++){
 let z=-26.8-j*4.65
 for(let k=0;k<4;k++)pillow(14,s*(6.55-.29*k),.49+k*.87,z,1.85,1.24,2.2,s*.32,.16*k,palette[(j+k+3)%8])
 walls.push([s*6.55,z,.98,1.22])
 }
 }
 for(const z of [-24.68,-38.32])for(let s of [-1,1])
 pillow(20,s*1.78,.11,z,1.1,.42,.88,.12*s,.1,0xc57866)
 // Keep the walkable terrace inside the edge without obstructing the view.
 walls.push([0,-68,9,.53],[-7.63,-65,.52,4],[7.63,-65,.52,4])
 for(let i=-3;i<=3;i++)pillow(2,i*2,.4,-67.82,2.5,1,1.7,rand()*.22)
 for(let s of [-1,1])stack(s*7.55,-64.7,6,true,1)
 for(let z of [-4,-8,-17,-23,-31,-41,-46,-56]){
 let points=[]
 for(let i=0;i<=16;i++){
 let y=2.62-.63*sin(i*PI/16),x=i*.82-6.56
 points.push(new T.Vector3(x,y,z))
 bulb(scene,x,y-.085,z,i%3?0xffbe6e:0xffe5b7)
 }
 mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),32,.021,5,false),new T.MeshBasicMaterial({color:0x251a29}))
 }
 for(let {id,list} of batches.values()){
 let o=new T.InstancedMesh(assets.get(id),cloth,list.length);scene.add(o)
 list.forEach(([m,c],i)=>{o.setMatrixAt(i,m);o.setColorAt(i,new T.Color(c))})
 o.castShadow=o.receiveShadow=true
 }
 const sky=mesh(new T.SphereGeometry(290,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 dir;void main(){vec3 v=normalize(dir);float h=abs(v.y+.05);vec3 c=mix(vec3(.027,.039,.096),vec3(.39,.275,.365),exp(-h*7.));float m=distance(v,normalize(vec3(.26,.163,-1.)));c+=vec3(.85,.76,.61)*(1.-smoothstep(.032,.034,m)+.23*exp(-m*12.));gl_FragColor=vec4(c,1.);}`}))
 const below=mesh(new T.PlaneGeometry(500,500),new T.ShaderMaterial({
 uniforms:{photo:{value:aerial}},
 vertexShader:`varying vec2 plane;void main(){plane=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 plane;uniform sampler2D photo;
 void main(){
 vec2 uv=plane/(46.+abs(plane)*1.94)+.5;
 vec3 lights=texture2D(photo,uv).rgb;
 gl_FragColor=vec4(mix(lights,vec3(.004,.006,.018),smoothstep(48.,148.,length(plane))),1.);
 #include <colorspace_fragment>
 }`
 }))
 below.rotation.x=-PI/2;below.position.set(0,-25,-33)
 // Brass mobiles in the side rooms play complementary phrases.
 const mobiles=[]
 for(const [x,z,notes] of [[-11,-12,[392,587,659,784,880]],[11,-51,[330,494,587,659,784]]]){
 const mobile=new T.Group();scene.add(mobile);mobile.position.set(x,3.54,z)
 const brass=new T.MeshStandardMaterial({color:0xf9bd71,metalness:.18,roughness:.36,emissive:0x5e371a})
 const hoop=mesh(new T.TorusGeometry(.68,.027,6,36),brass,mobile)
 hoop.rotation.x=PI/2
 const string=new T.MeshBasicMaterial({color:0xc38d6a})
 mesh(new T.CylinderGeometry(.013,.013,1.65,5),string,mobile).position.y=.82
 const bells=[]
 for(let i=0;i<5;i++){
 const a=i*PI*.4,r=.68,h=.31+i*.068
 let link=mesh(new T.CylinderGeometry(.008,.008,h,5),string,mobile)
 link.position.set(sin(a)*r,-h*.5,cos(a)*r)
 const bell=mesh(new T.CylinderGeometry(.047,.06,.54-i*.056,10),brass,mobile)
 bell.position.set(sin(a)*r,-h-.22,cos(a)*r)
 bells.push(bell)
 bulb(mobile,sin(a)*r,-h-.56,cos(a)*r,0xffcf88,.057)
 }
 let timer=5
 action(x,z,'Play the chimes',()=>{timer=0},2.1)
 mobiles.push(dt=>{
 mobile.rotation.y+=dt*(.13+.92*max(0,1-timer/3))
 for(let i=0;i<5;i++){
 let age=timer-i*.36
 if(age<=0&&age+dt>0)tone(notes[i],1.87,.12)
 bells[i].rotation.z=age>0?.48*sin(age*12)*Math.exp(-age*1.83):0
 }
 timer+=dt
 })
 }
 const lights=[]
 for(let i=0;i<3;i++){let l=new T.PointLight(0xffbf88,24,13,1.7);scene.add(l);lights.push(l)}
 const beacons=[[-4.7,2.6,-7],[4.7,2.6,-45],[-12,2.1,-11],[12,2.1,-51],[-4,2.1,-31],[4,2.1,-31],...[-4,-8,-17,-23,-31,-41,-46,-56].map(z=>[0,1.94,z])].map(a=>new T.Vector3(...a))
 scene.fog=new T.FogExp2(0x191528,.029)
 const state={fall:0,crawl:false,dispose(){covers.dispose();runner.dispose();weave.dispose();ink.dispose()},inDoor:(x,z)=>openings.some(([a,b])=>abs(a-x)<3.54&&abs(b-z)<1.19)||throats.some(([b,len])=>abs(x)<1.3&&abs(z-b)<len/2+1.42)}
 state.update=(p,dt,keys)=>{
 for(const ring of mobiles)ring(dt)
 let low=state.inDoor(p.x,p.z)
 state.crawl=low||!!(keys.KeyC||keys.ControlLeft)
 if(!state.fall&&p.z<-25&&p.z>-38&&abs(p.x)<2.2){state.fall=.001;tone(95,1.45,.31,23)}
 if(state.fall){
 state.fall+=dt;p.y-=dt*state.fall*17
 if(state.fall>=1.55){state.fall=0;state.crawl=false;p.set(0,1.65,0);say('Back at the first arch. Stay beside the amber lights.');return true}
 }else p.y+=((state.crawl?.61:1.65)-p.y)*min(1,dt*16)
 const order=beacons.sort((a,b)=>a.distanceToSquared(p)-b.distanceToSquared(p))
 lights.forEach((l,i)=>{l.position.copy(order[i]);l.intensity=13*max(0,1-order[i].distanceTo(p)/16)})
 sky.position.copy(p)
 return false
 }
 return state
}
