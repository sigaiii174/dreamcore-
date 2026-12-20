import * as T from 'three'
const {sin,cos,PI}=Math
function ease(x){
 x=Math.min(1,Math.max(0,x))
 return x*x*(3-2*x)
}

// Pivots are local to the last play bay, including when it is upside down.
export function teddy(scene,orb){
 const root=new T.Group(),head=new T.Group(),arm=new T.Group(),eyes=[]
 scene.add(root);root.position.z=-30
 root.add(head,arm);head.position.y=8.6;arm.position.set(3.84,5.75,0)
 const fur=0xcf8655,cream=0xffd5a2,coffee=0x291928
 const part=(parent,x,y,z,w,h,d,c=fur)=>orb(x,y,z,w,h,d,c,parent)
 part(root,0,4,0,4,4.7,3)
 part(root,0,3.8,1.55,3,3.36,1.68,cream)
 part(head,0,0,0,4.1,3.6,3.4)
 part(head,0,-.8,3,1.85,1.34,.9,cream)
 part(head,0,-.39,3.85,.56,.4,.32,coffee)
 for(const s of [-1,1]){
 part(head,s*3,2.4,0,1.5,1.5,1)
 part(head,s*3,2.4,.8,1,1,.4,0xee997f)
 eyes.push(part(head,s*1.55,.7,3,.37,.45,.32,coffee))
 eyes.push(part(head,s*1.5,.84,3.27,.09,.09,.09,0xffefd7))
 part(root,s*3,1.45,2,2,1.6,2.4)
 part(root,s*3,1.45,4.05,1.35,1,.47,cream)
 const smile=new T.QuadraticBezierCurve3(new T.Vector3(0,-.66,3.91),new T.Vector3(s*.32,-1.47,3.91),new T.Vector3(s*.83,-1.02,3.82))
 head.add(new T.Mesh(new T.TubeGeometry(smile,12,.052,6,false),new T.MeshStandardMaterial({color:coffee})))
 part(root,s*.77,5.38,3,1.03,.65,.36,0x9c253b).rotation.z=s*.24
 }
 part(root,0,5.38,3.34,.52,.49,.39,0x761f36)
 part(root,-4,4,0,1.5,2.6,1.6)
 part(arm,0,-1.48,0,1.43,2.64,1.51)
 part(arm,0,-3.18,.19,1.52,1.5,1.57)
 part(arm,0,-3.23,1.65,.85,.77,.21,cream)
 for(let i=-1;i<=1;i++)part(arm,i*.56,-4.04+Math.abs(i)*.19,1.43,.22,.24,.21,cream)
 head.rotation.set(.16,-.32,-.12)
 const key=new T.PointLight(0xffdaae,0,23,1.7)
 key.position.set(2,9,9);root.add(key)
 return (eye,t)=>{
 const look=ease(t/1.53),lift=ease((t-1.42)/2.12)
 const dx=eye.x,dz=eye.z+30
 head.rotation.set(.16*(1-look)+look*Math.atan2(8.6-eye.y,Math.hypot(dx,dz))+.035*sin(t*3)*lift,
 -.32*(1-look)+look*Math.atan2(dx,dz),-.12+.19*look,'YXZ')
 const blink=Math.exp(-((t-1.23)**2)*105)+Math.exp(-((t-4.18)**2)*98)
 for(const eye of eyes)eye.scale.y=(eye.scale.x>.1?.45:.09)*(1-.96*blink)
 arm.rotation.z=.13+2.35*lift+.23*ease((t-3.46)/.6)*sin((t-3.46)*4.55)
 arm.rotation.x=-.19*lift
 key.intensity=55*look
 }
}

export function celebration({scene,cam,star,bear,room,tone}){
 const start=cam.position.clone(),rotation=cam.quaternion.clone(),eye=new T.Vector3()
 const light=new T.PointLight(0xffb348,0,5)
 const group=new T.Group()
 const spark=new T.InstancedMesh(new T.OctahedronGeometry(.025),new T.MeshBasicMaterial({color:0xffedb5}),38)
 group.add(spark,light);scene.add(group)
 const matrix=new T.Matrix4(),base=star?.getWorldPosition(new T.Vector3())
 let elapsed=0,notes=0
 const melody=star?[523,659,784,1046]:[330,392,494,659,587,494,392,523]
 return {name:star?'starlight':'goodnight',fade:0,update(dt){
 const t=elapsed+=dt
 if(notes<melody.length&&t>=notes*(star?.28:.65))tone(melody[notes++],1.4,.088)
 if(star){
 const f=ease(t/.48),take=ease((t-1.18)/.68)
 group.position.copy(start);group.quaternion.copy(rotation)
 cam.fov=72-12*sin(PI*Math.min(1,t/1.96))**2;cam.updateProjectionMatrix()
 star.position.set(.13*sin(PI*f),-.18+f*.23-take*.35,-1.65+take*1.28)
 star.position.applyQuaternion(rotation).add(start).lerp(base,1-f)
 room.worldToLocal(star.position)
 star.quaternion.copy(room.quaternion).invert().multiply(rotation)
 star.rotateY(2*PI*ease(t/1.05)+take*PI)
 star.rotateZ(.09*sin(t*6))
 star.scale.setScalar((1-.68*f)*(1-take))
 light.position.set(0,0,-1.09);light.intensity=1.6*f*(1-take)
 star.material.emissiveIntensity=.9+sin(t*3)**2
 for(let i=0;i<spark.count;i++){
 const a=i*2.4+t,b=(t*.9+i*.347)%1,r=(.36+b*.59)*(1-.8*take)
 matrix.makeScale(.6,.95,.6).multiplyScalar(Math.sin(PI*b)*f*(1-take))
 matrix.elements[15]=1
 matrix.setPosition(r*cos(a),r*sin(a)-take*.33,-1.4-b*.35+take)
 spark.setMatrixAt(i,matrix)
 }
 spark.instanceMatrix.needsUpdate=true
 if(t<1.96)return false
 star.visible=false
 }else{
 const f=ease(t/1.85)
 const target=new T.Vector3(1.05,6.83,-30)
 eye.copy(start);room.worldToLocal(eye)
 eye.lerp(new T.Vector3(-1.68+.46*sin(t*.71),4.45,-16.9-t*.32),f)
 cam.position.copy(eye).applyQuaternion(room.quaternion).add(room.position)
 const aim=new T.Quaternion().setFromRotationMatrix(matrix.lookAt(eye,target,new T.Vector3(0,1,0)))
 cam.quaternion.copy(rotation).slerp(aim.premultiply(room.quaternion),f)
 bear(eye,t);group.visible=false
 this.fade=ease((t-5.3)/1.1)
 if(t<6.4)return false
 }
 group.removeFromParent();spark.geometry.dispose();spark.material.dispose();spark.dispose()
 cam.fov=72;cam.updateProjectionMatrix()
 return true
 }}
}
