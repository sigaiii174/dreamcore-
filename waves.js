import * as T from 'three'
// Moving finite difference grid. Rebase by whole cells to keep waves fixed in world space.
export function surface(material,mode,walls,boundary){
 const N=[64,112,192][mode],h=mode===2?.08333333:.125,size=N*N
 let a=new Float32Array(size),b=a.slice(),solid=new Uint8Array(size),pixels=new Uint8Array(size*4)
 const tex=new T.DataTexture(pixels,N,N)
 tex.magFilter=tex.minFilter=T.LinearFilter
 const origin=new T.Vector2(),prev=new T.Vector3()
 let ox=10000,oz=10000,time=0,active=0,lastX,lastZ,travel=0,foot=1
 function shift(u,v){
 let dx=u-ox,dz=v-oz
 if(!dx&&!dz)return
 for(let data of [a,b]){
 let jump=dz*N+dx
 if(Math.abs(dx)>=N||Math.abs(dz)>=N)data.fill(0)
 else{
 data.copyWithin(Math.max(-jump,0),Math.max(jump,0))
 if(jump)data.fill(0,jump>0?size-jump:0,jump>0?size:-jump)
 for(let j=0;j<N;j++)data.fill(0,j*N+(dx>0?N-dx:0),j*N+(dx>0?N:-dx))
 }
 }
 ox=u;oz=v;origin.set(u*h,v*h);solid.fill(0)
 if(boundary)for(let j=0;j<N;j++)for(let i=0;i<N;i++)solid[j*N+i]=+boundary((u+i)*h,(v+j)*h)
 for(let [x,z,w,d] of walls){
 let left=Math.max(0,Math.ceil((x-w+.31)/h)-u),right=Math.min(N,Math.ceil((x+w-.31)/h)-u)
 if(left>=right)continue
 for(let j=Math.max(0,Math.ceil((z-d+.31)/h)-v);j<Math.min(N,(z+d-.31)/h-v);j++)solid.fill(1,j*N+left,j*N+right)
 }
 }
 function update(p,dt,buoy,swimming=true){
 let dx=p.x-(lastX??p.x),dz=p.z-(lastZ??p.z),dist=Math.hypot(dx,dz)
 lastX=p.x;lastZ=p.z
 let u=Math.round(p.x/h)-N/2,v=Math.round(p.z/h)-N/2
 if(Math.abs(u-ox)>6||Math.abs(v-oz)>6)shift(u,v)
 if(buoy&&mode===2){
 let x=Math.round(buoy.x/h)-ox,z=Math.round(buoy.z/h)-oz
 if(buoy.distanceToSquared(prev)>.00001&&x>14&&z>14&&x<N-14&&z<N-14){
 for(let j=0;j<40;j++){let k=(z+Math.round(10*Math.cos(j*.157)))*N+x+Math.round(10*Math.sin(j*.157));if(!solid[k])a[k]-=.004}
 active=2.65
 }
 prev.copy(buoy)
 }
 if(swimming&&dist>.00001&&dist<1){
 travel+=dist
 const step=travel>.66
 if(step){travel=0;foot*=-1}
 active=2.65
 let x=Math.round((p.x+.46*dx/dist-.16*foot*dz/dist)/h)-ox
 let z=Math.round((p.z+.46*dz/dist+.16*foot*dx/dist)/h)-oz
 for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){
 let k=x+i+(z+j)*N
 if(!solid[k])a[k]-=(step?.145:dist*.34)*Math.exp(-.65*(i*i+j*j))
 }
 }
 if(!active)return 0
 active=Math.max(0,active-dt)
 time+=dt
 while(time>=1/(mode===2?135:90)){
 time-=1/(mode===2?135:90)
 for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){
 let k=j*N+i,c=a[k]
 if(solid[k]){b[k]=0;continue}
 let lap=(solid[k-1]?c:a[k-1])+(solid[k+1]?c:a[k+1])+(solid[k+N]?c:a[k+N])+(solid[k-N]?c:a[k-N])-4*c
 b[k]=(c+.975*(c-b[k])+.247*lap)*Math.min(1,Math.min(i,j,N-i-1,N-j-1)*.18)
 }
 let swap=a;a=b;b=swap
 }
 if(!active){a.fill(0);b.fill(0)}
 let gain=1040*Math.min(1,active*3)
 for(let k=N;k<size-N;k++){
 pixels[4*k]=Math.min(255,Math.max(1,128+gain*(a[k-1]-a[k+1])))
 pixels[4*k+1]=Math.min(255,Math.max(1,128+gain*(a[k-N]-a[k+N])))
 }
 tex.needsUpdate=true
 return active
 }
 tex.minFilter=tex.magFilter=T.LinearFilter;pixels.fill(128);tex.needsUpdate=true
 const patch=shader=>{
 shader.uniforms.waveField={value:tex};shader.uniforms.origin={value:origin}
 shader.vertexShader='varying vec2 surface;\n'+shader.vertexShader.replace('void main() {','void main() { surface=vec2(position.x,-position.y);')
 shader.fragmentShader='varying vec2 surface;uniform sampler2D waveField;uniform vec2 origin;\n'+shader.fragmentShader.replace('void main() {',`void main() {
 vec2 cell=(surface-origin+${h*.5})/${(N*h).toFixed(2)};
 vec2 slope=texture2D(waveField,clamp(cell,.02,.98)).rg-vec2(128./255.);
 slope*=1.-smoothstep(.38,.47,max(abs(cell.x-.5),abs(cell.y-.5)));
 float glint=pow(min(1.,length(slope)*2.6),2.);
 `).replace('texture2DProj( tDiffuse, vUv )','texture2DProj(tDiffuse,vUv+vec4(slope*.38*vUv.w,0.,0.))')
 .replace(/gl_FragColor = vec4\( blendOverlay.*;/,'gl_FragColor=vec4(mix(base.rgb,vec3(.005,.135,.119),.45)+glint*.29+dot(slope,vec2(.34,.46)),.84);')
 .replace('#include <opaque_fragment>','outgoingLight+=vec3(glint*.74+slope.x*.18);\n#include <opaque_fragment>')
 }
 if(mode!==2)material.onBeforeCompile=patch
 else patch(material)
 function sample(x,z){
 const i=Math.round(x/h)-ox,j=Math.round(z/h)-oz
 return active&&i>0&&i<N-1&&j>0&&j<N-1?a[i+j*N]:0
 }
 return {update,sample,dispose:()=>tex.dispose()}
}
