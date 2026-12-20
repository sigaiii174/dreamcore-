import * as T from 'three'
import {models,textures} from './loft-assets.js'
const cache={},loader=new T.TextureLoader()
const unpack=(s,A)=>new A(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer)
function object([name,id,p,uv,idx],refresh){
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(Float32Array.from(unpack(p,Int16Array),v=>v/5000),3))
 geo.setAttribute('uv',new T.BufferAttribute(unpack(uv,Float32Array),2))
 geo.setIndex(new T.BufferAttribute(unpack(idx,Uint16Array),1))
 geo.computeVertexNormals()
 let map=null
 if(textures[id]){
 map=cache[id]??=loader.load(textures[id],refresh)
 map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping
 }
 const mat=new T.MeshStandardMaterial({map,color:map?0xffffff:id==='Stars'?0xffd989:id==='material_0'?0x31553c:0x282031,side:T.DoubleSide,roughness:.78,emissive:id==='Stars'?0xff9644:0})
 const o=new T.Mesh(geo,mat);o.name=name;o.castShadow=o.receiveShadow=true
 return o
}
export function furnished(scene,h,inside,refresh){
 for(let model of models.slice(2)){
 if(!inside&&model[0]!=='Bed')continue
 let o=object(model,refresh)
 o.position.set(0,h,12)
 scene.add(o)
 }
}
export function gloves(scene,refresh){
 const root=new T.Group();scene.add(root)
 const arms=models.slice(0,2).map(m=>{
 let o=object(m,refresh);o.layers.set(1);root.add(o)
 o.frustumCulled=false
 o.material.emissiveMap=o.material.map;o.material.emissive.set(0x535353)
 return o
 })
 return (cam,t,d,show,reach,grab=0,raise=0)=>{
 root.visible=show;if(!show)return
 root.position.copy(cam.position);root.quaternion.copy(cam.quaternion)
 arms.forEach((g,i)=>{
 let s=i*2-1,k=i?grab:0
 g.position.set(s*Math.min(.255,.18*cam.aspect)-k*.145,-.232+.009*s*Math.sin(d*1.72)+.003*Math.sin(t*2)+reach*.04+k*.165,-.273-reach*.044-.095*k)
 g.rotation.set(.16+.04*Math.sin(d*1.72)+k*.08,s*(.42+.36*k),s*(.47+.4*k))
 if(raise){
 if(i){
 const a=Math.min(1,raise/.75),b=Math.max(0,(raise-.75)*4)
 g.position.lerp(new T.Vector3(.158,-.047,-.249),a)
 g.position.lerp(new T.Vector3(.126,-.14,.005),b)
 g.rotation.set(.16-.05*a,.42+.45*a,.47+.69*a)
 }else g.position.y-=raise*.21
 }
 })
 return arms[1]
 }
}
