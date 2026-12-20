import * as T from 'three'
const {abs,min,max,hypot,sin,cos,PI}=Math
export const route=[[0,0],[0,-14],[17,-14],[17,-29],[-8,-29],[-8,-44],[12,-44],[12,-60],[-13,-60],[-13,-76],[2,-76],[2,-91]]
// Each right-angle bend has a 2m wide continuous ledge on one side.
const runs=route.slice(1).map(([x,z],i)=>{
 let [a,b]=route[i],u=Math.sign(x-a),v=Math.sign(z-b)
 return {a,b,u,v,len:hypot(x-a,z-b)}
})
function inside(x,z,r,offset=0){
 return runs.some(({a,b,u,v,len})=>{
 let dx=x-a+v*offset,dz=z-b-u*offset,k=dx*u+dz*v
 return k>=-r&&k<=len+r&&abs(dz*u-dx*v)<=r
 })
}
function bounds(i){
 const {len,u,v}=runs[i],first=runs[i-1],next=runs[i+1]
 const start=first?2.35*(first.u*v-first.v*u):0
 const end=next?2.35*(u*next.v-v*next.u):0
 return {start:start-1.05,stop:len-end+1.05}
}
const deck=(x,z)=>z>=-2.6||z<=-88.5||runs.some(({a,b,u,v},i)=>{
 const {start,stop}=bounds(i),k=(x-a)*u+(z-b)*v
 return abs((z-b)*u-(x-a)*v-2.35)<1.05&&k>=start&&k<=stop
})
export function channel({scene,box,tile,lamp,glow}){
 const radius=3.45
 let rail=lifebuoy(scene)
 rail.rotation.x=-PI/2;rail.position.set(.3,.06,-5)
 const vxz={x:0,z:0}
 let state={rail,vy:0,air:10,under:false,wet:0,riding:false,dead:0,checkpoint:0,splash:0}
 box(0,5.75,-45,60,.25,110,0x526962,false,tile)
 const bulbs=[],rects=[]
 function addDeck(x,z,w,d){rects.push([x-w/2,x+w/2,z-d/2,z+d/2].map(n=>Math.round(n*100)/100))}
 for(let i=0;i<runs.length;i++){
 let {a,b,u,v,len}=runs[i],x=a+u*len/2,z=b+v*len/2

 for(let s of [-1,1]){
 let start=i&&s*(runs[i-1].u*v-runs[i-1].v*u)>0?radius:-radius
 let end=i+1<runs.length&&s*(u*runs[i+1].v-v*runs[i+1].u)>0?radius:-radius
 let l=len-start-end,c=(start-end)/2
 box(x+u*c-v*radius*s,-32,z+v*c+u*radius*s,abs(u)*l+.18,76,abs(v)*l+.18,0x719498,false,tile)
 box(x+u*c-v*3.34*s,.75,z+v*c+u*3.34*s,abs(u)*l+.1,.22,abs(v)*l+.1,0x1e4b54)
 }
 const {start,stop}=bounds(i),mid=(start+stop)/2;addDeck(a+u*mid-v*2.35,b+v*mid+u*2.35,u?stop-start:2.1,v?stop-start:2.1)
 for(let j=1;j<len;j+=3){
 let X=a+u*j,Z=b+v*j
 if(j>=start+.12&&j<=stop-.12)box(X-v*1.42,.206,Z+u*1.42,.18,.02,.18,0xe0ffff)
 if(j%2===1){
 box(X,5.55,Z,abs(u)*1.4+.32,.1,abs(v)*1.4+.32,0xe0ffff)
 glow(X,5.38,Z);bulbs.push(new T.Vector3(X,5.32,Z))
 }
 }
 }
 for(let [x,z] of [[0,0],[2,-91]]){
 addDeck(x,z,6.9,5.2)
 box(x,-30,z+(z===0?3.42:-3.42),7,73,.2,0x688082,false,tile)
 }
 // Union ledges by horizontal strip so bend faces never overlap.
 const cuts=[...new Set(rects.flatMap(r=>r.slice(2)))].sort((a,b)=>a-b)
 for(let i=1;i<cuts.length;i++){
 const z=(cuts[i]+cuts[i-1])/2, spans=[]
 for(const [a,b] of rects.filter(r=>r[2]<z&&z<r[3]).sort((a,b)=>a[0]-b[0])){
 let last=spans.at(-1)
 if(last&&last[1]>=a)last[1]=max(last[1],b)
 else spans.push([a,b])
 }
 for(const [a,b] of spans)box((a+b)/2,.04,z,b-a,.32,cuts[i]-cuts[i-1],0x99977d,false,tile)
 }
 box(2,1.8,-94.2,2,3.6,.25,0x174352)
 lamp(2,3,-92,0xffb33e,32,8)
 let follow=lamp(0,4,0,0x81dcd6,24,12)
 const wall=(x,z)=>!inside(x,z,3.04)
 function mount(p){
 if(state.riding){
 for(let j=0;j<12;j++){
 let x=p.x+1.48*cos(j*PI/6),z=p.z+1.48*sin(j*PI/6)
 if(!wall(x,z)){p.x=x;p.z=z;state.riding=false;return}
 }
 }else if(hypot(p.x-rail.position.x,p.z-rail.position.z)<1.9&&p.y>-.6){
 state.riding=true;p.x=rail.position.x;p.z=rail.position.z;state.vy=0
 }
 }
 function update(p,dt,keys,fromX,fromZ,t){
 let b=rail.position,dx=b.x-p.x,dz=b.z-p.z,d=hypot(dx,dz)||.001
 if(state.dead>0){
 state.dead-=dt
 if(state.dead<=0){
 state.dead=0;state.vy=0;state.air=10;state.riding=false;state.wet=0
 p.set(0,1.85,0);b.set(.3,.06,-5);vxz.x=vxz.z=0;state.under=false
 }
 return
 }
 if(state.riding){
 vxz.x+=(p.x-fromX)/max(dt,.001)*dt*3.5;vxz.z+=(p.z-fromZ)/max(dt,.001)*dt*3.5
 }else if(d<1.28&&p.y>-.7&&p.y<1.6){
 let speed=min(5,(1.28-d)*16)
 vxz.x=dx/d*speed;vxz.z=dz/d*speed
 }
 for(let axis of ['x','z']){
 let before=b[axis];b[axis]+=vxz[axis]*dt
 if(!inside(b.x,b.z,2.38)||deck(b.x,b.z)||deck(b.x+.82,b.z)||deck(b.x-.82,b.z)||deck(b.x,b.z+.82)||deck(b.x,b.z-.82)){b[axis]=before;vxz[axis]*=-.35}
 vxz[axis]*=Math.exp(-dt*(state.riding?3:1.55))
 }
 b.y=.065+.025*sin(t*2);rail.rotation.y=.032*sin(t*1.8)+vxz.x*.032
 let dry=deck(p.x,p.z)
 if(state.riding){p.x=b.x;p.z=b.z;p.y=b.y+.65;state.vy=0}
 else if(dry){p.y=min(1.85,p.y+dt*5);state.vy=0}
 else{
 if(keys.Space&&p.y<.46){state.vy=3.5;keys.Space=false}
 if(keys.ControlLeft||keys.KeyC)state.vy=-2.4
 state.vy+=(-.67-state.vy)*dt*2.2;p.y+=state.vy*dt
 }
 if(state.under&&p.y>=0)state.wet=4.8
 if(!state.under&&p.y<0)state.splash=1
 state.under=p.y<0
 state.wet=max(0,state.wet-dt)
 state.air=state.under?max(0,state.air-dt):10
 if(state.air<1e-6)state.dead=1.6
 follow.position.copy(bulbs.reduce((a,b)=>a.distanceToSquared(p)<b.distanceToSquared(p)?a:b))
 scene.fog.color.set(state.under?0x00353f:0x24565e);scene.fog.density=state.under?.165:.082;scene.background.copy(scene.fog.color)
 }
 return Object.assign(state,{wall,mount,update,deck})
}

export function lifebuoy(scene){
 let rail=new T.Group();scene.add(rail)
 let mat=new T.MeshStandardMaterial({color:0xf2390e,roughness:.36})
 for(let i=0;i<8;i++){
 let band=new T.Mesh(new T.TorusGeometry(.78,.192,14,24,i%2?.28:PI/2-.28),i%2?new T.MeshStandardMaterial({color:0xfff4db}):mat)
 band.rotation.z=Math.floor(i/2)*PI/2+(i%2?PI/2-.28:0);rail.add(band)
 }
 let rope=new T.Mesh(new T.TorusGeometry(1.01,.023,6,56),new T.MeshStandardMaterial({color:0xecd2a2}));rail.add(rope)
 return rail
}
