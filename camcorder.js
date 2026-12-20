import * as T from 'three'

// A low-resolution date generator like the character generator on a tape deck.
export function camcorder(){
 const c=document.createElement('canvas'),g=c.getContext('2d')
 c.height=270
 const map=new T.CanvasTexture(c)
 map.magFilter=map.minFilter=T.NearestFilter;map.generateMipmaps=false
 let stamp=-1
 const alphabet={
 P:[30,17,17,30,16,16,16],L:[16,16,16,16,16,16,31],A:[14,17,17,31,17,17,17],Y:[17,17,10,4,4,4,4],
 D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],C:[15,16,16,16,16,16,15],M:[17,27,21,21,17,17,17],
 0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,6,8,16,31],3:[30,1,1,14,1,1,30],
 4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,17,14],6:[6,8,16,30,17,17,14],7:[31,1,2,4,8,8,8],
 8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],':':[0,4,4,0,4,4,0]
 }
 function text(s,x,y,size){
 for(const ch of s){
 alphabet[ch]?.forEach((row,j)=>{for(let i=0;i<5;i++)if(row&(16>>i))g.fillRect(x+size*i,y+size*j,size,size)})
 x+=size*6
 }
 }
 return {map,update(t,aspect){
 const seconds=Math.floor(t),w=Math.max(150,Math.round(270*aspect))
 if(stamp===seconds&&w===c.width)return
 stamp=seconds;c.width=w
 const x=Math.ceil(w*.055)
 g.fillStyle='white'
 text('PLAY',x,18,2)
 for(let i=0;i<13;i++)g.fillRect(x+52,i+18,13-2*Math.abs(i-6),1)
 const b=w-x-32
 g.lineWidth=1.5;g.strokeStyle='white';g.strokeRect(b,18,32,12);g.fillRect(b+32,21,3,6)
 for(let i=0;i<3;i++)g.fillRect(b+4+i*9,20,6,8)
 const d=new Date(Date.UTC(2006,11,18,15,27,14+seconds))
 const pad=n=>String(n).padStart(2,'0')
 const date='DEC '+pad(d.getUTCDate())+' '+d.getUTCFullYear()
 const h=d.getUTCHours()
 const clock=(h>=12?'PM ':'AM ')+pad(h%12||12)+':'+pad(d.getUTCMinutes())+':'+pad(d.getUTCSeconds())
 text(date,x,226,1.5);text(clock,x,242,1.5)
 map.needsUpdate=true
 }}
}
