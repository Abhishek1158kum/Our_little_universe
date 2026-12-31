import {cinema} from './layout.js'

// The screen faces the island. Its local +Z points back down the aisle.
export function pavilion({scene,group,box,ball,cyl,beam,ring,bake,lights,heart}){
 const set=group(scene,cinema.x,0,cinema.z)
 set.rotation.y=-Math.PI/2
 const oak='#9b4756',rim='#f6a966',dark='#231933',gold='!#ffe6a2',rose='!#ff71af'
 const sand=group(set)
 cyl(sand,'#f4ac9c',0,-.365,3.05,5.94,6.14,.714,64)
 cyl(sand,'#ffd0ab',0,-.24,3.05,5.49,5.58,.475,64)
 // A scalloped picnic rug and two low quilted seats.
 for(const [r,y,c] of [[2.12,.006,'#bc4a70'],[2.04,.014,'!#ffe2ad'],[1.96,.022,'#f57793'],[1.79,.03,'#df5377']]){
   const rug=cyl(sand,c,0,y,3.46,r,r,.012,56);rug.scale.z*=.74
 }
 for(const s of [-1,1]){
  const x=s*.51
  box(sand,oak,x,.132,3.64,.99,.19,.76)
  ball(sand,'#ffac95',x,.228,3.64,.59,.144,.5)
  ball(sand,'#f36983',x,.286,3.64,.58,.134,.48)
  ball(sand,'#f98ba0',x,.449,3.99,.58,.374,.189).rotation.x=.18
  ball(sand,'#e7527d',s*1.045,.421,3.68,.138,.164,.401)
  for(let i=0;i<4;i++){
   if(s<0&&i>=3)continue
   const z=1.33+i*1.31,x=s*(2.58+.17*i)
   cyl(sand,oak,x,.21,z,.106,.147,.42)
   cyl(sand,gold,x,.53,z,.122,.133,.263)
   cyl(sand,dark,x,.74,z,.033,.21,.174,6)
   ball(sand,gold,x,.832,z,.044)
  }
  for(let j=0;j<12;j++){
   if(s<0&&j>7)continue
   const z=.02+j*.51,x=s*(4.21+.5*Math.sin(j*.67)),r=.33+.23*Math.cos(j*1.63)**2
   ball(sand,j%2?'#377969':'#286064',x,.26,z,r,.85*r,r)
   ball(sand,j%3?rose:gold,x-.23*s,.43+r*.39,z,.074)
  }
 }
 // Rosewood movie frame, gold fillets, and a softly glowing heart marquee.
 box(sand,oak,0,2.93,-.261,7.74,4.93,.34)
 // The seaward side is visible from the returning yacht.
 box(sand,rim,0,3.04,-.45,7.42,4.08,.06)
 box(sand,'!#411f54',0,3.04,-.498,7.26,3.94,.06)
 heart(sand,0,3.1,-.62,1.92)
 for(const s of [-1,1]){
  lights(sand,[3.61*s,5.03,-.55],[0,5.03,-.55],.46,10)
  for(let j=0;j<6;j++){
   const x=s*(1.36+.35*j),y=3.04+.19*Math.sin(j*1.45)
   ball(sand,j%2?rose:gold,x,y,-.555,.069)
  }
 }
 for(let j=0;j<56;j++){
  const a=j*Math.PI/28
  ball(sand,gold,1.61*Math.sin(a)**3,3.29+.091*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a)),-.581,.046)
 }
 box(sand,'#632945',0,2.96,-.076,6.13,3.62,.14)
 box(sand,gold,0,2.96,-.045,5.91,3.39,.11)
 box(sand,dark,0,2.96,-.025,5.83,3.31,.11)
 box(sand,'!#432051',0,2.96,.021,5.76,3.24,.03)
 heart(sand,0,3,.14,.89)
 for(const side of [-1,1]){
  for(let i=0;i<9;i++)ball(sand,gold,side*(.72+i*.234),2.96+.17*Math.sin(i*.84),.064,.03)
 }
 box(sand,oak,0,.38,0,8.12,.76,.97)
 box(sand,rim,0,.79,.03,8.31,.121,1.03)
 box(sand,gold,0,.65,.5,7.89,.049,.044)
 box(sand,rim,0,5.32,-.03,8.33,.18,.48)
 for(const s of [-1,1]){
  const x=s*3.45
  cyl(sand,oak,s*3.98,2.7,0,.127,.173,5.55)
  cyl(sand,rim,s*3.98,5.43,0,.217,.217,.135)
  ball(sand,gold,s*3.98,5.62,0,.135)
  box(sand,dark,x,1.885,.218,.78,2.06,.545)
  for(const y of [1.435,2.393]){
   const r=y<2?.286:.19
   ring(sand,y<2?rose:gold,x,y,.503,r,.032)
   ball(sand,'#4a365c',x,y,.491,r*.86,r*.86,.038)
   ball(sand,dark,x,y,.53,r*.46,r*.46,.05)
  }
  box(sand,dark,x,3.99,.087,.46,.79,.22)
  box(sand,gold,x,3.99,.205,.34,.6,.15)
  for(let i=0;i<5;i++){
   const x=s*(.42+i*.765)
   box(sand,'#ab535b',x,.32,.501,.696,.448,.036)
   ball(sand,gold,x,.315,.53,.042)
  }
  for(let i=0;i<14;i++){
   const z=.198,x=s*(4+.111*Math.sin(i*1.9)),y=2+i*.265
   ball(sand,i%2?'#35806b':'#35915f',x,y,z,.222,.23,.14).rotation.z=.53
   if(i%2)ball(sand,i%3?rose:gold,x-.096*s,y+.061,z+.127,.1)
  }
  lights(sand,[4*s,5.53,.33],[0,5.39,.33],.505,12)
  for(let i=0;i<3;i++){
   const y=.91+.054*i
   cyl(sand,'!#fff0bf',s*(2.6-i*.23),y,.326,.076,.076,(y-.85)*2)
   ball(sand,'!#ffb351',s*(2.6-i*.23),y*2-.85+.069,.038,.078,.038)
  }
 }
 bake(sand)
 const halo=group(set,0,5.88,.086)
 let prev
 for(let i=0;i<=48;i++){
  const a=i*Math.PI/24
  const p=[.52*Math.sin(a)**3,.035*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a)),0]
  if(prev)beam(halo,'!#ffbadb',prev,p,.043)
  prev=p
 }
 bake(halo)
 return t=>{halo.scale.setScalar(1+.048*Math.sin(3*t))}
}

// Offset the lens vertically to keep the projection rectangular for native media controls.
export function cinemaCamera(aspect){
 const scale=Math.min(.104,aspect*.139)
 const seatedScale=Math.min(.181,.10+.095*aspect)
 const distance=cinema.depth/(1-scale/seatedScale)
 const fov=360/Math.PI*Math.atan(.5/(distance*scale))
 const center=.375+.025*Math.max(0,1-aspect)
 const height=2.8+Math.max(0,.85-aspect)*1.15
 return {distance,fov,offset:2*(center+(2.96-height)*scale)-1,scale,center,height}
}
