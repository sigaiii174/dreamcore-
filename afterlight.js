import * as T from 'three'
import {cloudMap} from './meadow.js'

export const doorZ=-34
export function rise(x,z){
 return .57*Math.sin(.056*x+.073*z)+.27*Math.sin(.136*x-.063*z)+.47*Math.cos(.083*z)
}

export function afterlight({scene,mesh,low,walls,action,tone,p}){
 const uniforms={time:{value:0},cloud:{value:cloudMap()}}
 const material=new T.ShaderMaterial({uniforms,side:T.BackSide,depthWrite:false,
 vertexShader:'varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`
 uniform float time;
 uniform sampler2D cloud;
 varying vec3 ray;
 float f(vec2 p){return texture2D(cloud,p).r;}
 float band(float p,float w){return exp(-abs(p)/w);}
 void main(){
 float u=time;
 float open=smoothstep(.35,5.6,u);
 // Project the original composition onto the sky, independent of the player's gaze.
 vec3 d=normalize(ray);
 float front=dot(d,vec3(0.,.436,-.900));
 vec2 p=vec2(d.x,d.y*.900+d.z*.436)/(1.453*max(front,.28))+vec2(0.,.5);
 p=(p-vec2(0.,.55))*(1.06-.011*min(u,6.))+vec2(0.,.55);
 vec2 q=p-vec2(.046,.652);
 float wind=u*.007;
 vec2 drift=vec2(wind,wind*.21);
 float clouds=f(q*.73+drift);
 float detail=f(q*2.7-drift);
 float haze=f(q*.24+vec2(.42,.1)+drift*.36);
 float edge=length(vec2(q.x-q.y*.19,q.y*.72))-.037-.148*open;
 edge+=(clouds-.52)*.218+(detail-.52)*.054+(haze-.45)*.15;
 float window=1.-smoothstep(-.009,.013,edge);
 float rim=.94*band(edge,.0065)+.28*band(edge,.041);
 vec3 navy=mix(vec3(.016,.052,.135),vec3(.113,.29,.51),clamp(clouds*.65+haze*.49,0.,1.));
 navy*=.60+.56*detail;
 navy+=vec3(.11,.18,.31)*band(edge,.078)*smoothstep(.41,.7,clouds);
 navy+=vec3(.24,.35,.42)*band(edge-.035,.013)*smoothstep(.42,.69,detail);
 vec3 c=mix(navy,vec3(.26,.55,.88)+vec3(.12,.12,.07)*haze,window);
 c+=vec3(.62,.77,.94)*rim*(.48+detail)*(.28+.72*open);
 c+=vec3(.095,.16,.23)*band(edge,.14)*(1.-.75*window);
 // Slanted shafts spread toward the grass. Small spectral offsets split the edges.
 float x=(p.x-(p.y-.58)*.28)/max(.55,1.3-p.y*.62);
 float rays=band(x-.084,.056)+.78*band(x+.098,.047)+.54*band(x-.185,.022);
 float beams=.37+.72*f(vec2(x*2.8+wind,.34+wind))+.33*f(vec2(x*13.-wind,.23));
 float air=1.-smoothstep(.38,.95,p.y);
 float sky=open*air*(.71*beams+.1)*(.9-.3*window);
 c+=vec3(.11,.29,.58)*open*air*band(x+.27,.064);
 c+=sky*(vec3(.24,.51,.89)*rays+vec3(.12,.28,.64)*band(x,.26));
 float prism=x-.148-.02*sin(u*.46);
 c+=sky*vec3(.8*band(prism-.018,.014),.61*band(prism,.012),.76*band(prism+.019,.021));
 c+=sky*vec3(.84,.46,.54)*band(x+.015,.017);
 c+=vec3(.72,.86,1.)*sky*band(x-.175,.005);
 c+=vec3(.32,.54,.88)*open*band(d.y,.061)*band(x,.35);
 vec3 dusk=vec3(.04,.104,.21)+vec3(.09,.16,.29)*f(d.xz+.4*d.y+drift);
 c=mix(dusk,c,smoothstep(.35,.76,front));
 c=min(c,vec3(.79))+.21*(1.-exp(-max(vec3(0.),c-.79)*4.76));
 gl_FragColor=vec4(pow(c,vec3(2.2)),1.);
 #include <colorspace_fragment>
 }`})
 const dome=mesh(new T.SphereGeometry(980,48,32),material)
 dome.renderOrder=5
 // The meadow and the blades use the same rolling height field and pools of sunlight.
 const light=`
 uniform float time;
 uniform sampler2D cloud;
 varying vec3 world;
 vec3 grassLight(vec3 w,float tip){
 vec2 p=w.xz;
 float dist=length(cameraPosition.xz-p);
 float fleck=texture2D(cloud,p*.048+vec2(time*.004,0.)).r;
 float lit=exp(-length((p-vec2(-1.,-37.))*vec2(.064,.19)))+
 .52*exp(-length((p-vec2(-18.,-50.))*vec2(.1,.2)));
 vec3 dark=vec3(.012,.065,.08)+vec3(.036,.115,.115)*(fleck+.33*tip);
 vec3 field=dark+vec3(1.35,1.06,.29)*lit*smoothstep(.4,4.7,time)*(.48+fleck+tip*.3);
 field+=vec3(.022,.095,.15)*tip;
 return mix(field,vec3(.078,.162,.277),smoothstep(42.,230.,dist));
 }`
 const ground=new T.PlaneGeometry(1340,1340,200,200).rotateX(-Math.PI/2)
 const pos=ground.attributes.position
 for(let i=0;i<pos.count;i++)pos.setY(i,rise(pos.getX(i),pos.getZ(i)))
 mesh(ground,new T.ShaderMaterial({uniforms,vertexShader:`
 varying vec3 world;
 void main(){world=position;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,
 fragmentShader:light+`
 void main(){gl_FragColor=vec4(pow(grassLight(world,0.),vec3(2.2)),1.);
 #include <colorspace_fragment>
 }`}))
 const blades=new T.InstancedBufferGeometry()
 blades.setAttribute('position',new T.Float32BufferAttribute([-.026,0,0,.026,0,0,.012,.34,0],3))
 const off=new Float32Array((low?13000:43000)*3)
 let seed=298
 for(let i=0;i<off.length;i++)off[i]=(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296
 blades.setAttribute('offset',new T.InstancedBufferAttribute(off,3))
 const grass=mesh(blades,new T.ShaderMaterial({uniforms,side:T.DoubleSide,vertexShader:`
 uniform float time;
 attribute vec3 offset;
 varying vec3 world;
 varying float tip;
 void main(){
 vec2 a=mod(offset.xy*39.-cameraPosition.xz+19.5,39.)-19.5;
 vec2 p=cameraPosition.xz+a;
 float x=p.x,z=p.y;
 float base=.57*sin(.056*x+.073*z)+.27*sin(.136*x-.063*z)+.47*cos(.083*z);
 tip=position.y*2.9;
 float h=position.y*(.55+offset.z)*(1.-smoothstep(13.,19.5,length(a)));
 float bend=h*(.44+.27*sin(.68*x+z+time*1.72));
 world=vec3(x+bend+position.x*cos(offset.z*21.),base+h-.042,z+position.x*sin(offset.z*21.));
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
 }`,fragmentShader:light+`
 varying float tip;
 void main(){gl_FragColor=vec4(pow(grassLight(world,tip),vec3(2.2)),1.);
 #include <colorspace_fragment>
 }`}))
 grass.frustumCulled=false

 const frame=new T.Group(),hinge=new T.Group()
 frame.position.set(0,rise(0,doorZ)-.08,doorZ)
 scene.add(frame);frame.add(hinge);hinge.position.x=-.91
 function board(parent,x,y,z,w,h,d,color,lit=false){
 const mat=lit?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,roughness:.72})
 const o=mesh(new T.BoxGeometry(w,h,d),mat,parent)
 o.position.set(x,y,z);return o
 }
 for(const s of [-1,1]){
 board(frame,s,1.65,0,.18,3.55,.29,0x443028)
 board(frame,s*.905,1.62,0,.037,3.26,.19,0xffefa4,true)
 }
 board(frame,0,3.38,0,2.31,.21,.38,0x442d28)
 board(frame,0,3.49,0,2.42,.07,.45,0xbb8651)
 board(hinge,.91,1.62,0,1.78,3.23,.135,0x954126)
 for(const s of [-1,1]){
 for(const x of [.49,1.33])for(const y of [.83,2.38]){
 board(hinge,x,y,s*.07,.71,1.31,.06,0x522727)
 board(hinge,x,y,s*.108,.61,1.2,.045,0xb05531)
 }
 const knob=mesh(new T.SphereGeometry(.103,16,10),new T.MeshStandardMaterial({color:0xffbc53,roughness:.27}),hinge)
 knob.position.set(1.62,1.49,s*.19)
 }
 const portal=board(frame,0,1.65,0,1.82,3.31,.01,0xfff9cd,true)
 portal.visible=false
 const lamp=new T.PointLight(0xffda8b,7,9)
 lamp.position.set(1.1,3,2.3);frame.add(lamp)
 walls.push([0,doorZ,1.4,.51])
 let age=0,opening=0
 const state={fade:0,get opening(){return opening},update(p,dt){
 const before=age;age+=dt;uniforms.time.value=age
 dome.position.copy(p)
 for(const [at,note] of [[1.8,392],[3,494],[4.4,587],[5.9,784],[8.2,988]])
 if(before<at&&age>=at)tone(note,4.8,.073)
 if(!opening)return false
 opening+=dt
 const f=Math.min(1,opening/1.7)
 hinge.rotation.y=(p.z>=doorZ?1:-1)*f*f*(3-2*f)*1.69
 lamp.intensity=7+45*f
 state.fade=Math.min(1,Math.max(0,opening-1.36))
 return opening>=2.36
 }}
 action(0,doorZ,'Open door · Complete the game',()=>{
 if(opening)return
 opening=.001;portal.visible=true;portal.position.z=p.z>=doorZ?-.12:.12
 tone(155,1.2,.13,60);tone(523,2.4,.12,784)
 },2.65)
 return state
}
