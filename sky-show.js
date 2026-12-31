// Analytic firework trajectories keep the reveal in sync with the camera
// even on phones rendering the island at low frame rates.
const {sin,cos,PI}=Math
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)')
const shells=[
  [-1,.165,.136,'#ff82bd',true],
  [ 1,.226,.121,'#ffd375',false],
  [-1,.297,.092,'#ffcc79',false],
  [ 1,.14,.133,'#ffa3cb',true],
  [-1,.184,.121,'#b999ff',false],
  [ 1,.276,.101,'#ff91b3',false]
]
function twinkle(c,x,y,r){
 c.beginPath()
 c.moveTo(x,y-r*1.55)
 c.quadraticCurveTo(x,y,x+r,y)
 c.quadraticCurveTo(x,y,x,y+r*1.55)
 c.quadraticCurveTo(x,y,x-r,y)
 c.quadraticCurveTo(x,y,x,y-r*1.55)
 c.fill()
}
export function skyShow(c,w,h,t){
 c.save()
 const small=w/h<.78
 const scale=Math.min(h,w*.83)
 const fade=Math.min(1,t*1.3)
 const shade=c.createLinearGradient(0,0,0,h*.43)
 shade.addColorStop(0,'#0b0540aa')
 shade.addColorStop(.65,'#23095260')
 shade.addColorStop(1,'#36095700')
 c.globalAlpha=fade;c.fillStyle=shade;c.fillRect(0,0,w,h*.43)
 c.globalCompositeOperation='lighter'
 c.fillStyle='#ffe5aa'
 for(let i=0;i<44;i++){
  const k=reduce.matches?.7:.52+.48*sin(t*2+i*8)
  const x=(.5+.47*sin(34*i+1))*w,y=h*(.035+.37*((i*.618)%1))
  if(Math.abs(x-w*.5)<Math.min(.22*h,.34*w)&&y<h*.31)continue
  c.globalAlpha=fade*k*.86;twinkle(c,x,y,1.2+scale*.0035*k)
 }
 if(!reduce.matches)for(let j=0;j<shells.length;j++){
  const [side,level,size,color,heart]=shells[j]
  const age=(t-.82*j)%4.92
  if(age<0||age>2.38)continue
  const x=w*.5+side*(small?.412*w:Math.min(.39*w,h*(.415+.041*sin(j*2))))
  const y=h*(small?.143+level*.7:.02+level)
  const radius=size*scale*(small?.74:1)
  c.strokeStyle=c.fillStyle=color
  if(age<.45){
   const v=(1-age/.45)**1.65
   c.globalAlpha=fade*(1-v)
   c.lineWidth=1.55;c.beginPath();c.moveTo(x,y+h*.19*v);c.lineTo(x,y+h*.224*v+4);c.stroke()
   twinkle(c,x,y+h*.19*v,3);continue
  }
  const u=age-.45
  const extent=radius*(1-Math.exp(-u*3.9)),fall=radius*.24*u*u
  const glow=c.createRadialGradient(x,y,0,x,y,radius)
  glow.addColorStop(0,color);glow.addColorStop(1,color+'00')
  c.globalAlpha=fade*.34*Math.exp(-2.4*u);c.fillStyle=glow;c.fillRect(x-radius,y-radius,2*radius,2*radius)
  c.fillStyle=color
  const count=heart?78:104
  for(let i=0;i<count;i++){
   const a=2*PI*i/count
   const speed=heart?1:.53+.47*(.5+.5*sin(i*92.42))
   const dx=heart?sin(a)**3:cos(a)*speed
   const dy=heart?(-13*cos(a)+5*cos(2*a)+2*cos(3*a)+cos(4*a))/16:sin(a)*speed
   const px=x+extent*dx,py=y+extent*dy+fall
   const trail=(heart?.084:.205)*radius*Math.exp(-u*1.62)
   c.globalAlpha=fade*Math.min(1,(1.94-u)*.86)*(.82+.18*cos(i*16+12*u))
   c.lineWidth=Math.max(1.2,scale*.00265)
   c.beginPath();c.moveTo(px,py);c.lineTo(px-dx*trail,py-dy*trail-u*radius*.027);c.stroke()
   if(i%4===0)twinkle(c,px,py,1.45+scale*.003)
   else if(heart)c.fillRect(px-1,py-1,2,2)
  }
 }
 c.restore()
}
