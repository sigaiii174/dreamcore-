import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {Reflector} from 'three/examples/jsm/objects/Reflector.js'
import {cloudMap} from './meadow.js'
const {sin,cos,abs,round,PI}=Math,V=T.Vector3
export const destination=-384
const altitude=(i,j)=>12+j*1.3+4*sin(i*1.71+j*.93)
function line(i,j,h,u){
 const a=sin(PI*u)**2,b=a*((i+j+h)%2?1:-1)*(h?6:5),d=16+32*u
 const y=altitude(i,j)+(altitude(i+h,j+1-h)-altitude(i,j))*u*u*(3-2*u)+.85*a
 return new V(i*64+(h?d:b),y,-j*64-(h?b:d))
}
// The same curve drives the bridge deck and foot placement.
export function cityFloor(x,z){
 const i=round(x/64),j=round(-z/64)
 if(abs(i)>3||j<0||j>6)return null
 const a=x-i*64,b=-z-j*64
 if(a*a+b*b<16.75**2)return altitude(i,j)
 const h=+(abs(a)>abs(b)),k=i-(h&&a<0?1:0),l=j-(!h&&b<0?1:0)
 if(k< -3||l<0||k+h>3||l+1-h>6)return null
 const u=((h?x-k*64:-z-l*64)-16)/32
 if(u<0||u>1)return null
 const p=line(k,l,h,u)
 return abs(h?p.z-z:p.x-x)<2.44?p.y:null
}
function crystal(time,kind=0){
 return new T.ShaderMaterial({transparent:true,depthWrite:false,side:kind===1?T.FrontSide:T.DoubleSide,
 uniforms:{time,noise:{value:cloudMap()},kind:{value:kind}},
 vertexShader:`
 varying vec3 P,N;varying vec2 st;
 void main(){
 vec4 p=vec4(position,1.);vec3 n=normal;
 #ifdef USE_INSTANCING
 p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
 #endif
 P=(modelMatrix*p).xyz;N=normalize(mat3(modelMatrix)*n);st=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,fragmentShader:`
 uniform float time,kind;uniform sampler2D noise;
 varying vec3 P,N;varying vec2 st;
 void main(){
 vec3 n=normalize(N),v=normalize(cameraPosition-P);
 vec3 r=reflect(-v,n);
 float edge=pow(1.-abs(dot(v,n)),2.);
 float gleam=pow(max(0.,dot(r,normalize(vec3(-.55,.52,-1.)))),150.);
 float stripe=pow(max(0.,sin(19.*r.x+7.*r.z)),24.);
 vec3 sky=mix(vec3(.02,.37,.45),vec3(.2,.72,1.),smoothstep(-.4,.15,r.y));
 float cloud=texture2D(noise,r.xz*.65+time*.002).r;
 sky+=smoothstep(.47,.78,cloud)*.56;
 vec3 c=sky+stripe*.18+gleam*3.+edge*.87;
 float a=.34+edge*.65+gleam;
 if(kind==1.){
 c+=.25*cos(12.*n.y+edge*6.+vec3(.1,2.,4.));
 c+=2.*pow(max(0.,dot(n,normalize(vec3(-.42,.61,.68)))),64.);
 a=.16+edge*.83+.42*smoothstep(.88,1.4,c.r);
 }
 if(kind==2.){
 float rain=texture2D(noise,vec2(st.x*14.,st.y*.55+time*.47)).r;
 float foam=1.-smoothstep(.0,.11,st.y);
 c=vec3(.13,.74,.87)+pow(rain,3.)*2.+foam;
 a=.23+.61*rain+foam;
 }
 float fog=smoothstep(42.,285.,distance(P,cameraPosition));
 gl_FragColor=vec4(mix(c,vec3(.67,.89,1.),fog),clamp(a,0.,1.)*(1.-fog*.7));
 #include <colorspace_fragment>
 }`})
}
function ocean(scene,time,ultra){
 const plane=new T.PlaneGeometry(2000,2000)
 const sea=ultra?new Reflector(plane,{textureWidth:768,textureHeight:480,multisample:0}):new T.Mesh(plane,new T.ShaderMaterial({
 vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'void main(){gl_FragColor=vec4(0.);\n#include <colorspace_fragment>\n}'}))
 const m=sea.material
 m.uniforms.clock=time;m.uniforms.clouds={value:cloudMap()}
 m.vertexShader='varying vec3 waterPoint;\n'+m.vertexShader.replace(/void main\(\s*\)\s*\{/,s=>s+'waterPoint=(modelMatrix*vec4(position,1.)).xyz;')
 m.fragmentShader='varying vec3 waterPoint;uniform float clock;uniform sampler2D clouds;\n'+m.fragmentShader.replace(/void main\(\s*\)\s*\{[\s\S]*?#include <colorspace_fragment>/,`void main(){
 vec3 ray=normalize(waterPoint-cameraPosition);
 vec2 p=waterPoint.xz;
 float wave=texture2D(clouds,p*vec2(.032,.16)+clock*.018).r;
 float ripple=texture2D(clouds,p*.044-vec2(clock*.013,.0)).r;
 float crest=wave*.64+ripple*.36;
 vec3 c=mix(vec3(.015,.39,.61),vec3(.15,.83,.88),ripple);
 #ifdef MIRRORED
 c=mix(c,texture2DProj(tDiffuse,vUv+vec4(vec2(wave-.5,ripple-.5)*.043*vUv.w,0.,0.)).rgb,.57);
 #endif
 c+=vec3(.27,.34,.39)*smoothstep(.48,.79,crest);
 c+=vec3(1.)*pow(max(0.,dot(reflect(ray,vec3(0.,1.,0.)),normalize(vec3(-.52,.31,-1.)))),16.)*smoothstep(.45,.7,wave);
 c=mix(c,vec3(.65,.87,1.),smoothstep(80.,390.,distance(waterPoint,cameraPosition)));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>`)
 if(ultra)m.defines.MIRRORED=1
 sea.rotation.x=-PI/2;sea.position.z=-192;scene.add(sea)
 return sea
}
export function aqualis({scene,mesh,texture,mode,tone}){
 const low=!mode,time={value:0},glass=crystal(time),falls=crystal(time,2)
 const water=ocean(scene,time,mode===2)
 let seed=127
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const lawn=texture((g,n)=>{
 g.fillStyle='#82c531';g.fillRect(0,0,n,n)
 for(let i=0;i<27000;i++){
 g.fillStyle=['#539620','#caed50','#487e1f','#aadd35'][i%4]
 g.fillRect(random()*n,random()*n,1+random()*3,2+random()*9)
 }
 })
 const solid=color=>new T.MeshStandardMaterial({color,roughness:.36})
 const turf=solid(0xe5ffbb);turf.map=lawn;turf.roughness=1
 const white=solid(0xe7ffff),blue=solid(0x128cab),silver=solid(0xb9efff),bark=solid(0x664a32)
 const jade=solid(0x46c9bd),amber=new T.MeshBasicMaterial({color:0xffae26})
 const groups=new Map(),obj=new T.Object3D(),leaf=solid(0xffffff)
 const circle=new T.CylinderGeometry(1,1,1,low?24:44)
 const sphere=new T.SphereGeometry(1,low?12:22,low?8:14)
 // Two crossing sprays of leaves share a single cutout texture.
 let leafSeed=582
 const rand=()=>((leafSeed=Math.imul(1664525,leafSeed)+1013904223>>>0)/4294967296)
 const canopy=texture((g,n)=>{
 for(let j=0;j<620;j++){
 let a=rand()*2*PI,r=Math.sqrt(rand())*.44
 const l=(.024+.047*rand())*n
 g.fillStyle=['#88a678','#b3d084','#e8f69a','#fbffcc'][j%4]
 g.beginPath();g.ellipse((.5+r*cos(a))*n,(.5+r*sin(a))*n,l,.46*l,a+rand(),0,2*PI);g.fill()
 }
 },256)
 leaf.map=canopy;leaf.alphaTest=.42;leaf.side=T.DoubleSide;leaf.roughness=1
 const crown=mergeGeometries([new T.PlaneGeometry(2.6,2.4).rotateX(-.42),new T.PlaneGeometry(2.6,2.4).rotateX(.63).rotateY(PI/2)])
 const shade=texture((g,n)=>{
 const ramp=g.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2)
 ramp.addColorStop(0,'#132f44bd');ramp.addColorStop(.64,'#052b4566');ramp.addColorStop(1,'#052b4500')
 g.fillStyle=ramp;g.fillRect(0,0,n,n)
 },64)
 const shadow=new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:shade})
 const shadowPlane=new T.PlaneGeometry(2,2).rotateX(-PI/2)

 const trunk=new T.CylinderGeometry(.56,1,1,6)
 const hoop=new T.TorusGeometry(1,.018,5,low?24:44).rotateX(PI/2)
 const bell=new T.CylinderGeometry(1,.26,1,low?24:40)
 
 const curtain=new T.CylinderGeometry(1,1,1,24,1,true,PI*.09,PI*.41)
 function add(g,m,x,y,z,w,h,d,angle=0,color=null,tilt=0){
 const key=g.id+'-'+m.id
 if(!groups.has(key))groups.set(key,{g,m,entries:[]})
 obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.set(0,angle,tilt,'YXZ');obj.updateMatrix()
 groups.get(key).entries.push([obj.matrix.clone(),color])
 }
 function disc(m,x,y,z,r,h){add(circle,m,x,y,z,r,h,r)}
 function ring(m,x,y,z,r){add(hoop,m,x,y,z,r,r,r)}
 function shrub(x,y,z,s){
 for(let k=0;k<6;k++){
 const a=k*2.4
 add(crown,leaf,x+s*.54*sin(a),y+s*(.17+.28*random()),z+s*.54*cos(a),s*.63,s*.53,s*.69,a,[0x57ab27,0x93d51d,0xc0e945,0x358e3e][k%4])
 }
 }
 function tree(x,y,z,s){
 add(trunk,bark,x,y+1.86*s,z,.17*s,3.8*s,.17*s)
 for(let k=0;k<6;k++){
 const a=k*2.4,r=s*(1.12+random()*.54),h=y+s*(3.25+k*.35)
 add(trunk,bark,x+.5*r*cos(a),h-.82*s,z-.5*r*sin(a),s*.077,s*2.25,s*.077,a,null,-.82)
 for(let b=0;b<(low?3:7);b++){
 const q=b*2.4,w=(.81+random()*.78)*s
 add(crown,leaf,x+r*cos(a)+.98*s*cos(q),h+s*.36*random(),z-r*sin(a)+s*sin(q),w,w*.43,w*.85,q,[0x328639,0x60b52f,0x9acf2d,0x99db3d,0x4ca42d,0xb6df49][k])
 }
 }
 }
 // One local grass mesh is reused on the nearest promenades.
 const verts=[],colors=[]
 for(let i=0;i<(low?6500:24000);i++){
 const x=(rand()-.5)*34,z=(rand()-.5)*34
 if(Math.abs(x)<2.39||Math.abs(z)<2.39||x*x+z*z>16.98**2||x*x+z*z<4.2**2)continue
 const a=rand()*6.28,h=.1+.24*rand(),dx=.031*cos(a),dz=.031*sin(a)
 verts.push(x-dx,0,z-dz,x+dx,0,z+dz,x+.09,h,z+.04)
 const c=.4+.53*rand()
 colors.push(.052,.185,.011,.078,.22,.018,c*.65,c,.048)
 }
 const blades=new T.BufferGeometry()
 blades.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 blades.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const grass=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true}),gardens=[]
 const strips=[[],[],[]]
 function bridge(i,j,h){
 const points=Array.from({length:25},(_,k)=>line(i,j,h,k/24))
 function ribbon(w1,w2,bottom,top,type){
 const pos=[],idx=[]
 for(const [k,p] of points.entries()){
 for(const [w,v] of [[w1,bottom],[w2,top]])pos.push(p.x+(h?0:w),p.y+v,p.z-(h?w:0))
 if(k){let a=k*2;idx.push(a-2,a-1,a,a,a-1,a+1)}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();strips[type].push(g)
 }
 ribbon(-2.87,2.87,-.025,-.025,0)
 for(const s of [-1,1]){
 ribbon(s*2.8,s*2.8,-.25,1.13,1)
 ribbon(s*2.61,s*2.84,.01,.01,2)
 const path=points.map(p=>new V(p.x+(h?0:s*2.8),p.y+1.13,p.z-(h?s*2.8:0)))
 strips[2].push(new T.TubeGeometry(new T.CatmullRomCurve3(path),24,.068,5,false).deleteAttribute('uv'))
 }
 }
 const half=new T.SphereGeometry(1,24,10,0,2*PI,0,PI/2)
 const pathTile=new T.BoxGeometry()
 const obstacles=[],lifts=[]
 function skyway(x,y,z,side,endY){
 const curve=new T.CatmullRomCurve3([new V(x,y,z),new V(x+side*15,y+4,z+6),new V(x+side*33,y+7,z-5),new V(x+side*50,y+5,z+2),new V(x+side*64,endY,z)])
 const tube=new T.TubeGeometry(curve,48,1.56,14,false)
 strips[1].push(tube.deleteAttribute('uv'))
 for(let dy of [-1.4,1.4]){
 const rail=curve.clone()
 for(const v of rail.points)v.y+=dy
 strips[2].push(new T.TubeGeometry(rail,48,.09,6,false).deleteAttribute('uv'))
 }
 }
 for(let i=-3;i<=3;i++)for(let j=0;j<=6;j++){
 const x=i*64,z=-j*64,y=altitude(i,j)
 if(i<3)bridge(i,j,1)
 if(j<6)bridge(i,j,0)
 disc(blue,x,y/2-2,z,3,y)
 add(bell,glass,x,y-3.1,z,16.9,5.6,16.9)
 disc(white,x,y-.41,z,17,.57)
 disc(turf,x,y-.09,z,17,.18)
 const lawnPatch=mesh(blades,grass)
 lawnPatch.position.set(x,y,z);gardens.push(lawnPatch)
 ring(silver,x,y-.26,z,17)
 ring(blue,x,y-.88,z,16.25)
 for(let k=0;k<2;k++){
 add(pathTile,silver,x,y+.012+k*.012,z,k?33.8:4.7,.022,k?4.7:33.8)
 }
 disc(white,x,y+.033,z,4.2,.047)
 ring(jade,x,y+.062,z,3.96)
 if(i===0&&j<6)for(let k=0;k<4;k++)disc(amber,x,y+.046,z-5.8-k*3.1,.18,.036)
 const side=(i+j)%2?-1:1,tx=x+side*8,tz=z-8
 const floors=i===0&&j===0?4:2+Math.floor(random()**1.32*7)
 const high=y+floors*6.6
 const lift={x:tx,z:tz,y:high+.27,base:y,side,r:0}
 lifts.push(lift)
 disc(white,tx,y+.075,tz+5.55,1.25,.13)
 ring(amber,tx,y+.17,tz+5.55,1.19)
 add(shadowPlane,shadow,tx+1.4,y+.064,tz+1.3,9,1,9)
 if((j%3===0)&&i<3&&i%2===0)skyway(tx,y+11,tz,1-side*.25,altitude(i+1,j)+11)

 obstacles.push([tx,tz,4.45])
 disc(blue,tx,(y+high)/2,tz,2.45,high-y)
 disc(glass,tx,(y+high)/2,tz,4.15,high-y)
 for(let k=0;k<10;k++){
 const a=k*PI*.2
 disc(silver,tx+4.1*sin(a),(y+high)/2,tz+4.1*cos(a),.069,high-y)
 }
 for(let k=1;k<=floors;k++){
 const r=k===floors?10.3:6.9+random()*3.6,h=y+6.6*k
 disc(glass,tx,h-.6,tz,r,1.37)
 disc(blue,tx,h-1.11,tz,r*.98,.28)
 ring(white,tx,h-1.34,tz,r)
 ring(silver,tx,h+.52,tz,r)
 disc(turf,tx,h+.11,tz,r-.51,.29)
 if(k===1||k===floors){
 if(k===floors){
 lift.r=r
 ring(amber,tx,h+.32,tz+5.55,1.15)
 }
 tree(tx+side*6.6,h+.2,tz,1.05)
 for(let n=0;n<9;n++)shrub(tx+(r-1.5)*sin(n*.7),h+.22,tz+(r-1.5)*cos(n*.7),.85)
 }
 if(k===1)add(curtain,falls,tx,h-3.2,tz,r,6.6,r,side>0?-.3:-1.6)
 }
 add(half,glass,tx,high+.3,tz,4.5,4.25,4.5)
 ring(white,tx,high+.58,tz,4.55)
 for(let k of [-1,1]){
 const ax=x-side*9,az=z+k*8
 add(shadowPlane,shadow,ax+1,y+.06,az+1,5,1,5)
 tree(ax,y,az,1.48);obstacles.push([ax,az,.6])
 for(let l=0;l<11;l++)shrub(ax+2.7*sin(l*2.4),y,az+2.2*cos(l*2.4),.65+random()*.61)
 }
 add(curtain,falls,x,y*.5,z,16.98,y,16.98,PI*.5)
 if(j===6&&!i){
 const gate=new T.TorusGeometry(3,.23,12,56)
 add(gate,amber,x,y+2,z,1,1,1)
 add(gate,white,x,y+2,z-.38,1.08,1.08,1.08)
 }
 }
 // The outer harbour continues into the haze.
 for(let k=0;k<105;k++){
 const a=k*2.4,d=260+random()*120,x=d*sin(a),z=d*cos(a)-192,r=5+random()*9,h=15+random()**2*105
 disc(blue,x,h/2,z,r*.8,h)
 disc(glass,x,h/2,z,r,h)
 for(let j=0;j<h;j+=9)disc(silver,x,j,z,r+.3,.56)
 add(half,glass,x,h,z,r,r*.79,r)
 }
 const deck=solid(0x7ed6d9);
 deck.roughness=.12
 deck.onBeforeCompile=shader=>{
 shader.uniforms.ripple={value:cloudMap()}
 shader.vertexShader='varying vec3 loc;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nloc=position;')
 shader.fragmentShader='uniform sampler2D ripple;varying vec3 loc;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float s=texture2D(ripple,loc.xz*.095).r;
 diffuseColor.rgb*=.55+.58*s;
 diffuseColor.rgb+=.18*pow(1.-abs(s-.55),40.);`)
 }
 deck.side=white.side=T.DoubleSide
 for(const [j,g] of strips.entries()){
 mesh(mergeGeometries(g),[deck,glass,white][j])
 for(const part of g)part.dispose()
 }
 const color=new T.Color()
 for(const {g,m,entries} of groups.values()){
 const buckets=new Map()
 for(const entry of entries){
 const e=entry[0].elements
 const key=m===leaf||g===trunk?Math.floor(e[12]/112)+':'+Math.floor(e[14]/112):0
 if(!buckets.has(key))buckets.set(key,[])
 buckets.get(key).push(entry)
 }
 for(const entries of buckets.values()){
 const batch=new T.InstancedMesh(g,m,entries.length)
 entries.forEach(([matrix,c],k)=>{batch.setMatrixAt(k,matrix);if(c!==null)batch.setColorAt(k,color.set(c))})
 scene.add(batch)
 }
 }
 const bubbles=new T.InstancedMesh(sphere,crystal(time,1),low?28:73)
 bubbles.frustumCulled=false;scene.add(bubbles)
 const seeds=Array.from({length:bubbles.count},()=>[random()*88,random()*25,random()*88,.25+random()**2*1.35])
 seeds[0]=[37.1,2.3,25,.86];seeds[1]=[47.1,6.4,19,.89]
 seeds[2]=[45.9,4.7,30,.43];seeds[3]=[37.5,8,17,1.08]
 let rooftop=null,ride=null
 function liftTo(target){
 ride={age:0,target,station:target||rooftop}
 tone(target?275:660,1.15,.095,target?660:275)
 }
 return {
 get roof(){return lifts.indexOf(rooftop)},
 restore(id){rooftop=lifts[id]||null},
 get fade(){return ride?Math.sin(PI*ride.age/1.26)**2:0},
 get moving(){return !!ride},
 height(x,z){return rooftop?rooftop.y:cityFloor(x,z)},
 near(p){
 if(ride)return null
 if(rooftop)return {label:'Return to promenade',fn:()=>liftTo(null)}
 const l=lifts.find(l=>Math.hypot(p.x-l.x,p.z-l.z-5.55)<2.05)
 if(l)return {label:'Lift to sky garden',fn:()=>liftTo(l)}
 },
 blocked(x,z){
 if(rooftop){
 const a=x-rooftop.x,b=z-rooftop.z,d=a*a+b*b
 return d<4.64**2||d>(rooftop.r-.87)**2||(a-rooftop.side*6.6)**2+b*b<.4
 }
 if(cityFloor(x,z)===null)return true
 return obstacles.some(([a,b,r])=>(x-a)**2+(z-b)**2<r*r)
 },update(p,t,dt){
 if(ride){
 const before=ride.age
 ride.age+=dt
 if(before<.63&&ride.age>=.63){
 rooftop=ride.target
 const l=ride.station
 p.set(l.x,(rooftop?l.y:l.base)+1.65,l.z+5.55)
 }
 if(ride.age>=1.26)ride=null
 }
 time.value=t
 for(const patch of gardens)patch.visible=patch.position.distanceToSquared(p)<(low?37:68)**2
 for(const [n,[x,y,z,r]] of seeds.entries()){
 obj.position.set(x-44+88*round((p.x-x+44)/88)+sin(t*.3+n),12+y+sin(t*.48+n)*.85,z-44+88*round((p.z-z+44)/88))
 obj.rotation.set(0,0,0)
 const scale=Math.min(1,Math.max(0,(obj.position.distanceTo(p)-r-1.6)/2))
 obj.scale.setScalar(Math.max(.0001,r*scale));obj.updateMatrix();bubbles.setMatrixAt(n,obj.matrix)
 }
 bubbles.instanceMatrix.needsUpdate=true
 },dispose(){water.dispose?.();lawn.dispose();canopy.dispose();shade.dispose()}}
}
