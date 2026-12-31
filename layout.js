// Positions are in world units. Keep the actors and attractions at human scale.
export const radius=20.5,halfDeck=2.31,rail=2.23,entry=radius-.75,dockStart=1.15-radius,dockEnd=dockStart-6.56,dockZ=2
export const yachtScale=1.65,boatX=dockEnd-2.39*yachtScale,boatZ=dockZ+.84*yachtScale
export const wheelX=8.5,letterZ=-10.5,albumX=-6,albumZ=-4.65,giftX=4.45,giftZ=5.15
export const spawnZ=entry+7.75
export const houses=[
 [-10.85,-9.65,.68,1,'#c24870','#a73466','#a45954'],
 [-4.38,-14.39,-.4,.88,'#8463c8','#6349a1','#c07d61'],
 [-14.52,-3.15,1.08,.86,'#27a298','#207a82','#b46b4c'],
 [5.16,-14.32,-.35,.86,'#fb8b64','#cb5255','#b66b58'],
 [-9.68,10.85,2.38,.86,'#e5765e','#bd4958','#ad6e58'],
 [9.68,10.85,-2.34,.91,'#6076cf','#49438c','#b87663']
]
export const palms=[[-4.52,15.22,4.4],[4.52,15.22,4.7],[-15.58,6.18,4],[-15.54,-9.4,5],[15.58,6.18,4.2],[11.55,-10.76,4.8],[.32,-17.21,4.4],[16.42,-6.84,4.9]]
export const locals=[
 [-4.2,7.12,'#ff9651','#563346','wave'],
 [8.49,4.76,'#55c5ca','#30203b','balloon'],
 [-10.7,-.88,'#f77cb0','#a3433b','dance'],
 [-6.48,-9.12,'#b995ff','#332b4d','wave'],
 [-8.3,4.46,'#6d91ef','#572b36','balloon'],
 [6.37,-8.15,'#e3a243','#753141','dance']
]
export const studio={x:radius+.9,z:-7.9,entry:-4.43,halfWidth:2.1,exitX:radius+.42,exitZ:-3.32}
export const cinema={x:radius+5.95,z:2.1,depth:3.55,entry:radius+.57}
export const gate={z:entry+3.01,y:4.53,width:5.96,height:2.11,postX:2.53}
export const bridgePosts=Array.from({length:7},(_,i)=>entry+i*2.1)
export const shoreGap=(x,z)=>(Math.abs(x)<2.96&&z>0)||(x<0&&Math.abs(z-dockZ)<3)||(x>0&&z>-11.16&&z<5.6)
export const edgeLights=Array.from({length:32},(_,i)=>[(radius-.77)*Math.sin(i*Math.PI/16),(radius-.77)*Math.cos(i*Math.PI/16)]).filter(([x,z])=>!shoreGap(x,z))
export const bunnySpot=[2.28,entry-5.18], meeting=[-.49,entry-1.6]
export const crossesBridge=(previous,z)=>previous>entry-.36&&z<=entry-.36
export const heartsAt=[[.43,entry+2.3],[-13.9,4.75],[9.45,-5.84]]
export const arrivals=[[wheelX,1.24],[dockEnd+1.57,dockZ],[albumX,albumZ+1.45],[0,letterZ+1.76],[giftX,giftZ+2.29],[cinema.entry,cinema.z],[studio.x,studio.entry]]
export const reach=2.42
const clearance=.936
const corridor=rail-.155-clearance
const circles=[
 [...bunnySpot,.46],
 [giftX,giftZ,1.22], [0,letterZ,.59],[-1.3,letterZ,.09],[1.3,letterZ,.09],
 ...houses.map(([x,z,r,s])=>[x,z,2.16*s]),...palms.map(([x,z])=>[x,z,.45]),
 ...locals.map(([x,z])=>[x,z,.46]),...edgeLights.map(([x,z])=>[x,z,.18])
]
function boxDistance(x,z,x0,x1,z0,z1){
 return Math.hypot(Math.max(0,x0-x,x-x1),Math.max(0,z0-z,z-z1))
}
export function canWalk(x,z){
 const onBridge=z>entry-1&&z<=bridgePosts.at(-1)-.82&&Math.abs(x)<=corridor
 const onPier=x<dockStart+.86&&x>=dockEnd+.92&&Math.abs(z-dockZ)<=corridor
 const aisle=x>=radius-2.1&&x<=cinema.x-cinema.depth-1.39&&Math.abs(z-cinema.z)<=1.44
 const toStudio=x>=radius-1.8&&x<=studio.x+.2&&z>=-4.6&&z<=1.29
 const floor=Math.abs(x-studio.x)<studio.halfWidth&&z>=studio.z-1.32&&z<=studio.entry+.06
 if(!toStudio&&!floor&&!aisle&&!onBridge&&!onPier&&Math.hypot(x,z)>radius-clearance-.5)return false
 // Stay inside the studio entrance and clear of its stage and light stands.
 if(!floor&&!toStudio&&x>studio.x-5.55&&z<-4.6&&Math.hypot(x-studio.x,z-studio.z)<5.58)return false
 // End caps prevent slipping around the first post while approaching diagonally.
 for(const s of [-1,1]){
  if(Math.hypot(x-rail*s,Math.min(0,z-entry))<clearance+.148)return false
  if(Math.hypot(Math.max(0,x-dockStart),z-dockZ-rail*s)<clearance+.148)return false
 }
 for(let i=0;i<circles.length;i++){
  const [cx,cz,r]=circles[i]
  if((x-cx)**2+(z-cz)**2<(r+clearance)**2)return false
 }
 if(boxDistance(x,z,albumX-3.16,albumX+3.16,albumZ-.1,albumZ+.1)<clearance)return false
 if(boxDistance(x,z,wheelX-4.58,wheelX+4.58,-3.48,-.53)<clearance)return false
 return true
}
export function walk(pos,dx,dz){
 const sub=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.075))
 let moved=false
 for(let i=0;i<sub;i++){
  if(dx&&canWalk(pos.x+dx/sub,pos.z)){pos.x+=dx/sub;moved=true}
  if(dz&&canWalk(pos.x,pos.z+dz/sub)){pos.z+=dz/sub;moved=true}
 }
 return moved
}
export function boarding(x,z){
 if(z<=studio.entry&&z>=studio.z-1.32&&Math.abs(x-studio.x)<studio.halfWidth)return 6
 if(x<=dockEnd+1.34&&Math.abs(z-dockZ)<=corridor)return 1
 if(Math.abs(x-wheelX)<1.04&&z<1.06&&z>0)return 0
 return -1
}

