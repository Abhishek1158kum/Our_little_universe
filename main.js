import {skyShow} from './sky-show.js'
import {cinema,studio,dockEnd,dockZ,wheelX,albumX,albumZ,letterZ,giftX,giftZ} from './layout.js'
import {openCinema,giftMovie,moviePath} from './cinema.js'
import {photoEditor,surprise,readySound} from './surprise.js'
import icons from './icons.js'
import {island} from './world.js'
const $=q=>document.querySelector(q), I=k=>icons[k]||'', custom=JSON.parse($('#custom').textContent)
const art=custom?.art||{boat:'boat.webp',ride:'ride.webp',beach:'beach.webp',island:'island.webp'}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]))
const get=(key,f)=>{try{return JSON.parse(localStorage.getItem('olu27'+key))??f}catch{return f}}
const put=(key,x)=>{try{localStorage.setItem('olu27'+key,JSON.stringify(x));return true}catch{return false}}
const newYearNote=`Mera kuchu puchu ❤️
I love you so much, mera pyara baccha.

Thank you so much for making this year so special for me, mera kuchu puchu.
Thank you for coming into my life and brightening it, mera pyara baccha.

Aap aaye toh laga jaise zindagi ko apni muskaan mil gayi ✨
Meri har subah ka pehla khayal aur har raat ki aakhri dua aap ho.

Aapke saath toh normal sa din bhi festival jaisa lagta hai.
Aapse baat karke saari thakaan gayab ho jaati hai, aur aapki ek smile se mera din ban jaata hai 🥰

Is saal ne mujhe bahut kuch diya, par sabse khoobsurat tohfa aap ho.
Naya saal aa raha hai, aur meri bas ek hi wish hai: Main hamesha aapke saath rahun, poori life ❤️

Happy New Year, mere pyare bacche ❤️✨`
let settings=custom?.settings||get('personal', {from:'',to:'',message:newYearNote,pics:[],pin:''})
// Older saves can include the original introduction before the personal note.
if(!custom){
 const oldIntro=/^\s*(?:Dear love,\s*)?Of all the places we could be when the clock strikes twelve, my favourite is right beside you\.\s+Here[’']s to more late-night talks, silly photos and little adventures together\. Happy New Year, my love!\s*/
 settings.message=settings.message.replace(oldIntro,'')||newYearNote
 if(!settings.letterUpdated&&!settings.message.includes('Mera kuchu puchu ❤️')){
  settings.message+='\n\n'+newYearNote
 }
}
let found=custom?[]:get('hearts',[]), state='intro', world, mute=true, touched=false, pic=0, timer, timeout, flashTimer, active, lastAction, keys={}, movement=[0,0], locked=!!settings.pin, free=true
const dialog=$('dialog'), panel=$('#panel'), music=new Audio(custom?.music||'music.mp3')
const waltz=new Audio(custom?.dance||'dance.mp3')
waltz.loop=true;waltz.volume=.72
let danceClock=0,dancePaused=false,lastBeat=0
function playDance(){
 waltz.muted=mute
 waltz.play().catch(()=>{if(state==='dance'&&!dancePaused){mute=true;header();flash('Tap the speaker to play the song.')}})
}
function pauseDance(){
 dancePaused=!dancePaused
 if(dancePaused)waltz.pause()
 else playDance()
 const btn=$('[data-do=pauseDance]')
 btn.innerHTML=I(dancePaused?'Play':'Pause')
 btn.title=dancePaused?'Resume dance':'Pause dance'
 btn.setAttribute('aria-label',btn.title)
}
function twirl(){
 if(dancePaused)pauseDance()
 world?.twirl(danceClock)
}
music.loop=true;music.volume=.47
const spots=[['Ferris wheel','FerrisWheel',wheelX,.34],['Moonlight cruise','Ship',dockEnd+1.02,dockZ],['Photo album','Images',albumX,albumZ],['Love letter','Mail',0,letterZ],['New Year’s Eve','PartyPopper',giftX,giftZ],['Beach cinema','Film',cinema.entry,cinema.z],['Dance studio','Music2',studio.x,studio.entry]]
const notes=['You make even an ordinary walk feel like a date.','I’d choose one more hour with you over another trip around the world.','The little moments with you are the ones I keep replaying.']
function button(id,icon,text='',cls='',title=''){return '<button type="button" data-do="'+id+'" class="'+cls+'" '+(title?'title="'+esc(title)+'" aria-label="'+esc(title)+'"':'')+'>'+I(icon)+text+'</button>'}
const round=(id,icon,title)=>button(id,icon,'','round',title)
function show(title,body){panel.innerHTML=round('close','X','Close')+'<h2>'+esc(title)+'</h2>'+body;if(!dialog.open)dialog.showModal();dialog.scrollTop=0;keys={};resetStick()}
function close(){dialog.close();clearInterval(timer)}
dialog.addEventListener('close',()=>clearInterval(timer))
dialog.onclick=e=>{if(e.target===dialog&&e.clientX!==0)close()}
function flash(t){$('#flash').textContent=t;$('#flash').style.opacity=1;clearTimeout(flashTimer);flashTimer=setTimeout(()=>$('#flash').style.opacity=0,3000)}
function header(){
$('#left').innerHTML=state==='intro'?(custom?button('help','CircleHelp','How to play'):''):round('home','House','Home')+(state==='play'?button('hearts','Heart',found.length+' / 3','','Hidden hearts'):'')
$('#right').innerHTML=round('music',mute?'VolumeX':'Volume2',mute?'Play music':'Mute music')+(document.fullscreenEnabled?round('full',document.fullscreenElement?'Minimize':'Maximize',document.fullscreenElement?'Exit fullscreen':'Fullscreen'):'')
$('#dedication').innerHTML=settings.from||settings.to?esc(settings.from||'Me')+' '+I('Heart')+' '+esc(settings.to||'You'):I('Heart')
}
async function sound(){touched=true;if(state==='dance'){mute=!mute;waltz.muted=mute;if(!mute&&!dancePaused&&waltz.paused)playDance();header();return}if(!music.paused){music.pause();mute=true}else try{await music.play();mute=false}catch{mute=true;flash('Tap the speaker to play music.')}header()}
function personalize(){
let pics=[...settings.pics]
show('Make it yours','<form id="editor"><div class="row"><label>Your name<input name="from" maxlength="22" placeholder="Me" value="'+esc(settings.from)+'"></label><label>Their name<input name="to" maxlength="22" placeholder="You" value="'+esc(settings.to)+'"></label></div><label>Your love letter<textarea maxlength="2600" name="message" required>'+esc(settings.message)+'</textarea></label><div class="stack"><div id="previewPics"></div><input hidden type="file" accept="image/*" multiple id="upload"><button type="button" data-do="add">'+I('ImagePlus')+'Add photos (up to 6)</button></div><div id="balloonPhoto"></div><label>Surprise PIN (optional)<input name="pin" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" placeholder="4 digits" value="'+esc(settings.pin)+'"></label><p class="small">The PIN is a playful reveal, not encryption. Edits stay in this browser. A gift copy includes your photos, letter and any song saved at the beach cinema.</p><div class="error" role="status"></div><button class="primary">'+I('Check')+'Save changes</button><button type="submit" value="export">'+I('Download')+'Save & download gift</button></form>')
const form=$('#editor'), error=$('.error'), upload=$('#upload')
const getBalloonPhoto=photoEditor(form,settings.balloonPhoto)
const render=()=>{$('#previewPics').innerHTML=pics.map((s,i)=>'<button type="button" aria-label="Remove photo '+(i+1)+'" style="background-image:url('+s+')" data-rm="'+i+'">'+I('X')+'</button>').join('');$('[data-do=add]').disabled=pics.length>=6}
render()
$('#previewPics').onclick=e=>{let b=e.target.closest('button');if(b){pics.splice(+b.dataset.rm,1);render()}}
upload.onchange=async()=>{let bs=form.querySelectorAll('button');bs.forEach(b=>b.disabled=true);error.textContent='Preparing photos…';try{
for(const f of Array.from(upload.files).slice(0,6-pics.length)){let bmp=await createImageBitmap(f), c=document.createElement('canvas'), scale=Math.min(1,960/Math.max(bmp.width,bmp.height));c.width=bmp.width*scale;c.height=bmp.height*scale;c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);pics.push(c.toDataURL('image/jpeg',.78));bmp.close()}
error.textContent=''}catch{error.textContent='Couldn’t read a photo. Try a JPG or PNG.'}finally{upload.value='';bs.forEach(b=>b.disabled=false);render()}}
form.onsubmit=async e=>{e.preventDefault();let fd=new FormData(form);settings={pics,letterUpdated:true,balloonPhoto:getBalloonPhoto(),...Object.fromEntries(['from','to','message','pin'].map(k=>[k,fd.get(k).trim()]))};let ok=put('personal',settings);locked=!!settings.pin;pic=0;header()
if(e.submitter?.value==='export'){error.textContent='Preparing your gift…';e.submitter.disabled=true
try{await download()}catch{error.textContent='Download failed. Check your connection and try again.';return}finally{e.submitter.disabled=false}}
if(!ok){error.textContent='Browser storage is full. Your edits will last until you reload. Download a gift to keep them.';return}
close();flash(e.submitter?.value==='export'?'Gift ready • Open the HTML file in a browser':'Saved on this device')}
}
async function download(){
const load=async file=>{let r=await fetch(file);if(!r.ok)throw Error();return r}
const data=async f=>{const b=await (await load(f)).blob();return new Promise((resolve,reject)=>{let fr=new FileReader();fr.onload=()=>resolve(fr.result);fr.onerror=reject;fr.readAsDataURL(b)})}
const read=async f=>(await load(f)).text()
let [html,css,app,song,faces,licenses]=await Promise.all([read('index.html'),read('style.css'),read('app.js'),data('music.mp3'),Promise.all(['island.webp','portrait.webp','boat.webp','beach.webp','ride.webp','berkshire-swash.woff2','bold.woff2','plus-jakarta-sans.woff2'].map(data)),Promise.all(['icons','three','plus-jakarta-sans','berkshire-swash'].map(k=>read(k+'-LICENSE.txt')))])
let [island,portrait,boat,beach,ride]=faces
;['island.webp','portrait.webp','berkshire-swash.woff2','bold.woff2','plus-jakarta-sans.woff2'].forEach((x,i)=>css=css.replaceAll(x,faces[[0,1,5,6,7][i]]))
let json=JSON.stringify({settings,feature:await data(moviePath),movie:await giftMovie(),art:{boat,beach,ride,island},music:song,dance:await data('dance.mp3')}).replaceAll('<','\\u003c')
html=html.replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+css+'</style>').replace('>null</script>',()=>'>'+json+'</script>').replace('<script src="app.js"></script>',()=>'<script>'+app.replace(/<\/script/gi,'<\\/script')+'</script><!--'+licenses.join('\n').replaceAll('--','- -')+'-->')
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));a.download='Our-Little-Universe.html';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function help(){show('How to play','<div class="stack"><p>Walk together with the joystick, arrow keys or WASD. Drag the scene to turn the camera. Tap a marker or open the map to visit a spot instantly.</p><p>Cross the bridge to meet the bunny with the pink balloon. Tap the bunny or choose A surprise for you on the map to see it again. Walk to the end of the pier to board the yacht or onto the steps for the Ferris wheel. Walk onto the dance floor to start dancing automatically. Tap Twirl for a spin. Tera Ban Jaunga plays on the beach cinema screen. Open Cinema menu for the slideshow, your music or the YouTube link to Mera Humsafar. Use the camera button on rides to switch views. Find three pink hearts to reveal their notes. The New Year celebration is ready whenever you are.</p>'+(custom?'':'<button type="button" data-do="edit">Personalize</button>')+button('close','Check','Got it','primary')+'</div>')}
function hearts(){show('Hidden hearts','<div class="stack">'+notes.map((note,i)=>'<p>'+I('Heart')+' '+(found.includes(i)?esc(note):['Look by the bridge.','Try the palms near the yacht.','Check behind the Ferris wheel.'][i])+'</p>').join('')+(found.length===3?button('visit3','Mail','Read your letter','primary'):'')+'</div>')}
function collect(i){if(!found.includes(i)){found.push(i);if(!custom)put('hearts',found);header()}
if(i===0&&state==='play'){flash(notes[i]);return}
show('A little note','<p>'+notes[i]+'</p>'+button('close','Heart',found.length+' of 3 found','primary'))}
function map(){show('Island map','<div class="grid">'+spots.map(([t,k],i)=>button('visit'+i,k,t)).join('')+button('deliver','Gift','A surprise for you')+'</div><p class="small" style="margin-top:15px">Choose a place to visit together.</p>'+(world?'':button('hearts','Heart','Find hidden hearts')))}
function portrait(){close();surprise(settings.balloonPhoto,icons,!touched||!mute)}
function album(){let pics=settings.pics.length?settings.pics:[art.island,art.beach,art.ride,art.boat];pic=(pic+pics.length)%pics.length;show('Our memories','<img class="photo" alt="Memory '+(pic+1)+'" src="'+pics[pic]+'"><div class="row">'+round('prev','ChevronLeft','Previous photo')+'<span>'+(pic+1)+' / '+pics.length+'</span>'+round('next','ChevronRight','Next photo')+'</div>'+(settings.balloonPhoto?button('portrait','Heart','Photo surprise'):'')+(settings.pics.length?'':'<p style="margin-top:16px">'+['Where it all begins','Just us at sunset','On top of the world','Under the same moon'][pic]+'</p>'))}
function letter(){
 const body=esc(settings.message).replace(/^Mera kuchu puchu ❤️$/m,'<span class="petName">$&</span>')
 show('A letter for you','<div class="message">'+(settings.to?'<h3>Dear '+esc(settings.to)+',</h3>':'')+body+'\n\nWith love,\n'+esc(settings.from||'Me')+' ♡</div>'+button('celebrate','Sparkles','New Year surprise','primary'))}
function celebrate(){
show('New Year 2027','<div class="stack"><p id="countdown"></p><p class="small">January 1, 2027 · Midnight in your time zone</p>'+button('fire','PartyPopper','Celebrate now','primary')+'</div>')
const tick=()=>{let left=Math.ceil((new Date(2027,0,1)-Date.now())/1000);if(left<=0){$('#countdown').textContent='Happy New Year!';return}$('#countdown').textContent=Math.floor(left/86400)+'d  '+Math.floor(left/3600)%24+'h  '+Math.floor(left/60)%60+'m  '+left%60+'s'}
tick();timer=setInterval(()=>{if(!$('#countdown'))return;tick();if(new Date(2027,0,1)-Date.now()<=0)fire()},1000)}
function fire(){close();mode('final');const end=$('#finale');let n=3;let go=()=>{if(n>0){end.innerHTML='<h1 class="count">'+n--+'</h1>';timeout=setTimeout(go,1000);return}bursting=true;end.innerHTML='<div><div class="eyebrow">2027</div><h1>Happy <span>New Year!</span></h1><h3>'+esc(settings.to||'My love')+' ♡</h3></div><div class="row">'+button('letter','Mail','Read letter','primary')+button('back','Map','Explore')+'</div>'};go()}
let cinemaClose
let cruiseTime=0
function mode(m){
 cruiseTime=0
 $('#skyWish').hidden=true
 document.body.classList.toggle('cruising',m==='boat')
if(state==='dance'){
 waltz.pause()
 if(!mute)music.play().catch(()=>{mute=true;header()})
}
document.body.classList.toggle('dancing',m==='dance')
if(cinemaClose){
 cinemaClose();cinemaClose=null
 if(!mute)music.play().catch(()=>{mute=true;header()})
}
state=m;keys={};movement=[0,0];clearTimeout(timeout);bursting=false
$('#intro').hidden=m!=='intro';$('#hud').hidden=!['play','ride','boat','balloon','dance'].includes(m);$('#finale').hidden=m!=='final';$('#scene').hidden=!world||['final','intro'].includes(m)
$('#backdrop').style.backgroundImage=(m==='final'||(!world&&['boat','ride'].includes(m)))?'linear-gradient(#12043433,transparent 65%),url("'+(m==='ride'?art.ride:art.boat)+'")':''
$('#tags').hidden=$('#stick').hidden=m!=='play'||!world;$('#side').hidden=m!=='play';$('#tips').hidden=true;$('#action').innerHTML='';lastAction=-1;header()
if(m==='play'){if(world)world.stop();else $('#action').innerHTML=button('map','Map','Explore the island','primary')}
if(m==='dance'){
 resetStick();active=-1
 music.pause();waltz.currentTime=0;danceClock=lastBeat=0;dancePaused=false
 world?.ride('dance');playDance()
 $('#action').innerHTML=button('back','Footprints','Back to island')+(world?button('twirl','Sparkles','Twirl','primary'):'')+round('pauseDance','Pause','Pause dance')+(world?round('camera','Camera','Wide view'):'')
}
if(m==='cinema'){
 music.pause();world?.ride('cinema')
 cinemaClose=openCinema({settings,custom,art,icons,flash,world,mute,back:()=>mode('play')})
}
if(m==='ride'||m==='boat'){$('#action').innerHTML=button('back','Footprints',m==='ride'?'Leave ride':'Back to shore','primary')+button('album','Images','Photos')+(world?round('camera','Camera','Wide view'):'');world?.ride(m)}
}
function visit(i){close();if(state!=='play')mode('play');world?.visit(i);if(i===6)mode('dance');else if(i===5)mode('cinema');else if(i<2)mode(i?'boat':'ride');else [album,letter,celebrate][i-2]()}
function deliver(byMap=true){
 close()
 if(!world){portrait();return}
 clearTimeout(flashTimer);$('#flash').style.opacity=0
 resetStick()
 mode('balloon')
 world.startDelivery(byMap)
 $('#action').innerHTML=button('back','Footprints','Keep walking')
}
function start(){
if(locked){show('Our secret PIN','<form><label>Enter four digits<input type="password" name="pass" required inputmode="numeric" maxlength="4" autofocus></label><div role="alert" class="error"></div><button class="primary">Unlock</button></form>');panel.querySelector('form').onsubmit=e=>{e.preventDefault();if(e.target.elements.pass.value===settings.pin){locked=false;close();start()}else $('.error').textContent='Try that PIN again.'};return}
readySound()
if(!touched)sound()
if(!world&&free){free=false;try{world=island($('#scene'),spots,()=>visit(1),()=>deliver())}catch(err){console.warn(err);$('#scene').replaceChildren()}}
mode('play')
if(!world){fallback();return}
world.home();$('#tips').textContent=innerWidth<670?'Walk across the bridge for a surprise':'Use WASD or arrows to cross the bridge for a surprise'
$('#tips').hidden=false;timeout=setTimeout(()=>$('#tips').hidden=true,6200)
}
function fallback(){show('Explore the island','<p style="margin-bottom:20px">3D is unavailable here. Explore the illustrated scenes instead.</p><div class="grid">'+spots.map(([t,k],i)=>button('visit'+i,k,t)).join('')+button('deliver','Gift','A surprise for you')+'</div>')}
const actions={twirl,pauseDance,deliver,portrait,camera:()=>{const wide=world.cameraView();let b=$('[data-do=camera]');b.title=wide?'Close-up':'Wide view';b.setAttribute('aria-label',b.title);b.innerHTML=I(wide?'LocateFixed':'Camera')},close,edit:personalize,add:()=>$('#upload').click(),help,music:sound,home:()=>{close();mode('intro');locked=!!settings.pin},full:async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{flash('Fullscreen is unavailable in this window.')}},map,hearts,album,prev:()=>{pic--;album()},next:()=>{pic++;album()},letter,celebrate,fire,back:()=>mode('play'),go:()=>active===-2?deliver():visit(active)}
document.addEventListener('fullscreenchange',header)
document.addEventListener('click',e=>{let id=e.target.closest('[data-do]')?.dataset.do;if(!id)return;if(id.startsWith('visit'))visit(+id.slice(5));else if(id.startsWith('note'))collect(+id.slice(4));else actions[id]?.()})
$('#start').onclick=()=>start();$('[data-icon]').innerHTML=I('Play')
$('#side').innerHTML=round('help','CircleHelp','How to play')+round('map','Map','Island map')
$('#tags').innerHTML=spots.map(([t,k],i)=>button('visit'+i,k,t)).join('')+notes.map((_,i)=>round('note'+i,'Heart','Read hidden note')).join('')
const tags=Array.from($('#tags').children)
const stick=$('#stick'),knob=$('#stick span')
function resetStick(){movement=[0,0];knob.style.transform=''}
function stickMove(e){let r=stick.getBoundingClientRect(),a=r.width*.35,dx=(e.clientX-r.left-r.width*.5)/a,dy=(e.clientY-r.top-r.height*.5)/a,d=Math.max(1,Math.hypot(dx,dy));movement=[dx/d,dy/d];knob.style.transform='translate('+movement[0]*a+'px,'+movement[1]*a+'px)'}
stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);stickMove(e)}
stick.onpointermove=e=>{if(stick.hasPointerCapture(e.pointerId))stickMove(e)}
stick.onlostpointercapture=resetStick
addEventListener('blur',()=>{keys={};resetStick()})
addEventListener('keydown',e=>{if($('#romance'))return;if(dialog.open){if($('.photo')&&e.key.startsWith('Arrow')){e.preventDefault();if(e.key==='ArrowRight')actions.next();if(e.key==='ArrowLeft')actions.prev()}return}
if(e.key==='Escape'&&state!=='intro'){if(state==='play')actions.home();else actions.back();return}
if(state!=='play')return;keys[e.key.toLowerCase()]=1;if(e.repeat)return;if(e.key==='m')map();if(e.key==='e'&&(active>=0||active===-2))actions.go()})
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=0)
function updateWorld(dt){
let x=movement[0]+(keys.d||keys.arrowright||0)-(keys.a||keys.arrowleft||0),z=movement[1]+(keys.s||keys.arrowdown||0)-(keys.w||keys.arrowup||0)
if(x||z)$('#tips').hidden=true
if(state==='dance'&&!dancePaused){
 const beat=waltz.currentTime
 const delta=beat-lastBeat
 danceClock+=waltz.paused?dt:Math.max(0,delta<-.5?delta+72:delta)
 lastBeat=beat
}
let {near,points,heart,autoBoard,approach,nearBunny,popAt,cruiseTime:elapsed}=world.update(dt,x,z,found,danceClock)
if(state==='boat')cruiseTime=elapsed
if(popAt){
 $('#action').innerHTML=''
 surprise(settings.balloonPhoto,icons,!mute,{...popAt,done:replay=>{
  if(replay)deliver()
  else mode('play')
 }})
 return
}
if(approach){deliver(false);return}
if(state!=='play')return
if(autoBoard>=0){visit(autoBoard);return}
if(heart>=0){collect(heart);return}
let used=[]
points.forEach(([x,y,show],i)=>{const b=tags[i],w=i<spots.length?innerWidth<670?70:82:24;let ok=show&&x>w&&x<innerWidth-w&&y>118&&y<innerHeight-102&&(i<spots.length||!found.includes(i-spots.length))&&!used.some(([a,b,r])=>Math.abs(x-a)<w+r&&Math.abs(y-b)<46)
b.hidden=!ok;if(ok){used.push([x,y,w]);b.style.left=x+'px';b.style.top=y+'px'}})
if(nearBunny&&near===-1){
 active=-2
 if(lastAction!==-2){lastAction=-2;$('#action').innerHTML=button('deliver','Gift','A surprise for you','primary')}
 return
}
active=near;if(near!==lastAction){lastAction=near;$('#action').innerHTML=near===-1?'':button('go',spots[near][1],near===0?'Board Ferris wheel':near===1?'Board yacht':near===5?'Sit together':spots[near][0],'primary');if(near>=0)$('#tips').hidden=true}
}
header()


let bursting=false, last=performance.now(), clock=0, next=0, sparks=[]
const canvas=$('#effects'),ctx=canvas.getContext('2d'),stars=Array.from({length:65},()=>[Math.random(),Math.random(),Math.random()*7,1+Math.random()*2])
function resize(){canvas.width=innerWidth;canvas.height=innerHeight;world?.resize()}
addEventListener('resize',resize);resize()
function effects(t,dt){
const w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h)
if(state==='intro'||state==='final'){
for(const [a,b,c,r] of stars){
let x=a*w+Math.sin(t*.65+c)*6,y=(b*h-t*6+h*1000)%h,alpha=Math.sin(c+t*1.7)*.47+.48
if(y>h*.4&&a>.28&&a<.72)continue
ctx.globalAlpha=alpha;ctx.fillStyle='#ffe5aa';ctx.shadowBlur=8;ctx.shadowColor='#ffc169'
ctx.beginPath();ctx.moveTo(x-r,y);ctx.lineTo(x-r*.2,y-r*.2);ctx.lineTo(x,y-r*1.6);ctx.lineTo(x+r*.2,y-r*.2);ctx.lineTo(x+r,y);ctx.lineTo(x+r*.2,y+r*.2);ctx.lineTo(x,y+r*1.6);ctx.lineTo(x-r*.2,y+r*.2);ctx.fill()
}
ctx.shadowBlur=0;ctx.globalAlpha=1}
if(state==='boat'){
 if(!world&&!dialog.open)cruiseTime+=dt
 const show=cruiseTime-(world?4.4:.3)
 if(show>=0){
  if($('#skyWish').hidden)$('#skyWish').hidden=false
  skyShow(ctx,w,h,show)
 }
}
if(!bursting){sparks.length=0;return}
if(t>next){next=t+.52;let x=(.08+Math.random()*.84)*w,y=(.09+Math.random()*.39)*h,color=['#ffc195','#ffe0f2','#ffc8d8','#ff709e','#9ceaff'][Math.floor(Math.random()*5)]
for(let j=0;j<95;j++){let a=j*2.4,v=Math.random()**.39*Math.min(235,w*.34);sparks.push({x,y,color,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1+Math.random()*.6})}}
ctx.globalCompositeOperation='lighter'
for(let p of sparks){ctx.strokeStyle=p.color;ctx.globalAlpha=Math.min(1,p.life);ctx.lineWidth=1.9;ctx.beginPath();ctx.moveTo(p.x,p.y);p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=78*dt;p.vx*=1-dt*.88;p.vy*=1-dt*.88;ctx.lineTo(p.x+p.vx*.036,p.y+p.vy*.036);ctx.stroke();p.life-=dt}
sparks=sparks.filter(p=>p.life>0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}
function loop(now){
 requestAnimationFrame(loop)
 const maxStep=state==='balloon' ? .42 : state==='play' ? .16 : .24
 const dt=Math.min(maxStep,(now-last)*.001)
 last=now;clock+=dt
 if(world&&!$('#scene').hidden&&!dialog.open&&(state==='balloon'||!$('#romance')))updateWorld(dt)
 effects(clock,dt)
}
requestAnimationFrame(loop)
