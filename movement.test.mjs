import assert from "node:assert/strict"
import {canWalk,walk,boarding,entry,dockZ,dockEnd,rail} from './layout.js'
import {arrivals,heartsAt,spawnZ,giftX,giftZ,wheelX,dockStart,radius,studio,cinema,bridgePosts,boatX,yachtScale} from './layout.js'
const targets=[...arrivals,...heartsAt,[0,spawnZ],[wheelX,.82],[dockEnd+1.22,dockZ]]
const seen=new Set,queue=[[0,Math.round(spawnZ*10)]]
for(let i=0;i<queue.length;i++){
 let [x,z]=queue[i]
 for(let [u,v] of [[x+1,z],[x-1,z],[x,z+1],[x,z-1]]){
 let k=u+':'+v;if(seen.has(k)||!canWalk(u/10,v/10))continue
 seen.add(k);queue.push([u,v])
 }
}
for(const [x,z] of targets){
 assert(canWalk(x,z),'Blocked destination '+[x,z])
 assert(seen.has(Math.round(10*x)+':'+Math.round(10*z)),'Isolated destination '+[x,z])
}
for(let sign of [-1,1]){
 for(let z=entry;z<bridgePosts.at(-1)-.82;z+=.1){
  let p={x:0,z};walk(p,sign*4,0)
  assert(Math.abs(p.x)+.936<rail-.15)
 }
 for(let x=dockStart-.45;x>dockEnd+.92;x-=.1){
  let p={x,z:2};walk(p,0,sign*4)
  assert(Math.abs(p.z-2)+.936<rail-.15)
 }
}
let p={x:giftX,z:giftZ+2.35};walk(p,0,-5)
assert(p.z>=giftZ+1.22+.936)
p={x:0,z:giftZ};walk(p,5,0)
assert(p.x<=giftX-1.22-.936)
p={x:dockStart+1.3,z:2};walk(p,-9,0)
assert.equal(boarding(p.x,p.z),1)
assert.equal(boarding(wheelX,.66),0)
assert.equal(boarding(wheelX,1.55),-1)
assert.equal(boarding(dockEnd+2.13,2),-1)
console.log('Passed reachability, gift, rail, boarding and exit tests')
import {meeting,bunnySpot,crossesBridge} from './layout.js'
assert(canWalk(...meeting))
assert(!canWalk(...bunnySpot))
for(const x of [-.64,0,.64]){
 const pos={x,z:spawnZ}
 let triggers=0
 for(let i=0;i<22;i++){
  const previous=pos.z
  walk(pos,0,-.5)
  if(crossesBridge(previous,pos.z))triggers++
 }
 assert.equal(triggers,1)
 assert(!crossesBridge(pos.z,spawnZ))
}
console.log('Passed balloon approach and walking clearance tests')


import {cinemaCamera} from './beach.js'
assert(seen.has(Math.round(cinema.entry*10)+':'+Math.round(cinema.z*10)))
const cinemaWalk={x:radius-3.7,z:cinema.z}
walk(cinemaWalk,7,0)
assert(cinemaWalk.x>cinema.entry&&cinemaWalk.x<cinema.x-cinema.depth-1.35)
for(const ratio of [.38,.46,.63,.75,1,1.6,2.1]){
 const c=cinemaCamera(ratio)
 const top=c.center-3.43*c.scale
 const heads=(1+c.offset)/2+(c.height-1.84)*c.scale*c.distance/(c.distance-cinema.depth+.25)
 assert(top>0 && c.center+1.62*c.scale<heads)
 assert(c.scale*5.76<ratio)
}
console.log('Passed cinema access, seating clearance and screen framing checks')

assert(seen.has(Math.round(studio.x*10)+':'+Math.round(studio.z*10)))
assert(canWalk(studio.x,studio.entry))
const approach={x:radius-.3,z:cinema.z}
walk(approach,0,-10)
assert(approach.z<=studio.z+.1)
assert(!canWalk(studio.x,studio.z-3.1))
console.log('Passed dance floor access and stage collision checks')

// Crossing the front of the studio starts the dance. The return point is
// on the boardwalk so standing still or walking away cannot restart it.
for(const x of [radius-1.16,radius-.3,studio.x,studio.x+.15]){
 const pos={x,z:studio.entry+.22}
 assert(canWalk(pos.x,pos.z))
 assert.equal(boarding(pos.x,pos.z),-1)
 walk(pos,0,-.36)
 assert.equal(boarding(pos.x,pos.z),6)
}
assert.equal(boarding(studio.x,studio.entry),6)
assert.equal(boarding(studio.x,studio.z),6)
assert.equal(boarding(cinema.entry,cinema.z),-1)
const exit={x:studio.exitX,z:studio.exitZ}
assert(canWalk(exit.x,exit.z))
for(let i=0;i<18;i++){
 assert.equal(boarding(exit.x,exit.z),-1)
 walk(exit,0,.25)
}
assert(exit.z>1)
walk(exit,0,-6)
assert.equal(boarding(exit.x,exit.z),6)
console.log('Passed automatic dancing, walking away and re-entry checks')

assert(boatX+1.65*yachtScale<dockEnd)
assert(boatX+(1.32+Math.sqrt(1.17**2-(.439-.085/yachtScale)**2))*yachtScale>=dockEnd)
console.log('Passed yacht docking checks. Connected ground area:',seen.size/100)

// Ensure every free area is reachable without stepping on an automatic ride.
const open=new Set()
for(let x=Math.floor(10*dockEnd);x<=10*cinema.x;x++){
 for(let z=-10*radius;z<=10*bridgePosts.at(-1);z++){
  if(canWalk(x/10,z/10)&&boarding(x/10,z/10)<0)open.add(x*1000+z)
 }
}
const route=[Math.round(spawnZ*10)]
assert(open.delete(route[0]))
for(const point of route){
 for(const offset of [-1000,-1,1,1000])if(open.delete(point+offset))route.push(point+offset)
}
assert.equal(open.size,0,'Disconnected free walking area')
console.log('Connected walking cells outside ride triggers:',route.length)
