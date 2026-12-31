import { houses, palms, locals, bunnySpot, gate, cinema, studio, entry, giftX, giftZ, wheelX, albumX, albumZ, letterZ } from './layout.js'

// Walking camera clearance volumes. The roof overhang is wider than the walls.
// The last four values are the radius, bottom, top and optional half-width.
const obstacles = [
  [studio.x,studio.z-3.25,.38,0,4.52,3.68],
  ...[-1,1].map(s=>[studio.x+s*3.18,studio.z-2.54,.65,0,1.8]),
  ...Array.from({length:11},(_,i)=>[cinema.x,cinema.z+(i-5)*.79,.55,0,5.6]),
  ...[-1,1].map(s=>[s*gate.postX,gate.z,.2,0,5.12]),
  [...bunnySpot,.46,0,1.95],
  ...houses.flatMap(([x,z,,s]) => [
    [x,z,1.89*s,0,2.12*s], [x,z,2.34*s,1.96*s,2.53*s],
    [x,z,1.89*s,2.5*s,2.86*s], [x,z,1.44*s,2.83*s,3.2*s],
    [x,z,.99*s,3.18*s,3.54*s], [x,z,.54*s,3.5*s,4.12*s]
  ]),
  ...palms.map(([x,z])=>[x,z,.48,0,6]),
  ...locals.map(([x,z])=>[x,z,.38,0,1.52]),
  [albumX,albumZ,.08,1,1.85,3.16],
  [0,letterZ,.56,0,1.4], [-1.3,letterZ,.1,0,2.74], [1.3,letterZ,.1,0,2.74],
  [0,letterZ,.11,2.69,4.05,1.29],
  [wheelX,-1.29,.83,0,9.81,3.76], [wheelX,-2.6,.59,0,8.9,3.72]
]
const clamp=x=>Math.max(0,Math.min(1,x))
const ease=x=>x*x*(3-2*x)

// Slide the camera in above the players, leaving the scene itself intact.
// At the couple's end the sight line covers both bodies. At the lens it
// narrows to the near plane. Also check the space between those endpoints.
export function clearDistance(x,z,ux,uz,height,length){
  let limit=length
  for(const [cx,cz,r,bottom,top,span=0] of obstacles){
    const dz=cz-z, dx=cx-x
    if(Math.abs(dz)>length+r+1 || Math.abs(dx)>length+r+span+1)continue
    for(let i=1;i<=32;i++){
      const u=i/32
      if(.48+(height-.48)*u>top+.14)break
      if(1.78+(height-1.78)*u<bottom-.14)continue
      // Test a swept circle against the obstacle's horizontal cross-section.
      const rr=r+.69-.49*u
      const px=dx-Math.max(-span,Math.min(span,dx-ux*u*length))
      const along=px*ux+dz*uz
      if(along<=0 || along>u*length+rr+.8)continue
      const across=Math.abs(px*uz-dz*ux)
      if(across>=rr+.8)continue
      // Pad grazing angles so a small sideways step cannot instantly
      // change the camera from full extension to a close-up.
      const weight=ease(clamp((rr+.8-across)/.8))*ease(clamp(along/1.24))
      const front=along-(rr+.07)*ease(clamp(1-across/(rr+.74)))
      const allowed=Math.max(top<1.9?2.1:.88,front/u)
      limit=Math.min(limit,length+(allowed-length)*weight)
    }
  }
  return limit
}

export function followCamera(state,pos,yaw,aspect,dt){
  const f=1-Math.exp(-dt*8)
  state.angle+=Math.atan2(Math.sin(yaw-state.angle),Math.cos(yaw-state.angle))*f
  const ux=Math.sin(state.angle),uz=Math.cos(state.angle)
  const island=ease(clamp((entry+3.55-pos.z)/7))
  const gift=ease(clamp((4.35-Math.hypot(pos.x-giftX,pos.z-giftZ))/2.05))
  const height=2.54+1.88*island+.46*gift
  const length=(aspect<1?5.75:4.9)-.59*gift
  const safe=clearDistance(pos.x,pos.z,ux,uz,height,length)
  // Retract before crossing a wall, ease out again when it clears.
  state.arm=Math.min(safe,state.arm+(safe-state.arm)*(1-Math.exp(-dt*4.5)))
  const pull=1-state.arm/length
  const lift=Math.min(4.94-height,pull*.89)
  const lead=1.8*state.arm/length-.32*pull
  // Frame the arch on the way in and pass the lens below the crossbar.
  const eyeZ=pos.z+uz*state.arm,eyeX=pos.x+ux*state.arm
  const under=ease(clamp((4.6-Math.abs(eyeX))/1.35))*ease(clamp((3.6-Math.abs(eyeZ-gate.z))/2.9))
  const y=height+lift-under*Math.max(0,height+lift-3.02)
  const entering=ease(clamp((pos.z-entry-1.17)/2.65))*ease(clamp((uz-.67)/.29))
  return {dx:ux*state.arm,dz:uz*state.arm,height:y,leadX:-ux*lead,leadZ:-uz*lead,
    aimY:1.18+entering*(1.03+.26*ease(clamp((entry+7.05-pos.z)/3)))}
}
