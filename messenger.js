import * as T from 'three'
import {bunnySpot,meeting} from './layout.js'
const {sin,cos,PI}=Math
const {smoothstep:fade,lerp:mix}=T.MathUtils
const v=(...p)=>new T.Vector3(...p)
export const popTime=8.15

// The messenger and the string both live in the island's coordinate system.
export function messenger({scene,group,ball,beam,cyl,bake,actors,people,shadow,cam}){
 const coat='#b38be5',trim='#8966c1',fur='#fff1da',inner='#ff98b2',ink='#351c35'
 const root=group(scene),torso=group(root),head=group(torso,0,1.075,0)
 const ears=[],paws=[],feet=[],eyes=[]
 const shade=ball(root,'#494156',0,.01,0,.44,.012,.29)
 ball(torso,fur,0,.44,-.315,.155)
 ball(torso,coat,0,.505,0,.31,.365,.278)
 ball(torso,trim,0,.718,-.06,.34,.15,.32)
 ball(torso,coat,0,.737,-.04,.34,.127,.318)
 cyl(torso,trim,0,.279,0,.265,.249,.065)
 beam(torso,'#b36547',[-.19,.673,.218],[.205,.354,.226],.032)
 ball(torso,'#dc8250',.153,.38,.22,.169,.123,.08)
 ball(torso,'#ffa954',.153,.427,.25,.173,.083,.07)
 ball(torso,'!#fff2b9',.153,.384,.322,.028)
 const face=group(head)
 ball(face,fur,0,0,0,.455,.388,.386)
 for(const side of [-1,1]){
  const ear=group(head,side*.161,.268,-.038)
  ball(ear,fur,0,.249,0,.114,.321,.101)
  ball(ear,inner,0,.271,.066,.069,.234,.036)
  ears.push(ear)
  const eye=group(head,side*.174,-.025,.353)
  ball(eye,ink,0,0,0,.052,.07,.033)
  ball(eye,'!#ffffff',-.013,.024,.031,.017)
  ball(eye,'!#ffe3f2',.018,-.026,.032,.007)
  eyes.push(eye)
  ball(face,'#ff8fa0',.264*side,-.103,.303,.064,.034,.034)
  beam(face,ink,[0,-.119,.373],[side*.036,-.14,.355],.009)
  beam(face,ink,[side*.036,-.14,.355],[side*.067,-.119,.36],.009)
  const arm=group(torso,side*.258,.607,.015)
  ball(arm,coat,0,-.111,0,.101,.184,.096)
  ball(arm,trim,0,-.218,0,.1,.04,.099)
  paws.push({arm,hand:ball(arm,fur,0,-.293,0,.096,.109,.1)})
  const foot=group(root,side*.145,0,0)
  ball(foot,fur,0,.14,0,.105,.145,.103)
  ball(foot,fur,0,.086,.059,.124,.084,.165)
  ball(foot,'#ef85a1',0,.033,.059,.124,.036,.159)
  feet.push(foot)
 }
 ball(face,'#ae555b',0,-.093,.378,.041,.026,.021)
 const star=group(face,.276,.197,.222)
 for(let i=0;i<5;i++){
  const a=i*2*PI/5
  ball(star,'!#ffdd76',.046*sin(a),.046*cos(a),0,.033,.069,.04).rotation.z=-a
 }
 bake(face)
 const rig=group(scene),balloon=group(rig)
 ball(balloon,'#ff3887',0,0,0,.325,.388,.321)
 ball(balloon,'!#ffe5f1',-.128,.183,.25,.052,.095,.025).rotation.z=-.55
 ball(balloon,'!#ffffff',-.183,.072,.264,.022)
 for(const side of [-1,1]){
  ball(balloon,'!#fff0e6',.036*side,-.026,.319,.043,.076,.014).rotation.z=-side*.66
  ball(balloon,'#ff91c2',side*.078,-.408,0,.089,.059,.046).rotation.z=side*.23
 }
 ball(balloon,'!#fff0aa',0,-.402,.04,.04)
 cyl(balloon,'#eb266e',0,-.425,0,.025,.063,.093)
 const cord=Array.from({length:9},()=>cyl(rig,'!#fff5cc',0,0,0,.008,.008,1,6))
 const up=v(0,1,0)
 const sparkle=group(rig)
 for(let i=0;i<6;i++){
  const a=i*PI/3
  ball(sparkle,'!#fff4b5',.17*sin(a),.17*cos(a),.05,.016,.049,.016).rotation.z=-a
 }
 function tie(start,end,clock){
  let prev=start
  cord.forEach((part,i)=>{
   const f=(i+1)/cord.length,next=start.clone().lerp(end,f)
   next.x+=sin(PI*f)*(.043+.033*sin(clock*3+f))
   part.position.copy(prev).lerp(next,.5)
   part.scale.y=prev.distanceTo(next)+.002
   part.quaternion.setFromUnitVectors(up,next.clone().sub(prev).normalize())
   prev=next
  })
 }
 function reset(){
  for(const actor of actors)actor.body.rotation.y=0
 }
 function update(now,time,origin,initialAngle){
  const meetingNow=time!==null,t=meetingNow?time:0
  const arrival=fade(t,.25,3.62),exit=fade(t,9.2,12.02)
  const progress=arrival-exit
  const steps=progress*PI*10,walking=Math.max(0,sin(PI*progress))**.48
  const offer=fade(t,2.64,3.74)*(1-fade(t,4.36,5.12))
  const receiving=fade(t,3.04,3.96)*(1-fade(t,5.92,6.97))
  const lookUp=fade(t,5.24,7.55)*(1-fade(t,9,10.34))
  const release=fade(t,5.56,popTime)
  const lift=fade(t,4.52,5.72)*(1-fade(t,5.97,7.24))
  const transfer=fade(t,3.82,4.26)
  const wave=fade(t,5.11,5.7)*(1-fade(t,8.08,8.9))
  const x=mix(bunnySpot[0],meeting[0]+1.465,progress)+.26*sin(PI*progress)
  const z=mix(bunnySpot[1],meeting[1]-.01,progress)
  root.position.set(x,.047,z)
  root.rotation.y=-.25-.33*fade(t,2.5,3.58)+PI*fade(t,8.67,9.74)-PI*fade(t,11.54,12.7)
  torso.position.y=.012*sin(3.1*now)+.064*walking*Math.abs(sin(steps))
  head.rotation.y=-.15+.12*sin(1.83*now)
  head.rotation.x=-.39*lookUp+.08*sin(3.1*now)
  head.rotation.z=.054*sin(2.9*now)+.086*offer
  shade.scale.x=.44-.04*walking
  for(let i=0;i<2;i++){
   const s=i*2-1
   feet[i].position.z=.171*s*walking*sin(steps)
   feet[i].position.y=.106*walking*Math.max(0,s*cos(steps))
   ears[i].rotation.z=-s*.245+.064*sin(now*3.6+i)+.14*walking*sin(steps)
   eyes[i].scale.y=1-.91*Math.exp(-Math.pow((now%3.61-1.34)/.073,2))
  }
  paws[0].arm.rotation.set(-.28,-.02,-1.15-offer+.86*fade(t,4.32,4.85))
  paws[1].arm.rotation.set(.76*walking*sin(steps),0,.29+wave*(1.97+.43*sin(11*now)))
  if(meetingNow){
   const approach=fade(t,0,1.06)
   people.position.set(mix(origin.x,meeting[0],approach),.05+.044*Math.abs(sin(approach*PI*4)),mix(origin.z,meeting[1],approach))
   people.rotation.y=initialAngle*(1-approach)
   shadow.position.copy(people.position);shadow.position.y=.056
   for(const a of actors){
    const turn=fade(t,.35,1.59)
    a.body.rotation.y=(-2.52-.3*lookUp)*turn
    a.head.rotation.y=(.34+.12*offer-.38*lookUp)*turn
    a.head.rotation.x=.39*lookUp+.035*sin(now*2)
    if(a.sign===1){
     const {arm,forearm}=a.arms[0]
     arm.rotation.set(.23*receiving,0,-.22-1.12*receiving-.48*lift)
     forearm.rotation.set(.12,0,-.42*receiving-.24*lift)
    }
   }
  }
  // Interpolate the live positions of the two hands during the pass.
  const from=paws[0].hand.getWorldPosition(v())
  const to=actors[1].arms[0].forearm.localToWorld(v(0,-.208,0))
  const hand=from.clone().lerp(to,transfer)
  const distance=Math.max(3.46,1.77/(cam.aspect*Math.tan(cam.fov*PI/360)))
  const camY=1.91+.65*lookUp,aimY=1.36+1.21*lookUp
  const high=aimY+.70*distance*Math.tan(cam.fov*PI/360)
  rig.visible=t<popTime
  if(rig.visible){
   const b=balloon.position
   b.set(mix(hand.x+.018+.074*sin(now*2.2),0,release)+.23*sin(PI*release),
    mix(hand.y+1.595+.05*sin(now*2.4)-.17*lift,high,release),
    mix(hand.z+.085,meeting[1],release))
   balloon.scale.setScalar(1+fade(t,popTime-.18,popTime)*.17)
   const tail=hand.clone().lerp(v(b.x+.117*cos(now*4),b.y-1.4,b.z),fade(t,5.56,6.44))
   tie(tail,v(b.x,b.y-.411,b.z),now)
   sparkle.position.copy(hand)
   sparkle.rotation.z=t*2
   sparkle.scale.setScalar(.001+sin(transfer*PI)+.92*sin(PI*fade(t,5.33,5.97)))
  }
  if(!meetingNow)return
  return {eye:v(0,camY,meeting[1]+distance),aim:v(0,aimY,meeting[1])}
 }
 return {update,reset,balloon,root}
}
