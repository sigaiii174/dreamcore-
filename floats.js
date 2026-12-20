import * as T from 'three'
import {lifebuoy} from './channel.js'

function duck(){
 const group=new T.Group(),ball=new T.SphereGeometry(1,16,12)
 function part(color,x,y,z,w,h,d){
 const o=new T.Mesh(ball,new T.MeshStandardMaterial({color,roughness:.32}))
 o.scale.set(w,h,d);o.position.set(x,y,z);group.add(o);return o
 }
 part(0xffbf02,0,.045,0,.21,.17,.28)
 part(0xffd118,0,.24,.14,.155,.16,.15)
 part(0xff6205,0,.205,.28,.103,.042,.11)
 part(0xffbf02,0,.117,-.21,.117,.07,.124).rotation.x=.64
 for(const s of [-1,1]){
 part(0x171421,s*.081,.269,.262,.024,.027,.02)
 part(0xffda28,s*.17,.084,-.05,.068,.095,.169)
 }
 const head=new T.Group()
 head.position.set(0,.15,.09)
 group.add(head)
 for(const i of [6,4,2,1])head.attach(group.children[i])
 return group
}

export function flotilla(scene,walls){
 const items=[],toy=duck()
 // Short spreading wakes, batched and restricted to nearby swimming ducks.
 const wakes=new T.InstancedMesh(new T.RingGeometry(.94,1,24,1,Math.PI*1.18,Math.PI*.64),
 new T.MeshBasicMaterial({color:0xbcfff6,transparent:true,opacity:.32,side:T.DoubleSide,depthWrite:false}),96)
 const stamp=new T.Object3D()
 wakes.frustumCulled=false;wakes.count=0;scene.add(wakes)
 let riding=null,time=0
 const blocked=(x,z,r)=>walls.some(([a,b,w,d])=>Math.abs(x-a)<w+r&&Math.abs(z-b)<d+r)
 function place(x,z,ring){
 const o=new T.Group(),model=ring?lifebuoy(o):toy.clone()
 if(ring)model.rotation.x=-Math.PI/2
 else {o.add(model);model.rotation.y=items.length*2.4}
 const r=ring?.75:0
 for(let i=0;i<60&&blocked(x,z,r);i++)x+=.5
 o.position.set(x,.055,z);scene.add(o)
 const phase=items.length*2.39
 if(!ring)model.scale.setScalar(.81+.23*Math.cos(phase)**2)
 items.push({o,r,ring,model,homeX:x,homeZ:z,phase,vx:0,vz:0})
 }
 for(const [x,z] of [[-7,74],[-29,34],[26,12],[25,-12],[-12,-46],[6,-75]]){
 place(x,z,true);place(x-2,z+1,false);place(x+2,z-2,false)
 }
 for(const [x,z] of [[-17,73],[-20,65],[18,15],[-16,-25],[-3,-21],[15,-55],[39,19],[9,-81]]){
 place(x,z,false);place(x+1.15,z+.54,false)
 }
 place(-10.8,76.4,false)
 return {items,get riding(){return riding},
 near(p){
 if(riding)return {label:'Leave lifebuoy',fn:()=>{riding.vx=2;riding=null}}
 const b=items.find(b=>b.ring&&Math.hypot(p.x-b.o.position.x,p.z-b.o.position.z)<1.9)
 if(b)return {label:'Climb into lifebuoy',fn:()=>{riding=b;p.x=b.o.position.x;p.z=b.o.position.z}}
 },
 update(p,dt,wave){
 time+=dt;wakes.count=0
 const blend=1-Math.exp(-11*dt)
 for(const b of items){
 const q=b.o.position,dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz)
 if(d>16){b.o.visible=d<34;continue}
 b.o.visible=true
 if(!b.ring){
 const a=b.phase+time*.41,beat=6*time+b.phase
 const model=b.model,head=model.children[4]
 // Follow a small circuit, easing away from swimmers and other toys.
 let x=b.homeX+1.34*Math.sin(a)-q.x,z=b.homeZ+.94*Math.cos(a*1.25)-q.z
 for(const other of items){
 if(other===b)continue
 const u=q.x-other.o.position.x,v=q.z-other.o.position.z
 const r2=u*u+v*v
 if(r2<(other.ring?2.45:.52)){
 const f=Math.min(8,.84/(r2+.02))
 x+=u*f;z+=v*f
 }
 }
 if(d<1.46){x+=dx*2;z+=dz*2}
 const target=Math.atan2(x,z)-model.rotation.y
 model.rotation.y+=Math.atan2(Math.sin(target),Math.cos(target))*(1-Math.exp(-dt*2.6))
 const stroke=(.64+.24*Math.sin(beat))*Math.min(1,Math.hypot(x,z)*1.5)
 b.vx+=dt*stroke*Math.sin(model.rotation.y)
 b.vz+=dt*stroke*Math.cos(model.rotation.y)
 if(d<9)for(let i=0;i<3;i++){
 const age=(time*.64+b.phase/10+i/3)%1,a=model.rotation.y
 const behind=.18+.49*age
 stamp.position.set(q.x-behind*Math.sin(a),.018,q.z-behind*Math.cos(a))
 stamp.rotation.set(Math.PI/2,a,0,'YXZ')
 stamp.scale.set(.21+age*.3,.16+.15*age,1)
 stamp.updateMatrix();wakes.setMatrixAt(wakes.count++,stamp.matrix)
 }
 const dip=Math.pow(Math.max(0,Math.sin(.84*time+b.phase)),24)
 head.rotation.y=.29*Math.sin(a*3)
 head.rotation.x=.06*Math.sin(beat)+.62*dip
 model.rotation.x=.036*Math.sin(beat)+.28*dip
 model.rotation.z=.046*Math.sin(beat*.5)
 model.position.y=.013*Math.sin(beat*.5)-.034*dip
 for(let j=2;j<=3;j++)model.children[j].rotation.z=(j===2?1:-1)*(.13+.11*Math.sin(beat))
 }
 const h=b.ring?.54:.16
 const sx=wave(q.x+h,q.z)-wave(q.x-h,q.z),sz=wave(q.x,q.z+h)-wave(q.x,q.z-h)
 q.y+=(.055+Math.max(-.13,Math.min(.18,wave(q.x,q.z)*3))-q.y)*blend
 const tilt=b.ring?1.5:6
 b.o.rotation.x+=(-sz*tilt-b.o.rotation.x)*blend
 b.o.rotation.z+=(sx*tilt-b.o.rotation.z)*blend
 if(b===riding){
 if(blocked(p.x,p.z,b.r)){p.x=q.x;p.z=q.z}
 q.x=p.x;q.z=p.z;b.vx=b.vz=0;continue
 }
 const push=Math.max(0,b.r+.55-d)*78/(d||1),drag=Math.exp(-2.6*dt)
 b.vx=(b.vx+(dx*push-sx*12)*dt)*drag
 b.vz=(b.vz+(dz*push-sz*12)*dt)*drag
 if(!blocked(q.x+b.vx*dt,q.z,b.r))q.x+=b.vx*dt
 else b.vx*= -.3
 if(!blocked(q.x,q.z+b.vz*dt,b.r))q.z+=b.vz*dt
 else b.vz*= -.3
 }
 wakes.instanceMatrix.needsUpdate=true
 }}
}
