import * as T from 'three'
const {sin,cos,PI,abs}=Math

export function throws({texture,mesh,low,rand}){
 const fabrics=[]
 function fabric(base,band,stitch){
 const map=texture((g,n)=>{
 g.fillStyle=base;g.fillRect(0,0,n,n)
 for(let i=0;i<n;i+=128){
 g.fillStyle=band
 g.fillRect(i,0,24,n);g.fillRect(0,i,n,24)
 g.fillStyle=stitch
 for(let k of [3,20,33,119]){
 g.fillRect(i+k,0,2,n);g.fillRect(0,i+k,n,2)
 }
 }
 for(let y=0;y<n;y+=4)for(let x=0;x<n;x+=4){
 g.fillStyle=(x+y)%8?'#fff5db35':'#2b102633'
 g.fillRect(x,y,3,2+rand()*2)
 }
 for(let i=0;i<n;i+=8){
 g.fillStyle='#ffefd89a'
 g.fillRect(i,6,6,2);g.fillRect(i,n-7,6,2)
 }
 })
 const mat=new T.MeshStandardMaterial({map,roughness:1,bumpMap:low?null:map,bumpScale:.0018,side:T.DoubleSide})
 fabrics.push(map)
 return mat
 }
 const linen=fabric('#997683','#43284246','#ffc59945')
 const quilts=[fabric('#9c4040','#4424436b','#ffc38490'),fabric('#386170','#1b2c4566','#ffe5b568'),fabric('#c59259','#793a3f77','#ffe7b575')]
 function sheet(mat,n,m,point){
 const positions=[],uv=[],faces=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
 const [x,y,z,u,v]=point(i/n,j/m)
 positions.push(x,y,z);uv.push(u,v)
 if(i&&j){
 const d=j*(n+1)+i,a=d-n-2
 faces.push(a,a+1,d,a,d,d-1)
 }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(faces);geo.computeVertexNormals()
 return mesh(geo,mat)
 }
 // Each panel shares its exact boundary vertices with its neighbours.
 // Wings use the same height and UV functions as the central span.
 const steps=low?3:5
 function roof(x0,x1,z0,z1){
 const n=(x1-x0)*steps,m=(z1-z0)*steps
 sheet(linen,n,m,(u,v)=>{
 const x=x0+(x1-x0)*u,z=z0+(z1-z0)*v
 const fold=.105*cos(4*x+.8*sin(1.9*z))+.048*cos(8*x+z)
 const sag=abs(x)<8?3.05+1.02*(x/8)**2:4.07+.17*sin((abs(x)-8)*PI/15)
 const y=sag+fold+.23*cos(z*1.11)+.09*sin(2*z+.43*x)
 return [x,y,z,x*.41,z*.41]
 })
 }
 // Split along whole-metre lines, never at the pit or a string of lights.
 for(const [a,b] of [[-62,-40],[-40,-23],[-23,2]])roof(-8,8,a,b)
 roof(-23,-8,-23,-2);roof(8,23,-62,-40)
 // A single continuous throw runs up a stack, sags across the gap,
 // and falls down the opposite side. Arc-length UVs preserve the weave.
 function drape(x,z,across,span,length,height,index){
 const mat=quilts[index%3],drop=Math.min(height-.24,1.56)
 const n=low?40:72,m=low?24:48
 const path=[]
 let dist=0
 for(let i=0;i<=n;i++){
 const t=(i/n-.5)*2,s=Math.sign(t),a=abs(t)
 let w,y
 if(a<.6){
 w=span*t/.6;y=height+.43*(t/.6)**2
 }else{
 const f=(a-.6)/.4
 w=s*(span+.24*sin(f*PI/2));y=height+.43-drop*(1-cos(f*PI/2))
 }
 if(i)dist+=Math.hypot(w-path[i-1].w,y-path[i-1].y)
 path.push({w,y,dist})
 }
 sheet(mat,n,m,(u,v)=>{
 const {w,y,dist}=path[Math.round(u*n)]
 const b=(v-.5)*length,r=sin(7*b+1.7*u)+.43*sin(14*b+u*5)
 const side=w+.049*r*(2*u-1),along=b+.047*sin(w*5)
 const h=y+.061*r+.046*sin(4*w+b)+.08*cos(2*PI*v)
 return [x+(across?along:side),h,z+(across?side:along),dist/1.65,v*2]
 })
 }
 return {drape,dispose(){for(const map of fabrics)map.dispose()}}
}
