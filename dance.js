import * as T from 'three'
import {studio} from './layout.js'
const {sin,cos,PI}=Math,tau=PI*2,V=(...a)=>new T.Vector3(...a)
const smooth=(t,a,b)=>T.MathUtils.smoothstep(t,a,b)
export function danceStudio({scene,group,box,ball,cyl,beam,ring,heart,bake,actors,people,animateActors,cam}){
 const base=group(scene,studio.x,0,studio.z)
 const frame=group(base)
 const ink='#211946',violet='#493a87',gold='!#ffdc90',pink='!#ff85c7',ice='!#75f6ff'
 const colors=['#ff82ac','#ffd17e','#54e1da','#85adff','#ca8bf6','#ff88cd'].map(c=>new T.Color(c))
 cyl(frame,'#41306a',0,-.38,0,5.18,5.41,.7,56)
 cyl(frame,'#29255c',0,-.077,0,5.14,5.14,.14,56)
 ring(frame,pink,0,0,0,5.05,.037).rotation.x=PI/2
 box(frame,ink,0,.002,0,7.12,.04,5.75)
 const grid=new T.InstancedMesh(new T.BoxGeometry(.848,.036,.885),new T.MeshBasicMaterial(),48)
 const mat=new T.Matrix4()
 for(let i=0;i<48;i++)grid.setMatrixAt(i,mat.makeTranslation((i%8-3.5)*.873,.032,(Math.floor(i/8)-2.5)*.91))
 base.add(grid)
 for(const s of [-1,1]){
  box(frame,ice,3.545*s,.027,0,.037,.044,5.73)
  box(frame,pink,0,.025,2.86*s,7.1,.035,.04)
  for(let k=0;k<8;k++){
   const a=.49+k*.245,x=4.84*s*sin(a),z=4.84*cos(a)
   cyl(frame,ink,x,.25,z,.068,.098,.48)
   ball(frame,k%2?pink:gold,x,.54,z,.112)
  }
  for(let i=0;i<8;i++){
   const a=(i+.5)/8,x=s*(.75+2.35*a),z=-3.72+a*a*.79
   const h=.56+1.17*Math.pow(sin(a*PI*1.1),2)
   cyl(frame,violet,x,h*.5,z,.082,.093,h)
   cyl(frame,[ice,pink,gold][i%3],x,h*.5+.2,z+.049,.051,.051,h-.28)
  }
  const speaker=group(frame,3.18*s,0,-2.54)
  speaker.rotation.y=-s*.38
  box(speaker,ink,0,.88,0,.92,1.76,.68)
  for(const [y,r] of [[.54,.34],[1.31,.217]]){
   ring(speaker,r>.3?ice:pink,0,y,.36,r,.033)
   ball(speaker,violet,0,y,.348,r*.82,r*.82,.068)
   ball(speaker,ink,0,y,.4,r*.47,r*.47,.062)
  }
  for(let j=0;j<9;j++){
   const a=j*PI*.32,x=s*(4.26+.27*cos(a)),z=-1.22+j*.31
   ball(frame,'#355974',x,.215,z,.33,.34,.39)
   ball(frame,j%2?pink:gold,x,.5,z,.074)
  }
 }
 // Nested illuminated arches over the bandstand.
 for(let i=0;i<2;i++){
  let last
  for(let k=0;k<=42;k++){
   const a=PI*k/42
   const p=[(3.84-.32*i)*cos(a),.21+(4.12-.36*i)*sin(a),-2.57-.92*sin(a)]
   if(last)beam(frame,i?pink:violet,last,p,i?.043:.108)
   if(i===0&&k%2===0)ball(frame,gold,p[0],p[1],p[2]+.105,.061)
   last=p
  }
 }
 let prev
 for(let k=0;k<=48;k++){
   const a=tau*k/48
   const p=[.72*sin(a)**3,2.81+.046*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a)),-3.32]
   if(prev)beam(frame,'!#ffa8cc',prev,p,.061)
   prev=p
 }
 bake(frame)
 const jewel=heart(base,0,2.8,-3.29,.74)
 const sparkles=Array.from({length:12},()=>heart(base,0,1,0,.15))
 const shadows=[-1,1].map(s=>ball(people,'#5d396a',s*.56,.005,0,.36,.009,.219))
 const tile=new T.Color()
 function lights(t,active){
  const beat=t/.75
  const pulse=(1+cos(tau*beat))*.5
  jewel.scale.setScalar(.67+.12*pulse)
  for(let i=0;i<48;i++){
   const x=i%8,y=Math.floor(i/8)
   const u=(x*.4+y*.78+beat*.5+.44*sin(x*1.13+y*.41+beat*PI/4))%6
   const a=Math.floor(u),b=(a+1)%6
   tile.copy(colors[a]).lerp(colors[b],smooth(u-a,.2,.8)).multiplyScalar(.73+.17*pulse+.09*sin(x+y+beat*PI/2))
   grid.setColorAt(i,tile)
  }
  grid.instanceColor.needsUpdate=true
  sparkles.forEach((h,i)=>{
   h.visible=active
   if(!active)return
   const phase=(beat/5+i*.387)%1
   h.position.set((i%2?-1:1)*(1.05+.81*phase+.18*cos(i+phase*tau)),.6+2.38*phase,-.45+.55*sin(i*4))
   h.rotation.z=.32*sin(i+phase*5)
   h.scale.setScalar((.12+.12*(i%3)/2)*sin(phase*PI))
  })
 }
 const down=V(0,-1,0)
 // Lengthen sleeves along the bone without inflating the hands.
 const lengths=new Map()
 for(const {arms} of actors)for(const {arm,forearm} of arms){
  lengths.set(arm,[...arm.children,...forearm.children].map(o=>[o,o.position.y,o.scale.y]))
 }
 function stretch(arm,k){
  for(const [part,y,h] of lengths.get(arm)){
   part.position.y=y*k
   if(part.isMesh&&part.scale.x>.08)part.scale.y=h*k
  }
 }
 // Work in shoulder space so both mittens meet as the two bodies sway.
 function link(a,limb,hand,hold){
   const {arm,forearm}=limb
   const reach=a.top.worldToLocal(hand).sub(arm.position)
   const direction=reach.clone().normalize()
   const bend=down.clone().addScaledVector(direction,-down.dot(direction)).normalize()
   const elbow=reach.clone().multiplyScalar(.48).addScaledVector(bend,.082)
   const len=(elbow.length()+reach.distanceTo(elbow))/.398
   const target=new T.Quaternion().setFromUnitVectors(down,elbow.normalize())
   const lower=new T.Quaternion().setFromUnitVectors(down,reach.normalize()).premultiply(target.clone().invert())
   stretch(arm,1+(len-1)*hold)
   arm.quaternion.slerp(target,hold)
   forearm.quaternion.slerp(lower,hold)
 }
 let twirlAt=-20
 function twirl(t){
  const step=(t/.75)%32
  if(t-twirlAt>=3 && !(step>=19&&step<23))twirlAt=t
 }
 function reset(){
  twirlAt=-20
  shadows.forEach(o=>o.visible=false)
  for(const a of actors){
   a.body.position.z=0;a.body.rotation.set(0,0,0)
   for(const {arm,forearm} of a.arms){stretch(arm,1);arm.rotation.set(0,0,0);forearm.rotation.set(0,0,0)}
   for(const {hip,knee} of a.legs){hip.rotation.set(0,0,0);knee.rotation.set(0,0,0)}
  }
 }
 reset()
 function pose(t,wide){
  const beat=t/.75,phase=beat%32,step=beat*PI
  const automatic=phase-19
  const manual=(t-twirlAt)/.75
  const turn=manual<4?manual:manual-automatic<4&&automatic>=0?-1:automatic
  const release=smooth(turn,0,.7)*(1-smooth(turn,3.35,4))
  const spin=smooth(turn,.75,3.25)
  const pairedTurn=smooth(phase,6,14)
  people.position.set(studio.x+.185*sin(step*.5),.055,studio.z+.138*sin(step))
  people.rotation.y=.27*sin(step*.25)-pairedTurn*tau
  animateActors(0,0,0)
  const gap=.542+.016*cos(step)+.157*release
  actors.forEach((a,i)=>{
   const {sign:s,body,top,head,legs,arms}=a
   const lift=.5-.5*cos(step*2)
   body.position.set(s*gap,-.009+.009*lift,0)
   body.rotation.y=s*(PI/2+.08)+ (s>0?spin*tau:0)
   shadows[i].visible=true;shadows[i].position.x=s*gap
   top.rotation.z=.061*sin(step)*s
   top.rotation.x=.014+.04*cos(step)
   head.rotation.y=.32*s+.09*sin(step*.5+s)
   head.rotation.z=.079*s+.044*cos(step*.5)
   head.rotation.x=.02+.048*cos(step*.5)
   for(const {hip,knee,s:side} of legs){
    const up=Math.max(0,side*s*sin(step))
    hip.rotation.z=.125*side+.19*s*cos(step)
    hip.rotation.x=.085+.41*up
    knee.rotation.x=-.17-.54*up
   }
   for(const {arm,forearm,s:side} of arms){
    arm.scale.setScalar(1)
    arm.rotation.set(.14+.08*cos(step),0,side*(.29+.11*sin(step)+release*(s>0?1.25:side===s?1.04:.35)))
    forearm.rotation.set(.38+.17*cos(step),0,side*.18)
   }
   body.updateWorldMatrix(true,true)
   for(const limb of arms){
    const side=limb.s*s
    const hand=people.localToWorld(V(s*.037,.805+.062*sin(step*.5)+.047*side,-side*.266))
    link(a,limb,hand,1-release)
   }
  })
  const distance=Math.max(wide?6.6:4.42,(wide?3.23:2.51)/cam.aspect)
  const theta=(wide?.30:.14)*sin(step/8)
  const eye=V(studio.x+distance*sin(theta),wide?3.47:1.81+.115*cos(step/4),studio.z+distance*cos(theta))
  const aim=V(studio.x,wide?1.02:1.13,studio.z)
  return {eye,aim}
 }
 return {lights,pose,reset,twirl}
}
