import assert from 'node:assert/strict'
import {canWalk,houses,palms} from './layout.js'
import {followCamera} from './camera.js'

// Test both head positions with the camera on the far side of the obstacle.
// Sample each line of sight against the actual stepped roof and bent trunk.
let cases=0
for(const [cx,cz,,size] of [...houses,...palms]){
  for(let a=0;a<2*Math.PI;a+=.25){
    for(let dist=size?2.16*size+.937:1.387;dist<6;dist+=.32){
      const x=cx+dist*Math.sin(a),z=cz+dist*Math.cos(a)
      if(!canWalk(x,z))continue
      for(let yaw=a+2;yaw<a+4.3;yaw+=.1){
        for(const aspect of [.462,1]){
          const state={angle:yaw,arm:6}
          const {dx,dz,height}=followCamera(state,{x,z},yaw,aspect,.016)
          assert(Number.isFinite(dx+dz+height)&&height<5.1)
          cases++
          for(const side of [-.424,.424]){
            for(let j=0;j<=40;j++){
              const u=j/40,y=1.32+u*(height-1.32)
              const r=Math.hypot(x-cx+dx*u+side*Math.cos(yaw)*(1-u),
                                 z-cz+dz*u-side*Math.sin(yaw)*(1-u))
              let edge=.2+.36*(y/6.31)**2
              if(size){
                const h=y/size
                edge=(h<1.96?1.85:h<3.84?2.34-.46*Math.floor((h-1.96)/.33):0)*size
              }
              if(r<=edge)assert.fail('Blocked camera at '+[x,z,yaw,aspect,cx,cz])
            }
          }
        }
      }
    }
  }
}
assert(cases>40000)
console.log('Passed camera clearance at',cases,'phone and square camera positions')
