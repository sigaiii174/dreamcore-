import * as T from 'three'

// Built in the same local coordinate frame as the rotating landing.
export function landing({scene,box,orb,wood,rug,paper,action,walls,tone,opened}){
 const doors=[]
 const wall=(z,d)=>box(-3.1,2.2,z,.24,4.4,d,0xffe6bc,true,paper)
 let start=0
 for(const [i,z] of [-8,-21,-31].entries()){
 wall((start+z+1)/2,start-z-1);start=z-1
 box(-3.1,3.8,z,.25,1.2,2,0xffe6bc,false,paper)
 const color=[0x487575,0x90404b,0x526388][i]
 const hinge=new T.Group();scene.add(hinge);hinge.position.set(-3.1,0,z-1)
 function panel(x,y,u,w,h,d,c){
 const part=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c,roughness:.72}))
 part.position.set(x,y,u);hinge.add(part)
 }
 panel(0,1.58,1,.13,3.16,1.99,color)
 for(let s of [-1,1]){
 box(-3.1,1.6,z+s*1.04,.42,3.2,.14,0x633929)
 for(let y of [.8,2.35]){
 panel(s*.073,y,1,.04,1.27,1.62,0x382430)
 panel(s*.098,y,1,.04,1.17,1.52,color)
 }
 orb(s*.2,1.28,1.74,.117,.117,.117,0xffc971,hinge)
 }
 box(-3.1,3.2,z,.42,.18,2.24,0x633929)
 box(-3.1,.015,z,.4,.03,2,0xb87d44)
 const blocker=[-3.1,z,.46,1.32];walls.push(blocker)
 const door={hinge,blocker,z,age:0}
 doors.push(door)
 const unlock=()=>{
 door.age=.001
 opened.add(i)
 door.prompt.range=0
 }
 const label=['Open the music room','Open the reading room','Open the nursery'][i]
 door.prompt=action(-2.87,z,label,()=>{unlock();tone(180,.76,.14,53)},2.35)
 if(opened.has(i)){unlock();door.age=1}
 // Recessed floor, ceiling, wallpaper and moulding.
 box(-7.2,-.12,z,8,.24,8,0xb2825b,false,wood)
 box(-7.2,4.46,z,8,.13,8,0xe6c9a0)
 box(-11.2,2.2,z,.2,4.4,8,0xf5dfbd,true,paper)
 box(-7.1,.015,z,4.7,.03,4.9,color,false,rug)
 for(let s of [-1,1]){
 box(-7.2,2.2,z+s*3.95,8,4.4,.15,0xedc997,true,paper)
 for(let y of [.14,4.24])box(-7.2,y,z+s*3.82,8,.24,.14,0x704128)
 }
 box(-7,3.99,z,.035,.87,.035,0x3e241e)
 orb(-7,3.51,z,.49,.3,.49,0xffdf96,scene,true)
 if(i===0){
 // Upright piano with individually spaced keys and a velvet bench.
 box(-10.25,1.16,z,1.12,2.32,4.2,0x382128,true,wood)
 box(-9.45,1.05,z,.69,.19,4.08,0x301b1a,true)
 for(let j=0;j<28;j++){
 box(-9.4,1.17,z-1.89+j*.14,.55,.09,.13,0xfff4da)
 if(![2,6].includes(j%7))box(-9.52,1.26,z-1.82+j*.14,.31,.1,.082,0x170e18)
 }
 box(-8,.46,z,.75,.22,1.84,0x984137,true)
 for(let s of [-1,1])box(-8,.19,z+s*.73,.61,.38,.16,0x442721)
 let key=0
 action(-8.97,z,'Play a note',()=>tone([262,330,392,494,523,392][key++%6],1.6,.15),2.3)
 }else if(i===1){
 for(const s of [-1,1]){
 box(-7.4,1.78,z+s*3.42,6.6,3.56,.74,0x492621,true)
 for(let k=0;k<5;k++)for(let b=0;b<23;b++){
 const h=.38+.25*Math.abs(Math.sin(k*14+b*8))
 box(-10.47+b*.28,k*.69+.1+h/2,z+s*3.01,.24,h,.28,[0x485c5d,0xc88955,0x773137,0x386150][(b+k)%4])
 }
 }
 box(-9.5,.58,z,1.85,.42,2,0x7d3445,true)
 box(-10.26,1.16,z,.42,1.86,2,0x742735)
 for(let s of [-1,1])box(-9.48,.93,z+s*.93,1.89,.43,.27,0x823146)
 }else{
 box(-9.7,.52,z,2.45,.64,4.6,0xe6c6ab,true)
 box(-9.7,.9,z+.6,2.5,.25,3.44,0x577893)
 orb(-9.72,1.02,z-1.59,1.08,.32,.61,0xf4ecd5)
 for(let k=0;k<6;k++){
 let x=-9.5+Math.cos(k*1.05),b=z+Math.sin(k*1.05),h=1.1+k*.18
 box(x,4.4-h/2,b,.02,h,.02,0xcdbc99)
 orb(x,4.4-h,b,.21,.21,.21,[0xffd575,0x90dbea,0xf4a99e][k%3],scene,true)
 }
 }
 }
 wall((start-36)/2,start+36)
 return dt=>{
 for(const d of doors)if(d.age){
 d.age=Math.min(1,d.age+dt*1.06)
 d.hinge.rotation.y=-Math.PI*.5*d.age*d.age*(3-2*d.age)
 if(d.age>.83){d.blocker[0]=-4.1;d.blocker[1]=d.z-1;d.blocker[2]=1.29;d.blocker[3]=.36}
 }
 }
}
