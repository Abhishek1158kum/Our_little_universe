import * as T from 'three'
import {gate,bridgePosts,rail} from './layout.js'

// Both faces share a high-resolution drawing. Lettering is painted again
// once the same display font as the home screen has loaded.
function signFace(){
 const c=document.createElement('canvas')
 c.width=1440;c.height=510
 const ctx=c.getContext('2d')
 const texture=new T.CanvasTexture(c)
 texture.colorSpace=T.SRGBColorSpace
 texture.anisotropy=4
 const rim=new Path2D('M0 -228 C154 -228 244 -168 396 -164 C525 -161 654 -164 674 -53 C706 117 604 184 438 184 C286 184 154 186 68 214 Q0 240 -68 214 C-154 186 -286 184 -438 184 C-604 184 -706 117 -674 -53 C-654 -164 -525 -161 -396 -164 C-244 -168 -154 -228 0 -228Z')
 function draw(){
  ctx.setTransform(1,0,0,1,720,255)
  ctx.clearRect(-720,-255,1440,510)
  const gradient=(a,b,colors)=>{
   const paint=ctx.createLinearGradient(0,a,0,b)
   colors.forEach((col,i)=>paint.addColorStop(i/(colors.length-1),col))
   return paint
  }
  ctx.save()
  ctx.lineJoin='round'
  ctx.lineWidth=29
  ctx.shadowBlur=24;ctx.shadowColor='#ffc153'
  ctx.strokeStyle='#99511e'
  ctx.stroke(rim)
  ctx.shadowBlur=0
  ctx.fillStyle=gradient(-230,230,['#813b32','#592831','#39162a','#542326','#421725'])
  ctx.fill(rim)
  ctx.save();ctx.clip(rim)
  for(let j=0;j<125;j++){
   let y=j*4-240
   ctx.strokeStyle=j%3?'#ffa05512':'#17081738';ctx.lineWidth=1+j%3
   ctx.beginPath();ctx.moveTo(-700,y)
   ctx.bezierCurveTo(-250,y+19*Math.sin(j*.31),240,y-23*Math.cos(j*.17),700,y)
   ctx.stroke()
  }
  ctx.restore()
  ctx.strokeStyle=gradient(-220,225,['#ffefae','#f49b3c','#ffffcf','#fbb34c','#ffeda0'])
  ctx.lineWidth=19;ctx.stroke(rim)
  ctx.strokeStyle='#fff2b4';ctx.lineWidth=6;ctx.shadowColor='#ffbf54';ctx.shadowBlur=15;ctx.stroke(rim)
  ctx.save();ctx.scale(.96,.88);ctx.strokeStyle='#ffa661';ctx.lineWidth=3;ctx.stroke(rim);ctx.restore()
  ctx.textAlign='center';ctx.fillStyle='#ffe5ab'
  ctx.font='80px Swash, Georgia, serif'
  ctx.fillText('Welcome',0,-74)
  for(const side of [-1,1]){
   ctx.save();ctx.scale(side,1);ctx.fillStyle='#ffd480'
   ctx.beginPath();ctx.moveTo(182,-100);ctx.lineTo(345,-96);ctx.lineTo(182,-92);ctx.fill()
   ctx.beginPath();ctx.moveTo(191,141);ctx.lineTo(66,137);ctx.lineTo(66,145);ctx.fill()
   for(const [x,y,r] of [[383,-96,14],[47,141,6],[532,26,18]]){
    ctx.beginPath();ctx.moveTo(x,y-r*1.5);ctx.quadraticCurveTo(x+2,y-2,x+r,y)
    ctx.quadraticCurveTo(x+2,y+2,x,y+r*1.5);ctx.quadraticCurveTo(x-2,y+2,x-r,y)
    ctx.quadraticCurveTo(x-2,y-2,x,y-r*1.5);ctx.fill()
   }
   ctx.restore()
  }
  ctx.fillStyle='#ff90ad';ctx.shadowColor='#ff568c'
  ctx.fill(new Path2D('M0 164 C-64 126 -15 107 0 132 C15 107 64 126 0 164'))
  ctx.font='183px Swash, Georgia, serif'
  ctx.shadowColor='#16071c';ctx.shadowBlur=4;ctx.shadowOffsetY=8
  ctx.fillStyle='#fff4d3';ctx.fillText('cutie poooo',0,71,964)
  ctx.restore()
  texture.needsUpdate=true
 }
 draw()
 document.fonts?.load('183px Swash').then(draw).catch(()=>{})
 return texture
}

export function welcomeGate({scene,group,ball,cyl,beam,bake,lights}){
 const {z,y,width,height,postX}=gate
 const base=group(scene,0,0,z)
 const gold='#f7b951',shine='!#ffe797',dark='#763c32'
 for(const s of [-1,1]){
  const x=s*postX
  cyl(base,'#a75537',x,1.92,0,.133,.175,5.32,12)
  cyl(base,dark,x,.16,0,.217,.265,1.32)
  for(const a of [.74,.92,3.65,4.06,4.64]){
   cyl(base,gold,x,a,0,.199,.204,.088)
   cyl(base,shine,x,a+.045,0,.201,.201,.016)
  }
  beam(base,dark,[x,3.44,0],[x-.66*s,4.2,0],.09)
  cyl(base,gold,x,4.83,0,.082,.153,.4)
  ball(base,shine,x,5.06,0,.095)
  // Small trailing leaves and layered flowers on both upper corners.
  for(const side of [-1,1]){
   for(let i=0;i<11;i++){
    const u=i/10,dir=i%2?1:-1
    const leaf=ball(base,i%3?'#3e996f':'#226958',s*(postX-.4+u*.72+dir*.082),5.38-u*1.15,side*.119,.086,.215,.063)
    leaf.rotation.z=s*(.33+dir*.66)
   }
   for(const [ox,oy,size,color] of [[.17,.025,.108,'#ff7296'],[-.094,.313,.125,'#ff96bb'],[-.327,.5,.077,'#ffca85']]){
    for(let j=0;j<5;j++){
     const a=j*Math.PI*.4
     const petal=ball(base,color,x+s*ox+size*Math.cos(a),y+oy+size*Math.sin(a),side*.2,size*.98,size*.75,.057)
     petal.rotation.z=a
    }
    ball(base,shine,x+s*ox,y+oy,side*.246,size*.55)
   }
  }
  lights(base,[x,4.07,0],[s*rail,1.58,bridgePosts[3]-z],.67,12)
 }
 bake(base)
 const map=signFace()
 const geo=new T.PlaneGeometry(width,height)
 const mat=new T.MeshBasicMaterial({map,alphaTest:.34,fog:false,toneMapped:false})

 for(const side of [1,-1]){
  const board=new T.Mesh(geo,mat)
  board.position.set(0,y,z+side*.079)
  if(side<0)board.rotation.y=Math.PI
  board.userData.welcome=true
  scene.add(board)
 }
 // Omit floating attraction labels only where they would cover the lettering.
 const corner=new T.Vector3()
 function projectedBounds(cam){
  const side=cam.position.z>z?1:-1
  if(Math.abs(cam.position.z-z)<.1)return null
  let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity
  for(const a of [-1,1])for(const b of [-1,1]){
   corner.set(a*width/2,y+b*height/2,z+side*.079).project(cam)
   if(corner.z<0||corner.z>1)return null
   const x=(corner.x+1)*innerWidth/2,cy=(1-corner.y)*innerHeight/2
   left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,cy);bottom=Math.max(bottom,cy)
  }
  return {left,right,top,bottom}
 }
 return projectedBounds
}
