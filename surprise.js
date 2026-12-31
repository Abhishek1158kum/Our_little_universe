import {artwork} from './surprise-art.js'
const NS='http://www.w3.org/2000/svg'
const clamp=x=>Math.max(0,Math.min(1,x))
const ease=x=>x*x*(3-2*x)
const mix=(a,b,f)=>a+(b-a)*f
const phase=(t,a,b)=>ease(clamp((t-a)/(b-a)))
const {sin,cos,PI}=Math

export function photoEditor(form,initial){
 const area=form.querySelector('#balloonPhoto')
 let photo=initial?{...initial}:null
 area.innerHTML=`<div class="photoTitle">Balloon surprise</div>
 <input type="file" accept="image/*" hidden id="choosePortrait">
 <div class="row"><button type="button" id="browsePortrait"></button><button type="button" id="clearPortrait">Remove</button></div>
 <div class="small" id="portraitStatus" role="status"></div>
 <button type="button" id="handTarget" aria-label="Place the string at her hand. Use the arrow keys to adjust."><img alt="Surprise portrait"><span></span></button>`
 const input=area.querySelector('input'),browse=area.querySelector('#browsePortrait'),clear=area.querySelector('#clearPortrait')
 const target=area.querySelector('#handTarget'),point=target.querySelector('span'),img=target.querySelector('img'),status=area.querySelector('#portraitStatus')
 function mark(x,y){
  photo.x=clamp(x);photo.y=clamp(y)
  point.style.left=100*photo.x+'%';point.style.top=100*photo.y+'%'
 }
 function render(){
  browse.textContent=photo?'Change photo':'Add surprise photo'
  target.hidden=clear.hidden=!photo
  status.textContent=photo?'Tap her hand to place the balloon string.':'An illustrated portrait plays until you choose a photo.'
  if(photo){img.src=photo.src;mark(photo.x,photo.y)}
  else img.removeAttribute('src')
 }
 browse.onclick=()=>input.click()
 clear.onclick=()=>{photo=null;render()}
 input.onchange=async()=>{
  const file=input.files[0]
  if(!file)return
  const buttons=Array.from(form.querySelectorAll('button:not(:disabled)'))
  buttons.forEach(b=>b.disabled=true)
  status.textContent='Preparing your photo…'
  try{
   const pic=await createImageBitmap(file)
   const c=document.createElement('canvas'),k=Math.min(1,1080/Math.max(pic.width,pic.height))
   c.width=Math.max(1,Math.round(pic.width*k));c.height=Math.max(1,Math.round(pic.height*k))
   const ctx=c.getContext('2d');ctx.drawImage(pic,0,0,c.width,c.height);pic.close()
   photo={src:c.toDataURL('image/jpeg',.86),aspect:c.width/c.height,x:.25,y:.68}
   render()
  }catch{status.textContent='Couldn’t read that photo. Please choose a JPG or PNG.'}
  finally{input.value='';buttons.forEach(b=>b.disabled=false)}
 }
 target.onclick=e=>{
  if(!e.detail)return
  const rect=img.getBoundingClientRect()
  mark((e.clientX-rect.left)/rect.width,(e.clientY-rect.top)/rect.height)
 }
 target.onkeydown=e=>{
  if(!e.key.startsWith('Arrow'))return
  e.preventDefault()
  mark(photo.x+.01*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),photo.y+.01*((e.key==='ArrowDown')-(e.key==='ArrowUp')))
 }
 render()
 return ()=>photo
}

// A short, soft air pop. Only create or resume audio following a tap.
let audio
export function readySound(){
 try{
  const Context=window.AudioContext||window.webkitAudioContext
  audio??=new Context()
  if(audio.state==='suspended')audio.resume().catch(()=>{})
 }catch{}
}
function pop(){
 if(!audio||audio.state!=='running')return
 const t=audio.currentTime,g=audio.createGain(),osc=audio.createOscillator()
 osc.frequency.setValueAtTime(670,t);osc.frequency.exponentialRampToValueAtTime(110,t+.105)
 g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.23,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+.145)
 osc.connect(g).connect(audio.destination);osc.start(t);osc.stop(t+.15)
}
export function surprise(photo,icons,soundOn,inGame=null){
 const modal=document.createElement('dialog')
 modal.id='romance'
 modal.setAttribute('aria-label','A surprise for you')
 modal.innerHTML=`<div class="velvet"></div><canvas aria-hidden="true"></canvas>
 <svg class="stage" xmlns="${NS}" aria-hidden="true">${artwork}</svg>
 <div class="surpriseTools"><button class="round" id="popSound"></button><button class="round" id="endSurprise" aria-label="Close surprise">${icons.X}</button></div>
 <div class="srText" role="status"></div>
 <button hidden class="primary" id="again">${icons.RotateCcw}Play again</button>`
 let restart=false
 if(inGame){
  modal.classList.add('inGame')
  const buttons=document.createElement('div')
  buttons.className='afterBalloon'
  buttons.innerHTML='<button id="continueWalking">'+icons.Footprints+'Keep walking</button>'
  buttons.append(modal.querySelector('#again'))
  buttons.querySelector('#continueWalking').onclick=()=>modal.close()
  modal.append(buttons)
  modal.querySelector('#popSound').hidden=true
  if(photo){
   const portrait=document.createElementNS(NS,'g')
   portrait.innerHTML='<clipPath id="miniCircle"><circle cy="-67" r="40"/></clipPath><circle cy="-67" r="43" fill="#fff1dc"/><image x="-40" y="-107" width="80" height="80" preserveAspectRatio="xMidYMid slice" clip-path="url(#miniCircle)"/>'
   portrait.querySelector('image').setAttribute('href',photo.src)
   modal.querySelector('#bigLove').append(portrait)
   portrait.setAttribute('transform','translate(0 -28) scale(.76)')
   modal.querySelector('#loveWords').setAttribute('transform','translate(0 5) scale(.94)')
  }
 }
 document.body.append(modal)
 const q=k=>modal.querySelector('#'+k),art=modal.querySelector('svg.stage'),cv=modal.querySelector('canvas'),ctx=cv.getContext('2d')
 const replay=q('again'),status=modal.querySelector('[role=status]'),sound=q('popSound')
 const pieces=new Map()
 const part=k=>{if(!pieces.has(k))pieces.set(k,q(k));return pieces.get(k)}
 const move=(k,x,y,rot=0,scale=1)=>part(k).setAttribute('transform','translate('+x+' '+y+') rotate('+rot+') scale('+scale+')')
 const fade=(k,x)=>part(k).setAttribute('opacity',clamp(x))
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let audible=soundOn
 function volume(){
  sound.innerHTML=audible?icons.Volume2:icons.VolumeX
  sound.setAttribute('aria-label',audible?'Mute pop':'Enable pop')
  if(audible)readySound()
 }
 sound.onclick=()=>{audible=!audible;volume()}
 volume()
 modal.showModal()
 q('endSurprise').onclick=()=>modal.close()
 const hand={x:31,y:161}
 if(photo){
  const w=Math.min(236,282*photo.aspect),h=w/photo.aspect
  const x=(236-w)/2,y=(282-h)/2
  const img=q('realPortrait')
  for(const [k,v] of Object.entries({x,y,width:w,height:h,href:photo.src}))img.setAttribute(k,v)
  fade('portraitArt',0)
  hand.x=x+w*photo.x;hand.y=y+h*photo.y
 }
 let w,h,ground,unit,dpr,center,heartScale
 function resize(){
  const vw=modal.clientWidth,vh=modal.clientHeight
  unit=Math.min(vw/586,vh/745,1.7);w=vw/unit;h=vh/unit
  art.setAttribute('viewBox',[0,0,w,h].join(' '))
  ground=h*.52+Math.min(325,h*.305)
  center=h*.46;heartScale=Math.min(w/570,h/(vh<540?650:585),1.83)
  dpr=Math.min(devicePixelRatio||1,2,2300/Math.max(vw,vh))
  cv.width=Math.round(vw*dpr);cv.height=Math.round(vh*dpr)
  ctx.setTransform(unit*dpr,0,0,unit*dpr,0,0)
  if(reduced&&ended)render(performance.now())
 }
 const outline=q('heroHeart'),length=outline.getTotalLength()
 const heart=new Path2D(q('tinyLove').getAttribute('d'))
 const stars=Array.from({length:98},()=>[Math.random(),Math.random(),Math.random()*6,Math.random()*2+.9])
 const colors=['#ffe1f1','#ff76aa','#fff9fb','#ff4e91','#ffffff','#ffb6cb']
 const piecesCount=reduced?52:146
 const petals=Array.from({length:piecesCount},(_,i)=>{
  const a=i*2.399963,rad=Math.sqrt(Math.random()),pt=outline.getPointAtLength(length*i/piecesCount)
  return {a,speed:.7+.5*Math.random(),delay:.65*Math.random(),dx:cos(a)*rad,dy:sin(a)*rad,
    x:pt.x,y:pt.y,r:.6+Math.random()*.87,col:colors[i%colors.length]}
 })
 const burst=7.75,end=14.15
 let start,frame,hasPopped,ended,paused=0,disposed=false
 resize()
 function play(){
  if(audible)readySound()
  replay.hidden=true;hasPopped=ended=false;paused=0
  status.textContent=inGame?'The balloon bursts into pink and white hearts.':'A bunny brings a pink balloon to the portrait. It floats up and bursts into hearts.'
  q('endSurprise').focus({preventScroll:true})
  cancelAnimationFrame(frame)
  start=performance.now()-(inGame?burst*1000:0)
  render(start)
 }
 function pause(){
  if(document.hidden){paused=performance.now();cancelAnimationFrame(frame)}
  else if(paused){start+=performance.now()-paused;paused=0;frame=requestAnimationFrame(render)}
 }
 function clear(){
  disposed=true;cancelAnimationFrame(frame)
  removeEventListener('resize',resize);document.removeEventListener('visibilitychange',pause)
  modal.remove()
  if(inGame)inGame.done(restart)
 }
 modal.addEventListener('close',clear,{once:true})
 addEventListener('resize',resize)
 document.addEventListener('visibilitychange',pause)
 replay.onclick=inGame?()=>{restart=true;modal.close()}:play
 function render(now){
  if(disposed||!modal.open)return
  const t=(now-start)*.001,clock=reduced?0:t
  const entering=phase(t,0,.56),leave=phase(t,9.7,11.7)
  const mid=w/2,dx=mid-21,dy=ground-326-6*phase(t,3.97,4.4)*(1-phase(t,5.37,5.89))
  const peak=inGame?inGame.y*h:Math.max(106,h*.144)
  if(!inGame&&(t<11.9||!hasPopped)){
  const tx=dx+hand.x,ty=dy+hand.y
  const pace=phase(t,0,3.18),walk=sin(PI*pace)**.45
  const wave=phase(t,4.7,5.23)*(1-phase(t,8.42,9.2))
  const stride=pace*PI*10
  const bx=reduced?mid-134:mix(-125,mid-134,pace)
  const bob=reduced?0:Math.abs(sin(stride))*12*walk+sin(clock*3)*2
  const by=ground-bob
  fade('players',entering*(1-leave))
  move('keepsake',dx,dy+(1-entering)*25)
  move('bunShade',bx,ground-2,0,.93-.09*walk)
  move('bunny',bx,by)
  for(const sign of [-1,1]){
   const step=sign*sin(stride)*walk
   move(sign===1?'frontFoot':'backFoot',sign*23+step*19,-16-Math.max(0,sign*cos(stride))*13*walk,-step*18)
  }
  const reach=phase(t,2.6,3.47)*(1-phase(t,4.08,4.85))
  const tilt=phase(t,4.92,7.54)
  move('bunHead',0,-154,3*sin(stride)*walk-4*reach-13*tilt+sin(clock*2))
  move('farEar',-25,-49,6*sin(stride+.5)*walk+4*cos(clock*2))
  move('nearEar',7,-51,5*sin(stride-.6)*walk-4*cos(clock*2))
  const blink=k=>1-.94*Math.exp(-Math.pow(((t+k)%3.54-1.58)/.077,2))
  part('bunEyes').setAttribute('transform','translate(0 '+(-4*tilt)+') scale(1 '+blink(0)+')')
  part('herEyes').setAttribute('transform','translate(0 135) scale(1 '+blink(.73)+') translate(0 -135)')
  move('freeArm',-48,-84,23+sin(stride)*walk*35+wave*(113+sin(clock*8)*19))
  const arm=-18-21*reach+75*phase(t,4.1,4.85)+sin(clock*3)*3
  move('givingArm',35,-76,arm)
  const pawX=bx+35+47*cos(arm*PI/180),pawY=by-76+47*sin(arm*PI/180)
  const transfer=phase(t,3.23,4.32),release=phase(t,5.38,burst),takeoff=phase(t,5.38,6.27)
  const gripX=mix(pawX,tx,transfer),gripY=mix(pawY,ty,transfer)-24*sin(transfer*PI)
  if(!photo)part('herHand').setAttribute('transform','rotate('+(takeoff*-14)+' 57 197)')
  // Keep the string on the selected side of the photo until it rises clear.
  const side=hand.x>118?1:-1
  const holdX=dx+(side===1?211:25)
  const balloonX=mix(mix(pawX+25,holdX,transfer),mid,release)+
    (reduced?0:sin(clock*3)*8*(1-release)+sin(release*PI*2)*25)
  const heldY=Math.max(peak+63,Math.min(ty-167,dy-67))
  const balloonY=mix(mix(pawY-221,heldY,transfer)+sin(clock*3.3)*6,peak,release)
  const sx=mix(gripX,balloonX-9+12*sin(clock*4),takeoff),sy=mix(gripY,balloonY+185,takeoff)
  const rot=sin(clock*2)*4*(1-release)
  const knotX=balloonX-sin(rot*PI/180)*75
  part('cord').setAttribute('d','M'+knotX+' '+(balloonY+73)+' Q'+((knotX+sx)*.5+15*sin(clock*2.55)+side*48*transfer*(1-takeoff))+' '+((sy+balloonY+72)*.5)+' '+sx+' '+sy)
  move('grip',sx,sy)
  move('handGleam',tx,ty,0,.85+.18*sin(clock*7))
  fade('handGleam',phase(t,3.98,4.4)*(1-phase(t,5.48,5.9)))
  const inflate=phase(t,burst-.18,burst)
  move('prettyBalloon',balloonX,balloonY,rot,1+.13*inflate)
  fade('prettyBalloon',t<burst?1:0);fade('stringGroup',1-phase(t,burst,burst+.2))
  }else{fade('players',0);fade('prettyBalloon',0);fade('stringGroup',0);fade('handGleam',0)}
  if(t>=burst&&!hasPopped){hasPopped=true;if(audible)pop()}
  const assemble=phase(t,12.17,13.39),words=phase(t,12.96,13.9)
  const beat=reduced?1:1+.016*sin(clock*3.4)*assemble
  move('bigLove',mid,center,0,heartScale*(.89+.11*assemble)*beat)
  fade('bigLove',assemble)
  fade('loveWords',words)
  ctx.clearRect(0,0,w,h)
  for(const [x,y,z,r] of stars){
   const twinkle=.57+.38*sin(clock*1.6+z)
   ctx.globalAlpha=twinkle;ctx.fillStyle=z<3?'#ffdea8':'#fff1f2'
   ctx.beginPath();ctx.arc(x*w,y*h,r,0,PI*2);ctx.fill()
   if(z>5){ctx.fillRect(x*w-.8,y*h-5*r,1.6,10*r);ctx.fillRect(x*w-3*r,y*h-.8,6*r,1.6)}
  }
  ctx.globalAlpha=1
  if(hasPopped){
   const age=t-burst
   if(age<.48){
    ctx.strokeStyle='rgba(255,221,233,'+(1-age/.48)+')';ctx.lineWidth=4
    ctx.beginPath();ctx.arc(mid,peak,66+age*188,0,2*PI);ctx.stroke()
   }
   for(const p of petals){
    const launch=1-Math.exp(-age*4.4)
    const fall=Math.max(0,age-.39*p.speed)
    const gather=phase(t,10.49+p.delay,12.68+p.delay)
    const spread=reduced ? .35 : 1
    const fx=(inGame?w*inGame.x:mid)+spread*launch*(p.dx*Math.min(w*.46,720)+sin(clock*2+p.a)*35)
    const fy=peak+launch*p.dy*Math.min(125,h*.13)+Math.min(h*.67,fall*h*.151*p.speed)+sin(clock*2+p.a)*8
    const drift=sin(gather*PI)*spread
    const glimmer=sin(clock*1.8+p.a)
    const margin=1.02+.135*assemble+.044*glimmer*assemble
    const x=mix(fx,mid+p.x*margin*heartScale*beat,gather)+cos(p.a)*drift*85
    const y=mix(fy,center+p.y*margin*heartScale*beat,gather)+sin(p.a)*drift*65
    const scale=p.r*mix(1.22,.77,gather)*mix(1,.75+.21*glimmer,assemble)
    ctx.save();ctx.translate(x,y);ctx.rotate((.48*sin(clock*2+p.a)+p.dx*.6)*spread)
    ctx.scale(scale,scale);ctx.fillStyle=p.col
    ctx.globalAlpha=(1-.56*assemble)*mix(.62,1,.5+.5*glimmer)
    ctx.fill(heart);ctx.restore()
   }
  }
  if(t>=end&&!ended){
   ended=true;replay.hidden=false
   status.textContent=q('loveWords').textContent
  }
  if(!ended||!reduced)frame=requestAnimationFrame(render)
 }
 play()
}
