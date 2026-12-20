import * as T from 'three'
const V=T.Vector3
function glowMap(){
 const c=document.createElement('canvas');c.width=c.height=128
 const g=c.getContext('2d'),f=g.createRadialGradient(64,64,0,64,64,64)
 for(const [x,a] of [[0,1],[.12,.62],[.35,.22],[.72,.046],[1,0]])f.addColorStop(x,'rgba(255,255,255,'+a+')')
 g.fillStyle=f;g.fillRect(0,0,128,128)
 return new T.CanvasTexture(c)
}
const feather=glowMap()
export function atmosphere(scene,stage,rooms,cam,mode,height){
 if(stage==='fall')return ()=>{}
 const field=stage==='field',pool=stage==='pools',hall=stage==='house',large=stage==='giant'
 const warm=0xffbd78,cold=0x9feafa
 const glow=(parent,x,y,z,w,h,color,opacity)=>{
 let o=new T.Sprite(new T.SpriteMaterial({map:feather,depthWrite:false,blending:T.AdditiveBlending,color,opacity}))
 o.position.set(x,y,z);o.scale.set(w,h,1);parent.add(o);return o
 }
 const mist=[],lamps=[]
 function haze(parent,x,y,z,size,c){
 let o=glow(parent,x,y,z,size,size*.23,c,.145)
 mist.push({o,x})
 }
 function beam(parent,x,y,z,h,r,c){
 if(!mode)return
 const g=new T.CylinderGeometry(.3,r,h,18,1,true)
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.FrontSide,blending:T.AdditiveBlending,
 uniforms:{tint:{value:new T.Color(c)}},
 vertexShader:'varying vec2 v; varying vec3 eye,n; void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);eye=-p.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*p;}',
 fragmentShader:'varying vec2 v; varying vec3 eye,n; uniform vec3 tint; void main(){float rim=max(0.,dot(normalize(n),normalize(eye))); float f=smoothstep(0.,.85,v.y)*rim*rim*smoothstep(.35,2.,length(eye)); gl_FragColor=vec4(tint,.16*f);}'})
 let o=new T.Mesh(g,m);o.position.set(x,y-h*.5,z);parent.add(o)
 }
 if(field){
 for(let j=0;j<20;j++){
 let x=22*Math.sin(1.7*j)+j*1.6,z=8-j*5.7
 haze(scene,x,height(x,z)+.85,z,28,0xffe6c6)
 }

 }else if(pool){
 for(let [x,z] of [[-12,70],[-24,60],[-24,50],[24,20],[36,0],[-12,-40],[12,-60],[12,-80]]){
 glow(scene,x,10.36,z,7,5,cold,.55);beam(scene,x,10.4,z,10.3,3.8,cold)
 haze(scene,x,.45,z,22,cold)
 }
 }else if(hall){
 for(let z=-36;z<=36;z+=6){
 lamps.push(glow(scene,0,3.65,z,3.8,3.8,warm,.45))
 beam(scene,0,3.74,z,3.7,1.95,warm)
 haze(scene,0,.25,z,8,0xc79991)
 }
 }else if(stage==='play'){
 for(let x=-32;x<=32;x+=16)for(let z=-56;z<=8;z+=12)haze(scene,x,5,z,21,0xe3bcdf)
 }else rooms.forEach((g,i)=>{
 const balcony=[0,2,3].includes(i)
 for(let z of (large?(balcony?[-4,-16,-29]:[-18]):i===3?[-5,-16,-29]:[-8,-18,-28])){
 let x=large||i===3?0:-3,y=large?(balcony?4.18:9.6):i===3?11.65:7.78
 glow(g,x,y,z,large?4:6,3,warm,.35)
 beam(g,x,y,z,y,large?2.5:4,warm)
 haze(g,0,.48,z,16,large?0xb58a7d:0xb99084)
 }
 })
 const torch=new T.SpotLight(0xffe3ad,0,24,.51,.76,1.55)
 scene.add(torch,torch.target)
 const motes=new T.BufferGeometry(),pts=[]
 for(let i=0;i<[40,170,290][mode];i++)pts.push(0,0,0)
 let attr=new T.Float32BufferAttribute(pts,3);motes.setAttribute('position',attr)
 let dust=new T.Points(motes,new T.PointsMaterial({color:pool?cold:0xffdead,map:feather,size:.053,transparent:true,depthWrite:false,opacity:.63,blending:T.AdditiveBlending}))
 dust.frustumCulled=false;scene.add(dust)
 const dir=new V(),base=scene.fog.density
 return (t,night,on)=>{
 cam.getWorldDirection(dir)
 torch.position.copy(cam.position).addScaledVector(dir,.18)
 torch.target.position.copy(cam.position).addScaledVector(dir,8)
 torch.intensity=on?54:0
 scene.fog.density=base*(1.1+.085*Math.sin(t*.19)+(field?.7*night:0))
 for(let i=0;i<mist.length;i++){
 let {o,x}=mist[i];o.position.x=x+Math.sin(t*.17+i)*(field?3:.62)
 o.material.opacity=(field?.23:.14)*(.82+.18*Math.sin(t*.35+i))*(1-night*.78)
 }
 lamps.forEach((s,i)=>s.material.opacity=.4+.065*Math.sin(t*2+i))
 let p=cam.position
 for(let i=0;i<attr.count;i++){
 let a=i*13.725
 attr.setXYZ(i,p.x+((a+t*.052-p.x)%12+12)%12-6,p.y+((i*3.771+t*.097-p.y)%10+10)%10-5,p.z+((i*7.317+t*.04-p.z)%12+12)%12-6)
 }
 attr.needsUpdate=true
 }
}
