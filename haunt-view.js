import * as T from 'three'
export function picture(scene,texture,x,y,z,angle){
 const group=new T.Group();scene.add(group);group.position.set(x,y,z);group.rotation.y=angle
 let canvas=texture((g,n)=>{
 let bg=g.createRadialGradient(250,203,12,270,240,337)
 bg.addColorStop(0,'#95603e');bg.addColorStop(1,'#130d13')
 g.fillStyle=bg;g.fillRect(0,0,n,n)
 function oval(x,y,w,h,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill()}
 oval(256,498,202,155,'#171219');oval(256,340,58,58,'#aa8455')
 oval(256,209,127,162,'#231719');oval(256,226,98,125,'#ab754e')
 oval(256,300,35,5,'#401913');oval(254,253,13,22,'#774732')
 for(let i=0;i<2300;i++){g.fillStyle=i%2?'#ffffff0d':'#0002';g.fillRect(i*19%512,i*i%511,1,16)}
 })
 let o=new T.Mesh(new T.PlaneGeometry(1.34,1.61),new T.MeshStandardMaterial({map:canvas}))
 group.add(o)
 let eyes=[]
 for(let s of [-1,1]){
 let eye=new T.Mesh(new T.SphereGeometry(.052,14,10),new T.MeshBasicMaterial({color:0xffe6bc}))
 eye.position.set(s*.115,.141,.02);group.add(eye)
 let pupil=new T.Mesh(new T.SphereGeometry(.03,12,8),new T.MeshBasicMaterial({color:0x130c09}))
 pupil.position.z=.036;eye.add(pupil);eyes.push(eye)
 }
 return {canvas,follow:p=>{for(let eye of eyes)eye.lookAt(p)}}
}
