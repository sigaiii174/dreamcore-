import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {furnished} from './loft.js'
export function bed({scene,box,wood,paper,h,inside,refresh}){
 furnished(scene,h,inside,refresh)
 box(1.48,h+.33,12.12,.8,.66,.72,0x775044,true,wood)
 if(!inside)return
 box(0,3.32,12,8,.12,5,0xa9a5ae)
 box(3.83,1.64,12,.1,3.4,5,0x776a79)
 box(0,1.64,13.63,8,3.4,.1,0x796568)
 const pack=new T.Group();scene.add(pack);pack.position.set(1.4,.69,11.98);pack.rotation.y=.27
 const backing=new T.Mesh(new RoundedBoxGeometry(.45,.033,.25,2,.014),new T.MeshStandardMaterial({color:0x93afac}))
 pack.add(backing)
 for(let i=0;i<8;i++){
 let pill=new T.Mesh(new T.CylinderGeometry(.04,.04,.031,16),new T.MeshStandardMaterial({color:0xfffbea}))
 pill.position.set(i%4*.103-.155,.022,(i<4?1:-1)*.056);pack.add(pill)
 }
 return pack
}
