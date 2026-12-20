import * as T from 'three'

// Shared border samples keep the lighting and turf continuous across tiles.
export function meadow(scene,turf,height,low){
 const mat=new T.MeshStandardMaterial({map:turf,vertexColors:true,roughness:1})
 turf.repeat.set(340,340)
 const tiles=[],lod=low?20:40
 for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++){
 const geo=new T.PlaneGeometry(100,100,lod,lod).rotateX(-Math.PI/2)
 const v=geo.attributes.position,uv=geo.attributes.uv
 const colors=new Float32Array(v.count*3),normals=new Float32Array(colors.length)
 for(let k=0;k<v.count;k++){
 const x=v.getX(k)+100*i,z=v.getZ(k)+100*j
 v.setY(k,height(x,z));uv.setXY(k,x/1300+.5,.5-z/1300)
 const c=.87+.18*Math.sin(x*.24)*Math.cos(z*.16)+.085*Math.sin(x*34.7+z*28.1)
 colors.fill(c,k*3,k*3+3)
 const dx=height(x-1,z)-height(x+1,z),dz=height(x,z-1)-height(x,z+1),len=1/Math.sqrt(dx*dx+dz*dz+4)
 normals.set([dx*len,2*len,dz*len],k*3)
 }
 geo.setAttribute('color',new T.BufferAttribute(colors,3));geo.setAttribute('normal',new T.BufferAttribute(normals,3))
 geo.computeBoundingSphere()
 const o=new T.Mesh(geo,mat);o.position.set(i*100,0,j*100);o.receiveShadow=true
 tiles.push(o);scene.add(o)
 }
 return tiles
}

// One house template. Only houses inside the fog range enter the instance buffer.
export function village(scene,templates,sites,tiles,sun){
 const batches=templates.map(o=>{
 scene.remove(o)
 const m=new T.InstancedMesh(o.geometry,o.material,sites.length)
 m.castShadow=m.receiveShadow=true;m.frustumCulled=false;scene.add(m)
 return m
 })
 const origin=new T.Vector3(1e4,0,0),matrix=new T.Matrix4()
 sun.shadow.autoUpdate=false
 return p=>{
 if(origin.distanceToSquared(p)<36)return
 origin.copy(p)
 for(const tile of tiles)tile.visible=tile.position.distanceToSquared(p)<395**2
 let count=0
 for(const [x,y,z] of sites){
 if((x-p.x)**2+(z-p.z)**2>310**2)continue
 matrix.makeTranslation(x,y,z)
 for(const m of batches)m.setMatrixAt(count,matrix)
 count++
 }
 for(const m of batches){m.count=count;m.instanceMatrix.needsUpdate=true}
 sun.position.set(p.x-44,p.y+41.6,p.z-80);sun.target.position.copy(p)
 sun.shadow.needsUpdate=true
 }
}

// Periodic value noise baked once. Two filtered samples replace 56 hashes per sky pixel.
let clouds
export function cloudMap(){
 if(clouds)return clouds
 const size=512,values=new Float32Array(size*size)
 let seed=873
 for(let n=8;n<=512;n*=2){
 const grid=new Float32Array(n*n)
 for(let i=0;i<grid.length;i++)grid[i]=(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296
 for(let j=0;j<size;j++){
 const y=j*n/size,b=Math.floor(y),v=y-b,f=v*v*(3-2*v),r=b*n,s=(b+1)%n*n
 for(let i=0;i<size;i++){
 const x=i*n/size,a=Math.floor(x),k=(a+1)%n,u=x-a,t=u*u*(3-2*u)
 values[j*size+i]+=4.24/n*((1-f)*((1-t)*grid[r+a]+t*grid[r+k])+f*((1-t)*grid[s+a]+t*grid[s+k]))
 }
 }
 }
 clouds=new T.DataTexture(Uint8Array.from(values,x=>Math.min(255,255*x)),size,size,T.RedFormat)
 clouds.wrapS=clouds.wrapT=T.RepeatWrapping
 clouds.generateMipmaps=true;clouds.minFilter=T.LinearMipmapLinearFilter;clouds.magFilter=T.LinearFilter;clouds.needsUpdate=true
 return clouds
}
