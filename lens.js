import {camcorder} from './camcorder.js'
import * as T from 'three'
export function lens(renderer,cam){
 const target=new T.WebGLRenderTarget(1,1,{depthBuffer:true}),quad=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const size=new T.Vector2(),sun=new T.Vector3(),world=new T.Vector3(),ray=new T.Raycaster()
 const previous=new T.WebGLRenderTarget(1,1)
 let since=-10,tint=new T.Color()
 const osd=camcorder()
 const u={stamp:{value:osd.map},outgoing:{value:previous.texture},progress:{value:1},tint:{value:tint},frame:{value:target.texture},clock:{value:0},vhs:{value:0},wet:{value:0},dive:{value:0},glare:{value:0},sun:{value:new T.Vector2()},ratio:{value:1},fade:{value:0},res:{value:size}}
 quad.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
 uniform sampler2D stamp,frame,outgoing;
 uniform float progress;
 uniform vec3 tint;
 uniform float clock,vhs,wet,dive,glare,ratio,fade;
 uniform vec2 sun,res;
 varying vec2 v;
 float hash(vec2 p){return fract(sin(dot(p,vec2(23.41,71.19)))*458.76);}
 void main(){
 vec2 uv=v,sc=vec2(ratio,1.),pix=floor(v*res*.6);
 float line=hash(vec2(floor(clock*17.),floor(v.y*136.)));
 float noise=hash(pix+floor(clock*28.))-.5;
 float tape=exp(-abs(v.y-fract(clock*.163))*94.);
 vec2 crt=(v-.5)*2.;
 float tracking=smoothstep(.949,.99,1.-v.y);
 if(vhs>.5){
 uv+=crt*dot(crt,crt)*.009;
 uv.x+=(line-.5)*(.0029+tracking*.062)+tape*.004;
 uv.y+=.00085*sin(clock*19.);
 }
 float glint=0.;
 if(dive>0.){
 uv+=vec2(sin(clock*2.+v.y*17.),cos(clock*1.6+v.x*19.))*.003;
 }else if(wet>0.){
 for(int i=0;i<2;i++){
 float scale=9.+float(i)*7.;
 vec2 grid=v*sc*scale;
 grid.y+=clock*(.37+float(i)*.24);
 vec2 id=floor(grid);
 float seed=hash(id);
 vec2 f=fract(grid)-.5+.45*vec2(hash(id+1.)-.5,hash(id+2.)-.5);
 f.y*=.79;
 float r=.06+seed*.13,dist=length(f);
 float blob=(1.-smoothstep(.76,1.,dist/r))*smoothstep(.76,.97,seed)*wet;
 uv-=f*blob*.22;
 glint+=blob*(.3*exp(-length(f-vec2(-.04,.063))*43.)-.012);
 }}
 vec3 c=texture2D(frame,uv).rgb;
 if(vhs>.5){
 vec2 bleed=vec2(.0028,0.);
 c=.5*c+.25*(texture2D(frame,uv+bleed).rgb+texture2D(frame,uv-bleed).rgb);
 c.r=mix(c.r,texture2D(frame,uv+bleed).r,.56);
 c.b=mix(c.b,texture2D(frame,uv-bleed).b,.61);
 float l=dot(c,vec3(.299,.587,.114));
 c=mix(c,vec3(l),.17)*.81+vec3(.022,.019,.035);
 }
 c+=glint;
 if(dive>0.){
 float sunbeam=pow(max(0.,sin(uv.x*38.+uv.y*8.+sin(uv.x*21.+clock))),5.);
 c=c*vec3(.32,.76,.85)+vec3(.004,.064,.08)*(uv.y+.23+sunbeam*.34);
 c*=1.-.78*dot(uv-.5,uv-.5);
 }
 if(glare>0.){
 vec2 d=(uv-sun)*sc;
 float r=length(d);
 float halo=.19*exp(-3.8*r)+.9*exp(-22.*r)+3.*exp(-170.*r);
 c*=1.-glare*.21;
 c+=glare*vec3(1.,.72,.38)*halo;
 for(int i=0;i<4;i++){
 vec2 p=(uv-.5+(.4*float(i)+.08)*(sun-.5))*sc;
 c+=vec3(.09,.17,.13)*glare*(1.-smoothstep(.0,.032+.02*float(i),length(p)));
 }}
 if(progress<1.){
 float a=smoothstep(0.,1.,progress);
 float iris=length((v-.5)*vec2(ratio,1.));
 float mixIn=smoothstep(.04,.76,a*1.38-.42*min(1.4,iris));
 vec2 old=.5+(v-.5)*(1.-.095*a);
 vec2 d=(v-.5)*.021*sin(a*3.14159);
 vec3 memory=(texture2D(outgoing,old).rgb*2.+texture2D(outgoing,old-d).rgb+texture2D(outgoing,old+d).rgb)*.25;
 c=mix(memory,c,mixIn)+tint*.21*sin(3.14159*mixIn);
 }
 if(vhs>.5){
 vec2 bleed=vec2(.0018,0.);
 vec3 ink=vec3(texture2D(stamp,uv+bleed).a,texture2D(stamp,uv).a,texture2D(stamp,uv-bleed).a);
 c*=1.-.56*texture2D(stamp,uv+vec2(-.002,.004)).a;
 c=mix(c,vec3(.94),ink*.85+ink.ggg*.15);
 c*=.93+.055*sin(uv.y*1660.)+.14*tape;
 c+=noise*(.028+.112*c)+.011*(line-.5);
 c+=vec3(.6*tracking*step(.69,line)*hash(pix+clock));
 vec2 q=abs(uv-.5)-vec2(.455,.433);
 float mask=1.-smoothstep(.043,.051,length(max(q,0.)));
 c*=mask*(1.-.13*dot(crt,crt));
 }
 gl_FragColor=vec4(max(c,vec3(0.))*(1.-fade),1.);
 #include <colorspace_fragment>
 }` })))
 let last=-1,occluded=false,lastStage=''
 function draw(scene,stage,t,mode,flashes,night,swim,fade,playing,vhs){
 u.progress.value=Math.min(1,(t-since)/1.14)
 if(u.progress.value>=1&&previous.width>1)previous.setSize(1,1)
 if(vhs)osd.update(t,cam.aspect)
 let water=swim?.under,wet=swim?.wet||0
 let g=0
 if(stage==='field'&&night<.95){
 cam.updateMatrixWorld()
 world.set(-.55,.52,-1).normalize()
 if(cam.getWorldDirection(sun).dot(world)>.58){
 sun.copy(world).multiplyScalar(900).add(cam.position).project(cam)
 u.sun.value.set(.5+.5*sun.x,.5+.5*sun.y)
 if(t-last>.12||lastStage!==stage){
 ray.set(cam.position,world);ray.far=170
 occluded=ray.intersectObjects(scene.children.filter(o=>o.isMesh&&o.material.isMeshStandardMaterial),false).length>0
 last=t
 }
 if(!occluded)g=Math.max(0,1-Math.hypot(sun.x,sun.y)*.86)*(1-night)
 }
 }
 u.glare.value+=(g-u.glare.value)*.22
 if(stage!=='field')u.glare.value=0
 if(u.progress.value===1&&!vhs&&!water&&!wet&&!fade&&u.glare.value<.003){renderer.render(scene,cam);return}
 renderer.getDrawingBufferSize(size)
 const fresh=lastStage!==stage||size.x!==target.width||size.y!==target.height
 target.setSize(size.x,size.y)
 u.ratio.value=cam.aspect;u.vhs.value=vhs?1:0;u.clock.value=t;u.wet.value=Math.min(1,wet*.48);u.dive.value=water?1:0;u.fade.value=fade
 if(fresh||!vhs||!playing||!flashes||t%18.73<18.62||water||fade){
 renderer.setRenderTarget(target);renderer.render(scene,cam);renderer.setRenderTarget(null)
 }
 lastStage=stage;renderer.render(quad,eye)
 }

 draw.depart=(scene,next,time)=>{
 renderer.getDrawingBufferSize(size)
 const scale=Math.min(1,960/size.x)
 previous.setSize(Math.max(1,Math.round(size.x*scale)),Math.max(1,Math.round(size.y*scale)))
 renderer.setRenderTarget(previous)
 renderer.render(scene,cam)
 renderer.setRenderTarget(null)
 since=time
 tint.set(({channel:0x508994,pools:0x82e0ec,giant:0xe4c592,house:0xba654d,play:0xf59a78})[next]||0xb6aacb)
 }
 return draw
}
