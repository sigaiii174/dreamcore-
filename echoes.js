import * as T from 'three'
const chapters=['field','giant','house','pools','play']
const names=['Roadside memories','The bell choir','Borrowed time','The night swim','Lost and found']
const clues=['Collect three golden tickets beneath yellow road signs.','In the second hall ring the bells in order — low, high, middle.','Stop the hand in the mint section of the small clock near the entrance.','Touch all four rings in order before the timer runs out. Return to the first to retry.','Find the rabbit beside the left shelves behind the alphabet blocks. Bring it to the bear.']
export const book={mask:0,tickets:0,bunny:false,open:false,torch:false}
export function recover(){
 try{const state=JSON.parse(localStorage.hourEchoes||'{}');for(const k of ['mask','tickets','bunny'])book[k]=state[k]||0}catch{}
}
function store(){try{localStorage.hourEchoes=JSON.stringify({mask:book.mask,tickets:book.tickets,bunny:book.bunny})}catch{}}
export function echoes({stage,scene,rooms,p,height,tone,say}){
 const id=chapters.indexOf(stage),bit=1<<id,objects=[],markers=[],journal=document.getElementById('journal'),badge=document.getElementById('badge')
 const root=new T.Group()
 ;(stage==='giant'?rooms[1]:stage==='play'?rooms[0]:scene).add(root)
 let index=0,time=0,angle=0,hand,rabbit,cache=''
 function item(geo,color,x,y,z,lit=true){
 let o=new T.Mesh(geo,lit?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,roughness:.28}))
 o.position.set(x,y,z);root.add(o);return o
 }
 function finish(){
 book.mask|=bit;store();root.visible=false;tone(523,1.3,.14,1046);tone(784,2,.095)
 say(book.mask===31?'All five echoes found · Wake the bear to see the sunrise.':'Echo found · '+names[id],5)
 }
 const gold=0xffce65,mint=0x8cfff3
 function task(x,z,label,fn,test=()=>true){
 objects.push({x,z,label,fn,test})
 }
 if(!(book.mask&bit)&&id>=0){
 if(stage==='field'){
 ;[[4.9,10],[9,-14],[17,-41]].forEach(([x,z],i)=>{
 let flag=1<<i
 if(book.tickets&flag)return
 let o=item(new T.BoxGeometry(.78,.39,.055),gold,x,height(x,z)+1.2,z+.49)
 for(let s of [-1,1]){
 let stripe=new T.Mesh(new T.BoxGeometry(.035,.35,.066),new T.MeshBasicMaterial({color:0x643414}))
 stripe.position.x=s*.24;o.add(stripe)
 }
 markers.push(o)
 task(x,z,'Keep ticket',()=>{
 book.tickets|=flag;store();o.visible=false;tone(590,.62,.16,980)
 if(book.tickets===7)finish();else say('Ticket saved · Follow the yellow signs.')
 },()=>o.visible)
 })
 }
 if(stage==='giant'){
 ;['Low','Middle','High'].forEach((name,i)=>{
 let x=4.8,z=-7-i*8
 let bell=item(new T.CylinderGeometry(.28,.65-i*.09,1.1-i*.15,24),gold,x,1.85,z,false)
 item(new T.CylinderGeometry(.025,.025,7,8),0x866640,x,5.7,z,false)
 item(new T.SphereGeometry(.11),mint,x,1.29+i*.075,z)
 markers.push(bell)
 task(x,z-72,'Ring '+name,()=>{
 tone([262,330,392][i],1.7,.21)
 if(i===[0,2,1][index])index++
 else {index=i===0?1:0;say('Listen again · Low, high, middle')}
 if(index===3)finish()
 })
 })
 }
 if(stage==='house'){
 item(new T.CylinderGeometry(.035,.13,1.75,12),gold,-2.62,.86,25,false)
 item(new T.CircleGeometry(.7,48),0x170e20,-2.62,1.8,25)
 item(new T.TorusGeometry(.7,.04,8,48),gold,-2.62,1.8,25)
 item(new T.RingGeometry(.45,.67,32,1,Math.PI/2-.42,.84),mint,-2.62,1.8,25.02)
 hand=item(new T.BoxGeometry(.034,.65,.025).translate(0,.3,0),0xffe6a3,-2.62,1.8,25.06)
 task(-2.62,25,'Stop the hand',()=>{
 if(Math.cos(angle)>Math.cos(.42))finish()
 else {tone(97,.38,.16);say('Aim for the mint mark at twelve.')}
 })
 }
 if(stage==='pools'){
 ;[[-12,73],[-20,71],[-26,62],[-30,51]].forEach(([x,z],i)=>{
 let ring=item(new T.TorusGeometry(1.39,.075,8,48),i===0?mint:gold,x,.95,z)
 ring.rotation.y=i<2?.83:.25
 markers.push(ring)
 })
 }
 if(stage==='play'){
 if(!book.bunny){
 rabbit=new T.Group();root.add(rabbit);rabbit.position.set(-22,.54,-44)
 function plush(x,y,w,h,c,z=0){
 let o=item(new T.SphereGeometry(1,18,14),c,x,y,z);o.scale.set(w,h,w);rabbit.add(o)
 }
 plush(0,0,.32,.42,0xffc793);plush(0,.48,.34,.31,0xffe8bc)
 for(let s of [-1,1]){plush(s*.15,.9,.085,.32,0xffc793);plush(s*.115,.54,.035,.038,0x211323,.312)}
 task(-22,-44,'Rescue the rabbit',()=>{
 book.bunny=true;store();rabbit.visible=false;tone(480,.85,.14,880);say('Carry the rabbit to the bear by the entrance.',5)
 },()=>!book.bunny)
 }
 task(-8,-6,'Give rabbit to bear',finish,()=>book.bunny)
 }
 }
 function close(o){return Math.hypot(p.x-o.x,p.z-o.z)<2.6}
 return {
 near(upper){
 if(book.mask&bit)return
 return objects.find(o=>o.test()&&close(o))
 },
 update(dt,t,show){
 let complete=!!(book.mask&bit),target=null,extra=''
 if(!complete&&id>=0){
 if(stage==='field'){
 for(let o of markers){o.rotation.y=.62*Math.sin(t*2);if(o.visible&&!target)target=o.position}
 extra=(book.tickets.toString(2).split('1').length-1)+'/3 tickets'
 }
 if(stage==='giant'){
 extra=index+'/3 bells · Low, high, middle'
 target={x:4.8,z:-79-[0,16,8][index]}
 markers.forEach((o,i)=>o.material.emissive.set([0,2,1].slice(0,index).includes(i)?0x337865:0x573306))
 }
 if(stage==='house'){
 angle=t*1.76;hand.rotation.z=-angle;target={x:-2.62,z:25}
 extra='Stop at twelve'
 }
 if(stage==='pools'){
 if(index&&time>0){
 time-=dt
 if(time<=0){index=0;say('Time ran out · Return to the first ring.')}
 }
 if(show&&Math.hypot(p.x-markers[index].position.x,p.z-markers[index].position.z)<1.42){
 if(!index)time=17
 tone(385+index*110,.6,.15);index++
 if(index===4)finish()
 }
 markers.forEach((o,i)=>{o.visible=i>=index;o.material.color.set(i===index?mint:gold)})
 target=markers[index]?.position;extra=index?index+'/4 rings · '+Math.ceil(time)+'s':'Touch the mint ring'
 }
 if(stage==='play'){
 if(rabbit)rabbit.position.y=.54+.1*Math.sin(t*2)
 target=book.bunny?{x:-8,z:-6}:{x:-22,z:-44}
 extra=book.bunny?'Bring rabbit to bear':'Find the rabbit behind the blocks'
 }
 }
 const count=chapters.filter((_,i)=>book.mask&(1<<i)).length
 badge.hidden=!show||id<0||book.open;journal.hidden=!show||id<0||!book.open
 let distance=target?' · '+Math.round(Math.hypot(p.x-target.x,p.z-target.z))+' m':''
 let text='J  ·  Echoes '+count+'/5   /   L  ·  '+(book.torch?'Light on':'Light off')
 if(index&&stage==='pools'&&!complete)text=extra+distance
 if(badge.textContent!==text)badge.textContent=text
 if(!journal.hidden){
 let html='<small>OPTIONAL   /   '+count+' OF 5</small><h2>Echoes</h2>'+names.map((name,i)=>'<div class="'+(id===i?'here':'')+'">'+(book.mask&(1<<i)?'✓ ':i===id?'◆ ':'◇ ')+name+'</div>').join('')+'<p>'+(complete?'Echo saved.':clues[id]+'<br><b>'+extra+distance+'</b>')+'</p><small>Collect all five for another ending.<br>J closes this page.</small>'
 if(cache!==html){journal.innerHTML=cache=html}
 }
 }
 }
}
