import {pavilion,cinemaCamera} from './beach.js'
import {cinema,studio,wheelX,spawnZ,arrivals,heartsAt,shoreGap,albumX,albumZ,letterZ,giftX,giftZ,yachtScale} from './layout.js'
import {danceStudio} from './dance.js'
import {welcomeGate} from './welcome.js'
import {messenger,popTime} from './messenger.js'
import {bunnySpot,meeting,crossesBridge} from './layout.js'
import {followCamera} from './camera.js'
import {radius,halfDeck,rail,entry,dockStart,dockEnd,dockZ,boatX,boatZ,houses,palms,locals,bridgePosts,edgeLights,walk,boarding,reach} from './layout.js'
import {softRenderer} from "./cpu.js"
import * as T from 'three'
const tau=Math.PI*2,{sin,cos}=Math,V=(...a)=>new T.Vector3(...a)
export function island(el,spots,onBoatTap,onBunnyTap){
const canvas=document.createElement('canvas'),context=canvas.getContext('webgl2',{antialias:true})
const renderer=context?new T.WebGLRenderer({canvas,context,antialias:true}):softRenderer(canvas)
canvas.setAttribute('aria-label','Island bridge with a welcome sign reading cutie poooo')
el.append(renderer.domElement)
const scene=new T.Scene(),cam=new T.PerspectiveCamera(52,1,.07,180)
function resize(){cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<1?66:57;cam.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,1.55,1700/innerWidth));renderer.setSize(innerWidth,innerHeight)}
resize()
let seed=1213
function random(){seed=seed*16807%2147483647;return seed/2147483647}
const pick=a=>a[Math.floor(random()*a.length)]
function group(p,x=0,y=0,z=0){let g=new T.Group();g.position.set(x,y,z);p.add(g);return g}
const land=group(scene),geos={},materials={}
function mesh(p,shape,c,x,y,z,a=1,b=1,d=1){
let basic=c[0]==='!',color=basic?c.slice(1):c
let mat=materials[c]||=(basic?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,roughness:.78}))
let o=new T.Mesh(shape,mat);o.scale.set(a,b,d);o.position.set(x,y,z);p.add(o);return o
}
const ball=(p,c,x,y,z,a,b=a,d=a)=>mesh(p,geos.s||=new T.SphereGeometry(1,renderer.cpu?8:12,renderer.cpu?6:9),c,x,y,z,a,b,d)
const box=(p,c,x,y,z,a,b,d)=>mesh(p,geos.b||=new T.BoxGeometry(),c,x,y,z,a,b,d)
const cyl=(p,c,x,y,z,a,b,d,h=12)=>mesh(p,geos['c'+h+'-'+a/b]||=new T.CylinderGeometry(a/b,1,1,h),c,x,y,z,b,d,b)
function beam(p,c,a,b,r){let m=V(...a),n=V(...b),o=cyl(p,c,...m.clone().lerp(n,.5).toArray(),r,r,m.distanceTo(n),7);o.quaternion.setFromUnitVectors(V(0,1,0),n.sub(m).normalize());return o}
function ring(p,c,x,y,z,r,w){return mesh(p,geos['r'+r+'-'+w]||=new T.TorusGeometry(r,w,6,64),c,x,y,z)}
function bake(g){
g.updateWorldMatrix(true,true);let inv=g.matrixWorld.clone().invert(),lists={}
g.traverse(o=>{if(o.isMesh)(lists[o.geometry.id+'-'+o.material.type]||=[]).push(o)})
g.clear();for(let list of Object.values(lists)){
let {geometry,material}=list[0],m=material.clone();m.color.set(0xffffff)
let batch=new T.InstancedMesh(geometry,m,list.length)
list.forEach((o,i)=>{batch.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));batch.setColorAt(i,o.material.color)})
g.add(batch)}
}
const peach='!#ffe7a0',pink='!#ff79ad',white='#fff5ea',wood='#864559',gold='#e39b50',navy='#272044'
function lights(p,a,b,drop,n,size=1){
let last=a;for(let i=1;i<=n;i++){let f=i/n,q=a.map((v,j)=>v+(b[j]-v)*f-(j===1?4*drop*f*(1-f):0));beam(p,navy,last,q,.017*size);ball(p,i%4===0?'!#ffb48b':peach,q[0],q[1]-.06*size,q[2],.066*size,.09*size,.066*size);last=q}
}
scene.add(new T.HemisphereLight(0xffe0ff,0x9253ad,1.65))
const sun=new T.DirectionalLight(0xffc6a0,2.05);sun.position.set(6,11,5);scene.add(sun)
let rim=new T.DirectionalLight(0x91aaff,1.85);rim.position.set(-3,4,-9);scene.add(rim)
scene.fog=new T.FogExp2(0xb181ca,.017)
const sky=new T.Mesh(new T.SphereGeometry(110,32,24),new T.ShaderMaterial({side:T.BackSide,uniforms:{moonDrop:{value:0}},depthWrite:false,vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`
uniform float moonDrop;varying vec3 dir;void main(){vec3 d=normalize(dir);float y=max(d.y,0.);
vec3 c=mix(vec3(.98,.49,.61),vec3(.30,.14,.54),smoothstep(-.05,.22,y));c=mix(c,vec3(.055,.033,.205),smoothstep(.14,.52,y));
float r=distance(d,normalize(vec3(-.47,.28-moonDrop,-1.)));float r2=distance(d,normalize(vec3(-.448,.298-moonDrop,-1.)));
c+=vec3(1.,.71,.34)*(.2*exp(-r*11.)+(1.-smoothstep(.058,.061,r))*smoothstep(.048,.051,r2));
gl_FragColor=vec4(c,1.);}`}))
scene.add(sky)
let stars=new T.BufferGeometry(),arr=[]
for(let i=0;i<3200;i++){let a=random()*tau,h=random()*1.45;arr.push(80*cos(a)*cos(h),80*sin(h),80*sin(a)*cos(h))}
stars.setAttribute('position',new T.Float32BufferAttribute(arr,3))
sky.add(new T.Points(stars,new T.PointsMaterial({color:0xffeedb,size:.16,fog:false})))
let sea=new T.Mesh(new T.PlaneGeometry(250,250),new T.ShaderMaterial({uniforms:{time:{value:0}},vertexShader:'varying vec3 pos; void main(){pos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}',fragmentShader:`
varying vec3 pos; uniform float time;
void main(){vec2 p=pos.xz;float t=time;float d=length(p);float a=sin(3.*p.x+sin(p.y*13.+t)+t)*sin(p.y*14.+sin(2.*p.x+t)+t)+.3*cos(p.x*3.+p.y*11.-t);
vec3 col=mix(vec3(.028,.75,.85),vec3(.035,.15,.41),smoothstep(20.,43.,d+a));col+=.035*a;
col+=vec3(.7,.49,.38)*smoothstep(.94,1.29,a)*(1.-smoothstep(24.,58.,d));col+=.18*exp(-abs(p.x)*.3);col=mix(col,vec3(.56,.35,.64),smoothstep(33.,100.,d));gl_FragColor=vec4(col,1.);}`}))
sea.rotation.x=-Math.PI/2;sea.position.y=-.38;scene.add(sea)
cyl(land,'#edb691',0,-.4,0,radius,radius+.5,.77,72)
cyl(land,'#609b82',0,-.25,0,radius-.83,radius-.53,.48,72)
function lane(x,z,tx,tz,width=2.36,level=.002){
 const length=Math.hypot(tx-x,tz-z),n=Math.ceil(length/.51),p=group(land,x,0,z)
 p.rotation.y=Math.atan2(tx-x,tz-z)
 for(let i=0;i<n;i++)box(p,pick(['#efba94','#f3c3a5','#eab18e']),0,level,(i+.5)*length/n,width,.037,length/n-.013)
}
// Wide spokes and cross paths leave a continuous walking loop around the village.
lane(0,0,0,entry+.1,3.92)
lane(0,0,wheelX,1.62,3.2,.004)
lane(0,0,dockStart-.25,dockZ,3.55,.006)
lane(0,0,albumX,albumZ,2.96,.008)
lane(0,0,0,letterZ,3.15,.01)
lane(wheelX,1.62,cinema.entry+.35,cinema.z,3.18,.006)
lane(radius-.3,1.86,radius-.3,-2.36,3.08,.022)
lane(radius-.3,-2.36,studio.x,-4.58,3.08,.022)
lane(0,10.17,-8.5,9.6,2.45,.012)
lane(0,10.17,8.5,9.6,2.45,.014)
lane(0,7.6,giftX,giftZ,2.4,.016)
lane(-11.96,1.25,-12.9,-2.48,2.2,.01)
lane(-12,1.24,-8.5,9.6,2.22,.009)
lane(8.5,9.6,12.8,1.85,2.22,.009)
lane(-9.65,-8.26,-3.05,-8.27,2.3,.006)
lane(-3.05,-8.27,0,-8.4,2.3,.007)
lane(0,-8.4,4.52,-12.61,2.3,.007)
lane(-3.05,-8.27,-5.12,-12.93,2.3,.009)
cyl(land,'#edb397',0,.013,0,1.98,2,.043,32)
cyl(land,'#f6ca9c',0,.036,0,1.7,1.7,.018,32)
function post(x,z,h=1){cyl(land,wood,x,h*.45,z,.108,.134,h*1.3);cyl(land,gold,x,h,z,.16,.15,.08);box(land,peach,x,h+.21,z,.23,.34,.23);cyl(land,navy,x,h+.46,z,.04,.27,.19,4);ball(land,peach,x,h+.58,z,.052)}
for(let j=0;j<31;j++)box(land,pick(['#a46457','#ae7059','#c68465','#b37058']),0,-.045,entry-.18+j*.43,2*halfDeck,.17,.417)
for(let s of [-1,1]){
 bridgePosts.forEach((z,i)=>{
  post(rail*s,z)
  if(i>0)lights(land,[rail*s,.88,bridgePosts[i-1]],[rail*s,.88,z],.27,6)
 })
 for(let i=0;i<=4;i++){
   const x=dockStart+(dockEnd-dockStart)*i/4
   post(x,s*rail+dockZ,.69)
   if(i)lights(land,[x+(dockStart-dockEnd)/4,.65,s*rail+dockZ],[x,.65,s*rail+dockZ],.19,5)
 }
}
for(let i=0;i<17;i++)box(land,i%2?'#a66760':'#975357',dockStart-i*.41,.012,dockZ,.399,.14,2*halfDeck)
for(let [x,z] of edgeLights)post(x,z,.55)

const foreground=group(scene)
function palm(x,z,h){
let p=group(scene,x,0,z);p.rotation.y=random()*6
// Leave a continuous corridor under the canopy for the follow camera.
h+=2.31
for(let j=0;j<9;j++){let q=j/9;cyl(p,j%2?'#875055':'#9d5b50',q*q*.36,q*h,0,.165-.05*q,.212-.06*q,h/8,8).rotation.z=-q*.22}
for(let j=0;j<10;j++){let a=group(p,.31,h*.92,0);a.rotation.y=j*2.4
let col=pick(['#22756f','#297760','#4c9574','#55a971'])
for(let k=0;k<5;k++){let q=k*.2,dy=j%2?.87:1.3
let leaf=ball(a,col,0,dy*q-1.36*q*q,.22+q*1.85,.24+.15*sin(q*4)-q*.12,.077,.42);leaf.rotation.x=Math.atan((2.72*q-dy)/1.85)}
}
for(let i=0;i<3;i++)ball(p,'#663338',.31+cos(i*2)*.21,h*.92-.19,sin(i*2)*.21,.21)
bake(p)
}
for(let [x,z,h] of palms)palm(x,z,h)
for(let s of [-1,1]){
 lights(foreground,[4.52*s,6,15.22],[15.58*s,5.7,6.18],.95,29)
}
lights(foreground,[-4.52,6,15.22],[4.52,6,15.22],.72,28)
bake(foreground)
for(let i=0;i<172;i++){
let a=random()*tau,r=radius-.39+random()*.32,x=r*sin(a),z=r*cos(a);if(shoreGap(x,z))continue
let s=.2+random()*.32;ball(land,pick(['#307069','#1a5156','#2f8e78']),x,.18,z,s,.9*s,s)
for(let j=0;j<3;j++)ball(land,pick(['#fb4c7b','#ff906c','#ff95ae']),x+random()*.45-.22,.84*s+.12,z+random()*.42-.2,.09)
}
function hut(x,z,r,size,roof,trim,wall){
const h=group(scene,x,0,z);h.rotation.y=r;h.scale.setScalar(size)
cyl(h,wall,0,1.06,0,1.68,1.75,2.1,8)
for(let i=0;i<8;i++){let p=group(h);p.rotation.y=tau*i/8+Math.PI/8
if(i===0){
 box(p,'#5f3553',0,.91,1.68,1.06,1.82,.14)
 box(p,'#b46a4f',0,.86,1.78,.87,1.69,.1)
 box(p,peach,0,1.28,1.854,.61,.44,.054)
 ball(p,gold,.294,.76,1.86,.059)
 box(p,wood,0,.087,2,1.31,.16,.46)
 continue
}
box(p,peach,0,1.26,1.58,.94,1.17,.14);box(p,wood,0,1.26,1.68,.07,1.23,.1);box(p,wood,0,1.3,1.68,.99,.08,.1)
cyl(p,wood,.69,1,1.68,.09,.09,2.25)
}
for(let i=0;i<5;i++)cyl(h,i%2?trim:roof,0,2.23+i*.33,0,1.98-i*.46,2.34-i*.46,.53,12)
ball(h,peach,0,3.99,0,.13)
for(let j=0;j<32;j++)ball(h,peach,2.2*sin(j*tau/32),1.99,2.2*cos(j*tau/32),.068)
bake(h)
}
houses.forEach(args=>hut(...args))
const albumLine=group(land,albumX,0,albumZ)
for(let i=0;i<8;i++){let p=group(albumLine,-2.73+i*.78,1.43,0);p.rotation.z=.18*sin(i*3);box(p,white,0,0,0,.57,.66,.06);box(p,pick(['#fba993','#e971ac','#a989d4']),0,.05,.05,.48,.44,.02)}
beam(albumLine,wood,[-3.15,1.8,0],[3.15,1.8,0],.025)
for(let x of [-3.15,3.15])cyl(albumLine,wood,x,.89,0,.05,.05,1.8)
for(let x of [-1.3,1.3])cyl(land,white,x,1.34,letterZ,.09,.09,2.7)
mesh(land,new T.TorusGeometry(1.3,.09,6,36,Math.PI),pink,0,2.65,letterZ)
box(land,'#dc4d78',0,1,letterZ,1.12,.7,.6);box(land,white,0,1,letterZ+.32,.73,.43,.02);cyl(land,wood,0,.38,letterZ,.08,.08,.78)
for(let j=0;j<9;j++){let x=giftX+cos(j*tau/9)*1.15,z=giftZ+sin(j*tau/9)*1.15;cyl(land,peach,x,.18,z,.07,.07,.35)}
box(land,'#ed5272',giftX,.4,giftZ,1,.74,1);box(land,gold,giftX,.4,giftZ,.17,.8,1.02);box(land,gold,giftX,.4,giftZ,1.02,.8,.17)
for(let s of [-1,1])ring(land,peach,giftX+s*.17,.9,giftZ,.17,.042)

for(let i=0;i<92;i++){let a=random()*tau,r=radius+.7+random()*11.8,x=r*cos(a),z=r*sin(a);if(Math.abs(x)<2.3||x<-11&&Math.abs(z-2)<4.9)continue
for(let j=0;j<5;j++){let q=tau*j/5;ball(land,pink,x+.14*cos(q),-.32,z+.14*sin(q),.116,.11,.116)}
ball(land,peach,x,-.2,z,.09)}
bake(land)
const signBounds=welcomeGate({scene,group,ball,cyl,beam,bake,lights})


const wheel=group(scene,wheelX,4.72,-2.6), rotor=group(wheel),cabins=[], gates=[], bulbs=[]
const count=8, pitch=tau/count, rose='#ec4e8b', brass='#ffbc59', cream='!#fff5c9'
const platform=group(scene,wheelX,0,-.12)
for(let j=0;j<3;j++){
  box(platform,wood,0,.045+j*.09,.36-j*.25,2.7-j*.17,.09,1.41-j*.18)
  box(platform,peach,0,.078+j*.09,1.061-j*.34,2.72-j*.17,.026,.028)
}
for(let s of [-1,1]){
  for(let u of [-1,1])beam(wheel,white,[0,0,s*.42],[u*2,-4.68,s*.42],.12)
  ring(rotor,pink,0,0,s*.36,3.66,.055)
  ring(rotor,peach,0,0,s*.36,3.31,.03)
  postLamp(s)
}
function postLamp(s){
  cyl(platform,brass,1.15*s,.205,.36,.046,.068,.41)
  ball(platform,cream,1.15*s,.45,.36,.080)
}
bake(platform)
for(let i=0;i<count;i++){
  let a=i*pitch,x=3.62*sin(a),y=-3.62*cos(a)
  for(let s of [-1,1])beam(rotor,white,[0,0,s*.36],[x,y,s*.36],.035)
  beam(rotor,brass,[x,y,-.42],[x,y,.76],.075)
  let cabin=group(wheel,x,y,1.29),shell=group(cabin),accent=i%2?'#9450bf':rose
  cabins.push(cabin)
  // Open floor, padded bench and cutaway front keep the riders visible.
  box(shell,accent,0,-.822,0,1.83,.143,1.34)
  box(shell,brass,0,-.766,0,1.86,.046,1.37)
  box(shell,'#61385e',0,-.725,0,1.77,.045,1.22)
  box(shell,accent,0,-.565,-.29,1.65,.29,.64)
  box(shell,'#ffb1a3',0,-.41,-.28,1.62,.12,.69)
  box(shell,accent,0,-.225,-.58,1.75,.87,.163)
  for(let j of [-1,1]){
    box(shell,accent,j*.86,-.44,0,.116,.65,1.22)
    box(shell,brass,j*.86,-.102,0,.13,.04,1.25)
    for(let z of [-.54,.43]){
      cyl(shell,brass,j*.851,.433,z,.03,.035,1.16)
      ball(shell,cream,j*.851,-.074,z,.061)
    }
  }
  cyl(shell,accent,0,1.067,0,.51,1.075,.23,16).scale.z*=.81
  cyl(shell,peach,0,.954,0,1.08,1.08,.04,16).scale.z*=.81
  ball(shell,brass,0,1.189,0,.129,.09,.129)
  for(let j=0;j<13;j++)ball(shell,cream,1.005*cos(j*Math.PI/12),.913,.819*sin(j*Math.PI/12),.041)
  for(let j=-4;j<=4;j++)ball(shell,peach,j*.197,-.832,.682,.026)
  bake(shell)
  const gate=group(cabin,0,-.685,.58)
  for(let j of [-1,1])cyl(gate,brass,.79*j,.235,0,.024,.024,.47)
  beam(gate,brass,[-.79,.468,0],[.79,.468,0],.024)
  for(let j of [-1,1])ball(gate,pink,j*.04,.468,0,.061,.099,.045).rotation.z=-.62*j
  gates.push(gate)
}
for(let i=0;i<72;i++){
  let a=i*tau/72
  ball(rotor,peach,3.66*sin(a),3.66*cos(a),.44,.056)
  if(i%3===0)bulbs.push(ball(rotor,cream,3.66*sin(a),3.66*cos(a),.48,.079))
}
bulbs.forEach(b=>rotor.remove(b));bake(rotor);rotor.add(...bulbs)
function heart(g,x,y,z,s){let h=group(g,x,y,z)
for(let k of [-1,1])ball(h,pink,.18*k,0,0,.25,.43,.21).rotation.z=-k*.65
h.scale.setScalar(s);return h}
const marquee=pavilion({scene,group,box,ball,cyl,beam,ring,bake,lights,heart})
const hub=heart(wheel,0,0,.76,1.7)
const kissHeart=heart(scene,0,0,0,.1)
kissHeart.visible=false
const floating=Array.from({length:6},()=>heart(scene,0,0,0,.1))

const boat=group(scene,boatX,0,boatZ)
boat.scale.setScalar(yachtScale)
const rampPitch=Math.asin((.439-.085/yachtScale)/1.17)
const hull=group(boat)
cyl(hull,white,0,-.12,0,1.65,1.13,.97,24).scale.z*=2.2
cyl(hull,'#224880',0,-.115,0,1.453,1.405,.093,24).scale.z*=2.2
box(hull,white,0,.31,0,2.78,.18,4.1)
for(let j=0;j<16;j++)box(hull,j%2?'#b77755':'#bb825c',0,.416,-1.93+j*.258,2.7,.04,.247)
box(hull,white,0,.824,1.21,2.08,.75,1.29)
box(hull,'#345080',0,1.32,1.21,1.97,.45,1.254)
box(hull,white,0,1.599,1.21,2.24,.16,1.55)
cyl(hull,white,0,2,1.46,.026,.042,.84)
ball(hull,peach,0,2.45,1.46,.094)
for(let s of [-1,1]){
 for(let j of [-2,.28,1.14,2])cyl(hull,gold,s*1.31,.777,j,.029,.032,.7)
 beam(hull,peach,[1.31*s,1.12,.28],[1.31*s,1.12,2],.032)
 if(s<0){
  for(const k of [-1,1]){
   const z=-.84+k*.79
   beam(hull,peach,[-1.31,1.12,z],[-1.31,1.12,k<0?-2:.28],.032)
   cyl(hull,gold,-1.31,.777,z,.029,.032,.7)
   ball(hull,peach,-1.31,1.14,z,.055)
  }
 }
 for(let j of [.83,1.62])box(hull,white,s*1.019,1.34,j,.065,.43,.049)
 ring(hull,'#ff6554',s*1.048,.862,1.22,.229,.055).rotation.y=Math.PI/2
}
for(let j of [-1,0,1])box(hull,white,j*.88,1.31,.578,.066,.53,.055)
beam(hull,peach,[-1.31,1.12,-2],[1.31,1.12,-2],.032)
lights(hull,[-1.06,1.704,.48],[1.06,1.704,.48],.172,9)
// Teak foredeck trim, portlights and a cushioned stern bench.
for(const side of [-1,1]){
 for(const z of [-1.35,-.74,-.13]){
  const x=side*1.57*Math.sqrt(1-(z/3.51)**2)
  const port=group(hull,x,.242,z)
  port.rotation.y=side*Math.PI/2-Math.atan2(z*.21,Math.abs(x))*side
  port.rotation.x=-.06
  ball(port,'#203961',0,0,.028,.105,.09,.054)
  ring(port,brass,0,0,.056,.095,.014)
 }
 beam(hull,brass,[side*1.29,.455,-1.92],[side*1.29,.455,.38],.017)
}
box(hull,wood,0,.49,2.39,1.65,.23,.49)
box(hull,'#f3c3a5',0,.65,2.39,1.71,.11,.52)
box(hull,'#fff1d5',0,.77,2.62,1.76,.39,.122)
for(let i=-2;i<=2;i++)box(hull,'#de9e7c',i*.311,.655,2.38,.021,.113,.503)
// The port-side loveseat faces the island as the yacht circles it.
const seatX=-.948, seatZ=-.84, cushion=.439+.36/yachtScale
box(hull,wood,-1.09,.52,seatZ,.43,.18,1.55)
box(hull,'#cd4978',-1.28,.645,seatZ,.105,.427,1.59)
box(hull,peach,-1.336,.853,seatZ,.023,.027,1.58)
for(const k of [-1,1]){
 box(hull,'#ffb5bf',-1.073,cushion-.052,seatZ+k*.353,.403,.104,.697)
 box(hull,'#f984a0',-1.2,.747,seatZ+k*.353,.09,.219,.697)
 box(hull,'#cb5375',-1.052,.647,seatZ+k*.747,.493,.408,.104)
 box(hull,'#ffbdc3',-1.052,.854,seatZ+k*.747,.503,.065,.117)
}
lights(hull,[-1.35,.838,seatZ-.74],[-1.35,.838,seatZ+.74],.103,11,.54)
bake(hull)
const gangway=group(boat,1.32,.439,-.84)
box(gangway,wood,.55,-.04,0,1.21,.077,1.99)
for(let i=0;i<7;i++)box(gangway,gold,.11+i*.153,.005,0,.038,.018,1.97)
const gate=group(boat,1.31,1.12,-2)
beam(gate,peach,[0,0,0],[0,0,2.28],.033)
const wake=Array.from({length:24},(_,i)=>ball(boat,i%2?'!#90ffff':'!#c8faff',0,0,0,.12))
const boatFlag=group(boat,0,2.31,1.46)
box(boatFlag,'#f25888',0,0,.253,.024,.27,.506)
function boardingEye(){
 const zoom=Math.max(1,.64/cam.aspect)
 return V(boatX+2.65-6.15*zoom,6.1,dockZ-5.56*zoom)
}
function sail(){
 const entryPhase=smooth(tour,.08,2.25),turn=smooth(tour,2.12,3.04)
 const sit=smooth(tour,2.92,3.72)
 const moving=smooth(tour,2.35,4.9)
 const elapsed=Math.max(0,tour-2.42)
 const a=.114*elapsed* smooth(elapsed,0,2.6)
 const orbit=-boatX+(radius+17+6*(.5-.5*cos(a))**5+boatX)*smooth(elapsed,0,5.5)
 boat.position.set(-orbit*cos(a),.059*sin(t*1.97)*moving,boatZ-orbit*sin(a))
 boat.rotation.set(.023*sin(1.8*t)*moving,-a+.34*sin(Math.PI*smooth(elapsed,0,4.9)),.029*sin(1.4*t)*moving,'YXZ')
 boatFlag.rotation.y=.29*sin(7*t)
 gangway.rotation.z=-rampPitch-.95*smooth(tour,1.95,2.44)
 gangway.visible=tour<2.4
 gate.scale.z=.001+.999*smooth(tour,1.83,2.42)
 const lx=(dockEnd+1.57-boatX)/yachtScale*(1-entryPhase)-.54*entryPhase+(seatX+.54)*smooth(tour,2.89,3.68)
 const floor=T.MathUtils.clamp(.439-(lx-1.32)*Math.tan(rampPitch),.085/yachtScale,.439)
 const stride=(1-smooth(tour,1.86,2.25))+.29*sin(turn*Math.PI)
 const drop=sit*(cushion-.439-.365/yachtScale)
 people.position.set(lx,floor+drop+Math.abs(sin(step))*.039*stride/yachtScale,seatZ)
 people.rotation.y=Math.PI*(.5-turn)
 animateActors(sit,stride,7.6)
 for(const {head,sign,top} of actors){
   const glance=(.5+.5*cos((tour-9)*.67))**7
   head.rotation.y+=sign*.43*sit*glance
   head.rotation.x+=sit*(.3-.16*glance)
   head.rotation.z+=sign*sit*.056
   top.rotation.x-=sit*.076
 }
 for(let i=0;i<wake.length;i++){
   let f=(elapsed*.53+(i>>1)/12)%1,k=i%2?1:-1
   let size=moving*Math.sin(f*Math.PI)
   wake[i].position.set(k*(1.24+f*.92),(-.308-boat.position.y)/yachtScale,.46+f*5.3)
   wake[i].scale.set(.18*size,.042*size,.53*size)
 }
 // Frame the couple against the skyline. Keep the horizon below the lettering.
 const dist=(wide?7.35:3.24)*Math.max(1,.44/cam.aspect)
 const height=wide?2.78:1.79
 const pan=smooth(tour,1.55,4.72)
 const focus=V(boatX+2.65,1.21,dockZ)
 const close=boat.localToWorld(V(seatX,height+.024*dist,seatZ))
 const camera=boat.localToWorld(V(seatX-dist,height,seatZ+.16*sin(.29*tour)))
 camera.lerp(boardingEye(),1-pan)
 camera.z-=Math.sin(Math.PI*pan)*2.1
 close.lerp(focus,1-pan)
 return {aim:close,eye:camera}
}

const people=group(scene), actors=[]
function person(girl){
 const sign=girl?1:-1,body=group(people,sign*.424,0,0),skin='#f1ac86',cloth=girl?'#ff7eaf':'#9d9ce6',hair=girl?'#602e3a':'#321e33'
 const top=group(body,0,.48,0),head=group(top,0,.75,0),arms=[],legs=[],eyes=[]
 const coat=group(top)
 ball(coat,cloth,0,.216,0,.282,.355,.224)
 if(girl)cyl(coat,cloth,0,.065,0,.21,.347,.295,18)
 else {
  ball(coat,'#8581bd',0,.425,.1,.318,.155,.18)
  for(let s of [-1,1])cyl(coat,white,s*.072,.274,-.21,.009,.009,.146)
 }
 bake(coat)
 for(let s of [-1,1]){
   let arm=group(top,s*.232,.332,0),forearm=group(arm,0,-.19,0)
   ball(arm,cloth,0,-.091,0,.1,.156,.098)
   ball(forearm,cloth,0,-.076,0,.086,.139,.086)
   ball(forearm,skin,0,-.208,0,.081,.089,.081)
   arms.push({arm,forearm,s})
   let hip=group(body,s*.125,.483,0),knee=group(hip,0,-.233,0),pants=girl?skin:'#413454'
   ball(hip,girl?cloth:pants,0,-.108,0,.11,.164,.112)
   ball(knee,pants,0,-.08,0,.087,.169,.088)
   ball(knee,white,0,-.17,-.039,.109,.083,.16)
   ball(knee,girl?'#f18ab0':'#796ccd',0,-.215,-.05,.11,.036,.152)
   legs.push({hip,knee,s})
 }
 const face=group(head),smile=group(head),lids=group(head)
 lids.visible=false
 for(const side of [-1,1]){
   // Closed, smiling eyelids follow the curvature of each cheek.
   const lid=group(lids,side*.151,-.011,-.373)
   lid.rotation.y=-side*.39
   for(let k=0;k<6;k++){
     const point=j=>[(j-3)*.018,.021*(1-((j-3)/3)**2),0]
     beam(lid,'#391c39',point(k),point(k+1),.0095)
   }
 }
 bake(lids)
 ball(face,skin,0,.02,0,.402,.413,.395)
 ball(face,hair,0,.145,.082,.44,.448,.423)
 for(let s of [-1,1]){
   const eye=group(head,s*.151,-.011,-.359)
   ball(eye,'#271735',0,0,0,.04,.063,.028)
   ball(eye,'!#ffffff',-.012,.021,-.024,.014)
   eyes.push(eye)
   ball(face,'#f77f87',s*.21,-.082,-.318,.064,.03,.02)
   ball(face,skin,s*.395,-.01,0,.072,.091,.065)
   ball(face,hair,s*.149,.09,-.348,.06,.014,.013).rotation.z=s*.11
   beam(smile,'#8b3341',[0,-.131,-.371],[s*.046,-.108,-.375],.011)
   if(girl)ball(face,peach,s*.403,-.077,-.041,.028)
 }
 for(let j=0;j<11;j++){let a=tau*j/11;ball(face,hair,.3*cos(a),.332+sin(3*a)*.041,.27*sin(a),.175,.212,.162).rotation.z=-.46}
 if(girl){
  for(let i=0;i<9;i++){let a=i*.37+.05
   let b=ball(face,hair,.338*cos(a),-.15,.33*sin(a)+.05,.116,.494+.05*sin(i),.139);b.rotation.z=.124*cos(a)}
  for(let s of [-1,1])ball(face,'#ff6197',s*.14,.19,.49,.175,.145,.077).rotation.z=s*.31
  ball(face,'#ffb3cd',0,.19,.546,.075)
  let bow=group(face,.32,.33,-.263);bow.rotation.z=-.48
  for(let s of [-1,1])ball(bow,'#ff508d',s*.081,0,0,.097,.088,.057).rotation.z=s*.24
  ball(bow,'#ffc5ca',0,0,-.05,.052)
 }else{
  for(let i=-2;i<3;i++)ball(face,hair,i*.107,.264+.03*i,-.295,.11,.131,.112).rotation.z=.58
 }
 bake(face)
 actors.push({sign,body,head,top,arms,legs,eyes,smile,lids})
}
person(false);person(true)
const lips=group(actors[0].head,0,-.113,-.393)
ball(lips,'#c74a65',0,.014,0,.043,.023,.032)
ball(lips,'#de6378',0,-.013,0,.039,.018,.029)
lips.visible=false
const smooth=(t,a,b)=>T.MathUtils.smoothstep(t,a,b)
function animateActors(sit,walking,phase,quiet=0){
 const lookAtEachOther=sit*smooth(phase,2,2.9)*(1-smooth(phase,5.4,6.4))
 for(let {sign,body,head,top,arms,legs,eyes} of actors){
   let waveTime=(phase+(sign===1?0:5))%10
   const wave=(1-quiet)*sit*smooth(waveTime,.05,.5)*(1-smooth(waveTime,1.8,2.27))
   body.position.x=sign*(.424+.011*sit)
   body.position.y=sign===1?.025*sit:0
   body.scale.setScalar(sign===1?.944:1)
   top.rotation.x=.028*sin(t*2.6+sign)+.04*sit
   top.rotation.z=.017*sin(2*t+sign)+.027*sign*lookAtEachOther
   head.rotation.y=sign*(.06+.46*lookAtEachOther)+.052*sin(1.53*t+sign)
   head.rotation.z=sign*(.02+.095*lookAtEachOther)+.032*sin(2.3*t+sign)
   head.rotation.x=.04*sin(2*t+sign)-.072*sit
   let blink=(t+sign*.86)%3.64
   eyes.forEach(e=>e.scale.y=1-.93*Math.max(0,1-Math.abs(blink-1.1)/.093))
   for(let {hip,knee,s} of legs){
      let kick=sin(3.2*t+sign*1.8+s*.46)
      hip.rotation.x=walking*s*sin(step)*.62*(1-sit)+sit*(1.43+.045*kick)
      knee.rotation.x=sit*(-1.33+.27*kick)-walking*.25*(1+cos(step)*s)*(1-sit)
   }
   for(let {arm,forearm,s} of arms){
      const outside=s===sign
      arm.rotation.z=s*(outside?.18+wave*1.53:.52)
      forearm.rotation.z=outside?s*wave*(1.06+.39*sin(11*t)):0
      arm.rotation.x=(outside?-.4*walking*sin(step)*s:0)+sit*(outside?.35:.32)
      forearm.rotation.x=.08+sit*(outside?.63:.55)
   }
 }
}

// Each resident has a different gesture, haircut, and outfit.
const neighbors=locals.map(([x,z,shirt,hair,act],i)=>{
 const base=group(scene,x,.045,z),torso=group(base),head=group(torso,0,.977,0),parts=group(head)
 const skin=['#edb48e','#a9674a','#ce8a65'][i%3]
 const sleeves=[]
 ball(torso,shirt,0,.535,0,.237,.294,.194)
 cyl(torso,shirt,0,.449,0,.193,.237,.19)
 for(let side of [-1,1]){
   cyl(base,navy,side*.1,.208,0,.071,.075,.294)
   ball(base,white,side*.1,.073,.024,.094,.068,.129)
   let sleeve=group(torso,side*.196,.687,0)
   ball(sleeve,shirt,0,-.129,0,.081,.172,.082)
   ball(sleeve,skin,0,-.291,0,.069,.078,.071)
   sleeves.push(sleeve)
 }
 ball(parts,skin,0,0,0,.327,.315,.322)
 ball(parts,hair,0,.094,-.059,.35,.317,.322)
 for(let k=0;k<6;k++){
   let a=k*Math.PI/3
   ball(parts,hair,.214*cos(a),.229+.043*cos(a+i),.19*sin(a),.145,.153,.142)
 }
 for(let side of [-1,1]){
   ball(parts,navy,side*.117,-.027,.297,.028,.047,.021)
   ball(parts,'!#ffffff',side*.117-.006,-.013,.317,.008)
   ball(parts,'#f47989',side*.166,-.08,.264,.042,.021,.013)
   beam(parts,'#852e40',[0,-.108,.302],[side*.033,-.09,.309],.01)
   if(i%2)ball(parts,hair,side*.289,.218,-.052,.119)
 }
 if(i%2===0){
   cyl(parts,shirt,0,.243,0,.264,.354,.113)
   ball(parts,shirt,0,.195,.28,.249,.029,.162)
 }else ball(parts,peach,-.245,.189,.216,.069)
 bake(parts)
 let balloon
 if(act==='balloon'){
   balloon=group(torso,.515,.88,0)
   beam(balloon,cream,[0,0,0],[0,.948,0],.008)
   ball(balloon,i===1?'#ff4985':'#908bff',0,1.18,0,.239,.307,.244)
   ball(balloon,cream,-.096,1.288,.196,.042,.061,.025)
   cyl(balloon,rose,0,.884,0,.014,.06,.069)
 }
 const shade=ball(base,'#414358',0,.003,0,.348,.012,.215)
 return {base,torso,head,sleeves,balloon,act,x,z}
})
function animateNeighbors(){
 neighbors.forEach(({base,torso,head,sleeves,balloon,act,x,z},i)=>{
   const f=t*2.8+i*1.7,d=Math.hypot(pos.x-x,pos.z-z)
   const hello=!ride&&d<4.35
   let turn=hello?Math.atan2(pos.x-x,pos.z-z):Math.atan2(-x*.39,5-z)
   base.rotation.y+=.1*Math.atan2(sin(turn-base.rotation.y),cos(turn-base.rotation.y))
   head.rotation.y=.18*sin(f*.58)
   head.rotation.z=.08*cos(f*.76)
   torso.position.y=.013+.016*sin(f)
   torso.rotation.z=.026*sin(f)
   sleeves[0].rotation.z=-.31
   sleeves[1].rotation.z=.31
   if(balloon){balloon.rotation.z=sin(f*.59)*.113;sleeves[1].rotation.z=1.96}
   if(act==='dance'){
     torso.rotation.z=.127*cos(f*1.45)
     torso.position.y=.09*Math.abs(sin(f*1.45))
     sleeves[1].rotation.z=1.63+.77*cos(f*1.45)
     sleeves[0].rotation.z=-1.63+.77*cos(f*1.45)
   }
   if(hello||act==='wave')sleeves[0].rotation.z=-2.37+.41*cos(f*2.35)
 })
}


const shadow=ball(scene,'#20183b',0,.053,0,.96,.009,.38)
shadow.material=new T.MeshBasicMaterial({color:0x341130,transparent:true,opacity:.35})
const loc=heartsAt
let hearts=loc.map(([x,z])=>heart(scene,x,1,z,.71))
let light=new T.PointLight(0xffac81,13,7);scene.add(light)
let pos=V(0,.05,spawnZ),angle=0,t=0,step=0,spin=0,ride='',tour=0,yaw=0,drag=null
let look=V(0,1,10)
const follow={angle:0,arm:6}

const studioRig=danceStudio({scene,group,box,ball,cyl,beam,ring,heart,bake,actors,people,animateActors,cam})
const bunny=messenger({scene,group,ball,beam,cyl,bake,actors,people,shadow,cam})
let delivered=false,origin=V(),arrivalAngle=0,shown=false
let boarded=0,spinStart=0,lockAngle=0,wide=false
function detach(){
 canvas.setAttribute('aria-label','Island bridge with a welcome sign reading cutie poooo')
 studioRig.reset()
 cam.fov=cam.aspect<1?66:57
 cam.updateProjectionMatrix()
 bunny.reset()
 scene.add(people)
 people.scale.setScalar(1);people.rotation.set(0,0,0)
 people.position.copy(pos)
 gates.forEach(g=>g.rotation.x=0)
 floating.forEach(h=>h.visible=false)
 clearKiss()
}
function home(){delivered=false;follow.angle=0;follow.arm=6;pos.set(0,.05,spawnZ);yaw=0;angle=0;cam.position.set(0,2.61,spawnZ+4.45);look.set(0,1.12,entry+4.05);ride='';detach()}
function stop(){
 follow.angle=yaw=angle=ride==='boat'?-Math.PI/2:0;follow.arm=6
 if(ride==='ride'){pos.set(wheelX,.05,1.55)}
 if(ride==='dance')pos.set(studio.exitX,.05,studio.exitZ)
 if(ride==='boat')pos.set(dockEnd+2.13,.087,dockZ)
 ride='';detach();boat.position.set(boatX,0,boatZ);boat.rotation.set(0,0,0);gate.scale.z=.001;gangway.visible=true;gangway.rotation.z=-rampPitch;wake.forEach(o=>o.visible=false)
 cam.position.copy(pos).add(V(5.2*sin(yaw),3,5.2*cos(yaw)));look.copy(pos).add(V(-sin(yaw),.8,-cos(yaw)))
}
function startDelivery(byMap){
 if(byMap){
  pos.set(0,.05,entry-.42);stop()
  cam.position.set(0,3.75,entry+4.52);look.set(0,1.2,entry-2.22)
 }
 origin.copy(pos)
 arrivalAngle=Math.atan2(sin(angle),cos(angle))
 delivered=true;shown=false;ride='balloon';tour=0;drag=null
 pos.set(meeting[0],.05,meeting[1])
}
function startRide(m){
 ride=m;tour=0;wide=false
 canvas.setAttribute('aria-label',m==='boat'?'Moonlight cruise with a seat for two overlooking the island':'Island adventure')
 if(m==='boat'){
   boat.add(people);people.scale.setScalar(1/yachtScale);step=0;wake.forEach(o=>o.visible=true)
   cam.position.copy(boardingEye())
   look.set(boatX+2.65,1.21,dockZ)
 }
 if(m==='ride'){
   spinStart=spin;lockAngle=Math.round(spin/pitch)*pitch
   boarded=(((-Math.round(spin/pitch))%count)+count)%count
   // The two avatars inherit the gondola transform, including its sway.
   cabins[boarded].add(people)
   step=0
 }
}
function movieMotion(){
 const sit=smooth(tour,.1,1.08)
 people.rotation.y=-Math.PI/2
 people.position.set(cinema.x-cinema.depth+.42*(1-sit),.05-.041*sit,cinema.z)
 animateActors(sit,0,7.62)
 for(const {head,sign} of actors){
   head.rotation.y+=sign*.41*sit*(.5+.5*cos(.73*tour))**6
   head.rotation.z+=sign*.087*sit
   head.rotation.x=.13*sit+.024*sin(t*1.45)
 }
 const {distance,fov,offset,height}=cinemaCamera(cam.aspect)
 cam.fov=fov;cam.updateProjectionMatrix()
 cam.projectionMatrix.elements[9]=offset
 cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()
 return {eye:V(cinema.x-distance,height,cinema.z),aim:V(cinema.x,height,cinema.z)}
}
function visit(i){let [x,z]=arrivals[i];pos.set(x,.05,z);stop()}
function cameraView(){wide=!wide;return wide}
const rideSpeed=.266
function wheelMotion(dt){
 const riding=ride==='ride'
 if(!riding)spin+=dt*.131
 else if(tour<.6)spin=spinStart+(lockAngle-spinStart)*smooth(tour,0,.6)
 else spin+=dt*rideSpeed*smooth(tour,2.32,3.82)
 rotor.rotation.z=spin
 cabins.forEach((c,i)=>{
   let a=i*pitch+spin
   c.position.set(3.62*sin(a),-3.62*cos(a),1.29)
   const swing=riding&&i===boarded?smooth(tour,2.31,3.91):1
   c.rotation.z=swing*(.033*sin(t*1.92+i)+.029*sin(a))
   c.rotation.x=.012*cos(t*1.37+i)*swing
   gates[i].rotation.x=riding&&i===boarded?1.48*(1-smooth(tour,1.9,2.33)):0
 })
 hub.scale.setScalar(1.68+.1*Math.sin(3.15*t))
 bulbs.forEach((b,i)=>b.scale.setScalar(.061+.042*(.5+.5*cos(t*5-i*1.0472))))
}
function clearKiss(){
 kissHeart.visible=lips.visible=false
 for(const {smile,lids,eyes} of actors){
   smile.visible=true
   lids.visible=false
   for(const eye of eyes)eye.visible=true
 }
}
// Signed time relative to the occupied cabin reaching twelve o'clock.
// Use its actual angle so frame rate, boarding time and later laps all agree.
function peakTime(){
 const a=spin+boarded*pitch
 return Math.atan2(-sin(a),-cos(a))/rideSpeed
}
// Tilt the chin in the plane of the cabin, independent of the head turn.
const hisKiss=new T.Quaternion().setFromEuler(new T.Euler(0,-1.47,.25,'ZXY'))
const herKiss=new T.Quaternion().setFromEuler(new T.Euler(-.075,.235,.15))
function cheekKiss(center,at,attention){
 const lean=smooth(at,-1.66,-.58)*(1-smooth(at,.67,1.77))
 const close=smooth(at,-1.09,-.52)*(1-smooth(at,.73,1.24))
 const mix=T.MathUtils.lerp
 for(const {sign,head,top,eyes,lids} of actors){
   const boy=sign<0
   // He leans towards her cheek while she tilts her face to meet him.
   top.rotation.x=mix(top.rotation.x,boy?-.18:.064,lean)
   top.rotation.z=mix(top.rotation.z,boy?-.226:-.009,lean)
   head.rotation.y=mix(head.rotation.y,boy?-.63:.48,attention)
   head.quaternion.slerp(boy?hisKiss:herKiss,lean)
   lids.visible=close>.8
   for(const eye of eyes){
     eye.visible=!lids.visible
     eye.scale.y*=1-close
   }
 }
 lips.visible=close>.12
 lips.scale.setScalar(close)
 actors[0].smile.visible=!lips.visible
 const rise=(at+.55)/2.12
 kissHeart.visible=rise>0&&rise<1
 if(kissHeart.visible){
   kissHeart.position.copy(center).add(V(-.114+.044*sin(6*rise),.615+.51*rise,.93))
   kissHeart.rotation.z=.14*sin(8*rise)
   kissHeart.scale.setScalar(.28*smooth(rise,0,.19)*(1-smooth(rise,.64,1)))
 }
}
function rideMotion(){
 const cabin=cabins[boarded],center=wheel.position.clone().add(cabin.position)
 const board=smooth(tour,.5,1.57),sit=smooth(tour,1.43,2.13),turn=smooth(tour,1.06,1.76)
 const walking=1-smooth(tour,1.32,1.61)
 const s=1-.16*board
 const jump=.125*sin(Math.PI*board)
 // Walk from the boarding steps onto the deck, turn, then bend both knees.
 const x=(wheel.position.x-center.x)*(1-board)
 let y=(.064-center.y)*(1-board)+(-.70)*board+jump-.048*sit
 people.scale.setScalar(s)
 people.position.set(x,y,2.55-2.61*board+.008*sin(t*2)*sit)
 people.rotation.y=Math.PI*turn
 const phase=Math.max(0,tour-2)%10
 const at=peakTime(),attention=1-smooth(Math.abs(at),1.52,2.52)
 animateActors(sit,walking,phase,attention)
 cheekKiss(center,at,attention)
 let focus=center.clone().add(V(0,.085+.085*attention,0))
 let arrive=smooth(tour,.28,2.48)
 focus.lerp(V(wheelX,1.03,.28),1-arrive)
 let azimuth=.27*sin(tour*.56)+.28*(1-arrive)
 let distance=2.82+.23*cos(tour*.64)
 let zoom=Math.min(cam.aspect,1)
 distance=T.MathUtils.lerp(Math.max(distance,1.97/zoom),Math.max(2.16,1.57/zoom),attention)
 azimuth=T.MathUtils.lerp(azimuth,-.23,attention)
 let mid=Math.max(4.3,2.7/zoom)
 distance=mid*(1-arrive)+distance*arrive
 let eye=focus.clone().add(V(sin(azimuth)*distance,.21+.165*sin(tour*.53)+1.01*(1-arrive),cos(azimuth)*distance))
 if(wide){
   focus.copy(wheel.position).add(V(0,.12,1.29))
   eye=focus.clone().add(V(-.76+.45*sin(tour*.32),Math.max(7.95,7.5/zoom-4),Math.max(12.55,8.58/zoom)))
 }
 floating.forEach((h,i)=>{
   let f=((tour-2.17-i*.55)%3.3)/3.3
   h.visible=tour>2.17+i*.55&&f>0
   if(!h.visible)return
   let side=i%2?1:-1
   h.position.copy(center).add(V(side*(.72+.48*f+.13*sin(f*5+i)),.18+f*1.33,.78))
   h.scale.setScalar(.18*sin(f*Math.PI));h.rotation.z=.19*sin(4*f+i)
 })
 return {aim:focus,eye}
}

const cn=renderer.domElement
let pressX,pressY
cn.onpointerup=e=>{
 if(ride||Math.hypot(e.clientX-pressX,e.clientY-pressY)>7)return
 const ray=new T.Raycaster()
 ray.setFromCamera(new T.Vector2(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight),cam)
 if(ray.intersectObject(bunny.root,true).length||ray.intersectObject(bunny.balloon,true).length)onBunnyTap()
 else if(ray.intersectObject(hull,true).length)onBoatTap()
}
cn.onpointerdown=e=>{pressX=e.clientX;pressY=e.clientY;drag=e.clientX;cn.setPointerCapture(e.pointerId)}
cn.onpointermove=e=>{if(drag!==null&&!ride){yaw-=(e.clientX-drag)*.006;drag=e.clientX}}
cn.onlostpointercapture=()=>drag=null
function update(dt,dx,dz,found,danceTime=0){
studioRig.lights(ride==='dance'?danceTime:t,ride==='dance')
t+=dt;tour+=dt;wheelMotion(dt);marquee(t)
if(ride)step+=dt*10
animateNeighbors()
sea.material.uniforms.time.value=t
sky.material.uniforms.moonDrop.value=ride==='boat'?.142*smooth(tour,1.5,4.25):0
let autoBoard=-1,aim,eye,near=-1,note=-1,velocity=0,popAt=null
const previous=pos.z
const delivery=ride==='balloon'
if(!delivery)bunny.update(t,null)
if(!ride){
let len=Math.hypot(dx,dz)
if(len>.04){
let x=dx*cos(yaw)+dz*sin(yaw),z=dz*cos(yaw)-dx*sin(yaw)
velocity=dt*(pos.z>entry?3.64:4.35)/Math.max(1,len)
if(!walk(pos,x*velocity,z*velocity))velocity=0
let goal=Math.atan2(-x,-z);angle+=Math.atan2(sin(goal-angle),cos(goal-angle))*Math.min(dt*13,1);step+=dt*11
}

autoBoard=boarding(pos.x,pos.z)
pos.y=pos.x<dockStart?.087:.05
people.position.copy(pos);people.rotation.y=angle
const frame=followCamera(follow,pos,yaw,cam.aspect,dt)
eye=pos.clone().add(V(frame.dx,frame.height,frame.dz))
aim=pos.clone().add(V(frame.leadX,frame.aimY,frame.leadZ))
shadow.position.set(pos.x,pos.y+.005,pos.z)
let best=reach
spots.forEach(([, ,x,z],i)=>{
 if(i===6)return // The dance floor starts on entry without an action prompt.
 const d=Math.hypot(pos.x-x,pos.z-z)
 if(d<best){best=d;near=i}
})
loc.forEach(([x,z],i)=>{if(!found.includes(i)&&Math.hypot(pos.x-x,pos.z-z)<1.22)note=i})
}else if(delivery){
 animateActors(0,tour<1.06?Math.sin(Math.PI*tour/1.06):0,0)
 const frame=bunny.update(t,tour,origin,arrivalAngle)
 aim=frame.aim;eye=frame.eye
}else if(ride==='dance'){
 const frame=studioRig.pose(danceTime,wide);eye=frame.eye;aim=frame.aim
}else if(ride==='cinema'){
 const frame=movieMotion();eye=frame.eye;aim=frame.aim
}else if(ride==='ride'){
let frame=rideMotion();aim=frame.aim;eye=frame.eye
}else{
let frame=sail();aim=frame.aim;eye=frame.eye
}
if(!ride){
  animateActors(0,velocity?1:0,0)
  people.position.y+=velocity?Math.abs(sin(step))*.042:sin(t*2.45)*.009
}
shadow.rotation.y=people.rotation.y
shadow.visible=!ride||delivery
hearts.forEach((p,i)=>{p.visible=!found.includes(i);p.position.y=1.31+.14*sin(t*2+i);p.rotation.y=sin(t*1.46)})
people.getWorldPosition(light.position);light.position.add(V(1,2.9,1.3))
// The walking arm already smooths rotation and extension. Interpolating
// its world position again would cut through corners when turning.
const f=ride==='cinema'?1:ride?1-Math.exp(-dt*(ride==='ride'?10:6.9)):1
cam.position.lerp(eye,f);look.lerp(aim,f);cam.lookAt(look);sky.position.copy(cam.position)
renderer.render(scene,cam)
if(delivery&&!shown&&tour>=popTime){
 shown=true
 const burst=bunny.balloon.position.clone().project(cam)
 popAt={x:(burst.x+1)/2,y:(1-burst.y)/2}
}
const sign=ride?null:signBounds(cam)
let points=ride?[]:[...spots.map(([, ,x,z],i)=>[x,z,[4,2.35,2.42,3.3,1.71,2.27,2.36][i]]),...loc.map(([x,z])=>[x,z,1.92])].map(([x,z,h],i)=>{
let v=V(x,h,z).project(cam),show=v.z<1&&v.z>0&&i!==near&&(i<spots.length||Math.hypot(pos.x-x,pos.z-z)<6)
const px=(v.x+1)*innerWidth/2,py=(1-v.y)*innerHeight/2
if(i===6&&Math.hypot(pos.x-x,pos.z-z)<reach)show=false
const margin=i<spots.length?96:25
if(sign&&px>sign.left-margin&&px<sign.right+margin&&py>sign.top-12&&py<sign.bottom+53)show=false
return [px,py,show]})
return {near,points,heart:note,autoBoard,popAt,cruiseTime:ride==='boat'?tour:0,
  approach:!ride&&!delivered&&crossesBridge(previous,pos.z),
  nearBunny:!ride&&Math.hypot(pos.x-bunnySpot[0],pos.z-bunnySpot[1])<reach}
}
home();return {update,resize,stop,home,startDelivery,ride:startRide,visit,cameraView,twirl:studioRig.twirl}
}
