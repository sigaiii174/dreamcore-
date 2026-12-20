export function scenery({T,box,orb,mesh,texture,walls,height,parts,tile,paper,rug,wood}){
 const {sin,cos,PI}=Math
 const enamel=texture((g,n)=>{
 for(let i=0;i<6;i++)for(let j=0;j<6;j++){
 g.fillStyle='#547973';g.fillRect(i*n/6,j*n/6,n/6+1,n/6+1)
 g.fillStyle=(i+3*j)%17===2?'#8dcc83':(5*i+2*j)%29===4?'#d97556':'#cae5da'
 g.fillRect(i*n/6+2,j*n/6+2,n/6-3,n/6-3)
 }
 })
 function tube(points,r,color,open=false){
 const path=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)))
 const o=mesh(new T.TubeGeometry(path,28,r,20,false),new T.MeshStandardMaterial({color,roughness:.18,side:T.DoubleSide}))
 if(open)for(let u of [.01,.23,.47,.74,.995]){
 let ring=mesh(new T.TorusGeometry(r,.055,6,24),new T.MeshStandardMaterial({color:0xc2ded5}))
 ring.position.copy(path.getPointAt(u));ring.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),path.getTangentAt(u))
 }
 return o
 }
 function atrium(n){
 const side=n===2?-1:1,w=n===3?4.7:3.1
 box(0,-.17,-18,w*2,.34,36,0xc58374,false,rug)
 box(0,4.55,-18,w*2,.28,36,0xdcb98a)
 for(let s of [-1,1]){
 if(!n&&s===-1)continue
 box(s*w,.27,-18,.2,.54,36,0xe6cc94,true)
 box(s*w,-12,-18,.32,24,36,0x654130)
 if(s!==side&&n!==3){
 box(s*w,2.2,-18,.25,4.4,36,0xfce6ae,true,paper)
 for(let z of [-8,-21,-31]){
 box(s*(w-.2),1.55,z,.2,3.1,1.7,0x674430)
 box(s*(w-.32),1.55,z,.08,2.88,1.48,0xb47c48)
 }
 continue
 }
 for(let z of [-.2,-12,-24,-35.8])box(s*w,2.2,z,.36,4.4,.4,0xf7dfb0,true,paper)
 // Staggered gabled facades face across the void.
 for(let row=0;row<5;row++)for(let j=0;j<6;j++){
 let z=-3-6*j,y=.3-row*5.8+1.6*sin(j*3+n),x=s*(11+2*cos(j+row*2))
 box(x,y,z,4,4.5,5.7,[0xbe814b,0x9c7048,0xcbb080][(row+j+n)%3],false,wood)
 box(x,y-2.2,z,4.5,.24,5.92,0xeac690)
 for(let a of [-1,1]){
 let roof=new T.BoxGeometry(4.6,.24,3.51);roof.rotateX(a*.5);roof.translate(x,y+2.37,z+a*1.46)
 ;(parts.gables??={list:[],color:0x40241d}).list.push(roof)
 let f=x-s*2.09,b=z+a*1.32
 box(f,y,b,.15,2.15,1.54,0x462e23)
 box(f-s*.09,y,b,.06,1.89,1.32,(j+row+a)%3?0xffba57:0x32262a)
 box(f-s*.14,y,b,.04,1.92,.06,0x673c21)
 box(f-s*.14,y,b,.04,.08,1.34,0x673c21)
 }
 }
 }
 if(!n)box(0,2,0,6,5,.3,0x40231c,true)
 for(let z of [-4,-16,-29])orb(0,4.34,z,.79,.07,.79,0xffda88,undefined,true)
 }
 function jungle(n){
 let lime=0xb3ba32,rose=0xad5479
 for(let s of [-1,1]){
 box(s*23.94,6,-18,.3,12,36,0xffffff,true,enamel)
 for(let z of [0,-36])box(s*13.5,6,z,21,12,.44,0xffffff,true,enamel)
 for(let j=0;j<18;j++){
 let h=2+sin(j*.8+n)
 box(s*23.69,h/2,-1-j*2,.22,h,2,0x278c67,false,tile)
 }
 }
 box(0,12,-18,48,.25,36,0x98b5a7,false,tile)
 for(let z of [-5,-16,-29])for(let x of [-10,0,10])box(x,11.8,z,2,.15,2,0xe0ffff)
 for(let s of [-1,1]){
 if(n===1){
 // Suspended rope bridge, low padded islands and cargo nets.
 for(let z of [-8,-23]){
 box(s*10,3.8,z,.36,7.6,.36,lime,true)
 box(s*10,7.6,z,3,.34,3,rose)
 }
 for(let z=-23;z<=-8;z+=.55)box(s*10,4,z,.06,7.5,.06,0x354c40)
 for(let y=.4;y<8;y+=.55)box(s*10,y,-15.5,.06,.06,15,0x354c40)
 for(let x=0;x<10;x++){
 let y=6.5+.01*x*x
 box(s*(x+.5),y,-8,.94,.29,3,0xdc8156)
 for(let z of [-6.65,-9.35])box(s*(x+.5),y+1,z,.06,2,.06,lime)
 }
 tube([[0,8.5,-6.65],[s*5,8.8,-6.65],[s*10,9.5,-6.65]],.08,0xffdb94)
 if(s>0)for(let j=0;j<4;j++)box(3+j,1+j*.35,-12-j*2,4,2+j*.7,2, j%2?rose:lime,true)
 continue
 }
 if(n===2){
 for(let j=0;j<4;j++){
 let z=-7-j*6
 let x=s===1?9:-6
 box(x,4,z,.55,8,.55,j%2?lime:rose,true)
 tube([[x,4,z],[x,7,z],[2,9,z],[-.5,8,z]],.44,j%2?0x80cec9:rose)
 if(s<0)for(let i=0;i<5;i++){
 let a=-7-i*2
 box(a,1.3,z,1.8,2.6,.8,i%2?0x9784d0:0xc57944,true)
 orb(a,2.6,z,.9,.72,.44,i%2?0x9784d0:0xc57944)
 }
 }
 continue
 }
 if(n===3){
 for(let j=0;j<6;j++){
 let x=s*(14+2*sin(j)),z=-4-j*5
 tube([[x,0,z],[x,7,z],[x-s*2,9,z]],.12,0xaab77b)
 orb(x-s*2,9,z,1,1.35,1,j%2?rose:lime)
 }
 continue
 }
 let x=s*6,z=-11
 for(let i=0;i<3;i++)for(let j=0;j<2;j++){
 let a=x+s*i*3,b=z+j*3
 box(a,4,b,.12,8,.12,0xbdd1c6,true)
 for(let y of [0,3.8,7.6]){
 orb(a,y,b,.23,.23,.23,rose)
 if(y<7)box(a,y+1.9,b,.35,3.25,.35,lime)
 if(i<2)box(a+s*1.5,y,b,3,.12,.12,0xb5c9c4)
 }
 }
 for(let i=0;i<2;i++){
 box(x+s*(1.5+3*i),3.7,z+1.5,3,.23,3,rose)
 box(x+s*(1.5+3*i),i?1.9:5.7,z+3,2.72,3.45,.16,i?0xbc6647:0xd08b4e,true)
 }
 tube([[x,6,z],[x,6,z-3],[s*17,6,z-4],[s*22,9,z-2]],1.35,n===1?0x52a892:rose,true)
 orb(x,6,z+.5,1.48,1.48,1.48,lime)
 orb(x,5.74,z+1.17,1.27,1.24,1.04,0x101921)
 }
 }
 function baths(){
 box(-36,5,60,1,12,25,0xffffff,true,tile)
 box(-14,5,47,22,12,1,0xffffff,false,tile)
 walls.push([-14,47,11,1])
 for(let i=0;i<4;i++){
 let x=-21+i*3
 box(x,10.45,64,1,.1,1,0xe0ffff)
 }
 
 const aqua=0x64cfc2
 function mushroom(x,z,h){
 tube([[x,-1,z],[x,h,z]],.85,0xb1e5c7)
 orb(x,h,z,4.2,1.75,4.2,0xbf4146);orb(x,h-.42,z,4.18,1.16,4.18,0xffe6be)
 for(let j=0;j<11;j++)orb(x+3.44*sin(j*6.28/11),h+.96,z+3.44*cos(j*6.28/11),.46,.24,.46,0xffe4c4)
 walls.push([x,z,1.24,1.24])
 }
 for(let a of [[-21,63,6.6],[-4,53,7.9],[16,18,7],[46,26,6],[-44,59,5]])mushroom(...a)
 for(let [x,z] of [[-17,69],[21,12],[-19,-27]]){
 orb(x,.21,z,2.42,1.24,2.12,0x379b48)
 orb(x,.2,z+1.67,2,.84,.68,0x75b934)
 orb(x,.1,z+1.83,1.82,.68,.67,0x210f23)
 for(let s of [-1,1]){
 orb(x+s*.88,1.33,z+.66,.91,.93,.9,0x389541)
 orb(x+s*.88,1.39,z+1.07,.75,.73,.68,0xcaffdf)
 orb(x+s*.88,1.54,z+1.56,.43,.48,.31,0x082329)
 orb(x+s*.78,1.71,z+1.84,.12,.12,.08,0xffffff,undefined,true)
 }
 walls.push([x,z,2.85,2.65])
 }
 for(let [x,z,s] of [[-12.8,68,1],[37,16,-1],[-3,-24,1],[17,-58,-1]]){
 tube([[x,1.18,z],[x,1.35,z-3],[x+s*4,4,z-6],[x+s*11,6,z-6],[x+s*14,8,z+3],[x,8,z+7],[x-s*12,6,z+3]],1.42,aqua,true)
 walls.push([x,z-1.6,1.77,3.2])
 }
 for(let i=0;i<9;i++){
 let a=2*PI*i/9
 tube([[10+10*sin(a),-1,-79+6*cos(a)],[10+10*sin(a),8,-79+6*cos(a)]],.61,0x46999a)
 }
 }
 return {atrium,jungle,baths}
}
