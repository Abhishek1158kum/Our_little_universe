import {cinemaCamera} from './beach.js'

// Keep the selected media on this device, outside localStorage's photo budget.
function fileStore(mode,file){
 return new Promise((resolve,reject)=>{
  const request=indexedDB.open('cove-cinema',1)
  request.onupgradeneeded=()=>request.result.createObjectStore('movie')
  request.onerror=request.onblocked=()=>reject(new Error('Storage unavailable'))
  request.onsuccess=()=>{
   const db=request.result,tx=db.transaction('movie',mode),s=tx.objectStore('movie')
   const op=mode==='readonly'?s.get('song'):file?s.put(file,'song'):s.delete('song')
   tx.oncomplete=()=>{db.close();resolve(op.result)}
   tx.onabort=()=>{db.close();reject(tx.error)}
  }
 })
}
let current,ready,save=Promise.resolve()
function savedMovie(){
 return ready??=fileStore('readonly').catch(()=>null).then(f=>current??=f)
}
export async function giftMovie(){
 await savedMovie()
 if(!current)return null
 return new Promise((resolve,reject)=>{
  const reader=new FileReader()
  reader.onerror=()=>reject(reader.error)
  reader.onload=()=>resolve({src:reader.result,type:current.type})
  reader.readAsDataURL(current)
 })
}
export const moviePath='tera-ban-jaunga.mp4'
export function openCinema({settings,custom,art,icons,flash,back,world,mute}){
 const feature={src:custom?.feature||moviePath,type:'video/mp4',name:'Tera Ban Jaunga'}
 const panel=document.createElement('section')
 panel.className='cinema'+(world?'':' illustrated')
 panel.setAttribute('aria-label','Beach cinema')
 panel.innerHTML=`
 <div class="movieScreen">
  <div class="memories"></div>
  <div class="filmTitle">
   <span>Your favourite song</span>
   <h2>Tera Ban Jaunga</h2>
   <div class="filmActions">
    <button class="playMovie primary">${icons.Play}Play video</button>
    <button class="preview">${icons.Play}Play slideshow</button>
   </div>
  </div>
  <div class="projector"></div>
 </div>
 <div class="movieNav">
  <button class="exitMovie">${icons.Footprints}Back to island</button>
  <button class="menuMovie primary">${icons.Film}Cinema menu</button>
  <button class="saved" hidden>${icons.Play}Saved song</button>
  <button class="source primary" hidden>${icons.Music2}<span>Add song</span></button>
  <a class="watchLink" href="https://www.youtube.com/watch?v=0NXnRmoILSs&amp;list=RD0NXnRmoILSs&amp;start_radio=1" target="_blank" rel="noopener noreferrer" aria-label="Mera Humsafar on YouTube (opens in a new tab)" title="Mera Humsafar on YouTube (opens in a new tab)">
     <svg viewBox="0 0 24 18" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M5 1 Q1 1 1 5V13Q1 17 5 17H19Q23 17 23 13V5Q23 1 19 1Z M10 5.2V12.8L16.3 9Z"/></svg>

    </a>
  <input hidden type="file" accept="video/*,audio/*,.m4a,.mp3,.mp4,.webm" aria-label="Select a video or audio file">
  <button class="discard round" hidden aria-label="Remove saved song" title="Remove saved song">${icons.Trash2}</button>
 </div>`
 const get=s=>panel.querySelector(s)
 const screen=get('.movieScreen'),sky=get('.memories'),title=get('.filmTitle'),slide=get('.preview')
 const source=get('.source'),picker=get('input'),player=get('.projector'),discard=get('.discard')
 const watch=get('.watchLink'),menu=get('.menuMovie'),play=get('.playMovie'),saved=get('.saved')
 let extra=custom?.movie||null,resumeAt=0
 function choices(){
  const inMenu=!media
  menu.hidden=inMenu
  source.hidden=!inMenu||!!custom
  saved.hidden=!inMenu||!extra
  discard.hidden=!inMenu||!extra||!!custom
  watch.hidden=!inMenu
  source.querySelector('span').textContent=extra?'Change song':'Add song'
 }
 const frames=settings.pics.length?settings.pics:[art.beach,art.ride,art.boat,art.island]
 const cover=document.createElement('img')
 cover.src=art.beach;cover.alt='';sky.append(cover)
 let index=0,timer,localURL,media,closed=false,rev=0
 document.body.classList.add('watching')
 document.querySelector('main').append(panel)
 function size(){
  const ratio=innerWidth/innerHeight
  const {scale,center}=cinemaCamera(ratio)
  screen.style.width=(innerHeight*scale*5.76+.5)+'px'
  screen.style.top=(center*innerHeight)+'px'
 }
 size();addEventListener('resize',size)
 function picture(src){
  const img=new Image()
  img.alt=''
  img.onload=()=>{
   if(closed||img.dataset.token!==String(rev))return
   const prev=sky.lastElementChild
   sky.append(img)
   if(prev)setTimeout(()=>prev.remove(),1000)
  }
  img.dataset.token=String(++rev)
  img.src=src
 }
 function stopShow(){
  clearInterval(timer);timer=null
  panel.classList.remove('sliding')
 }
 function show(){
  if(timer)return
  panel.classList.add('sliding')
  const advance=()=>picture(frames[index++%frames.length])
  advance();timer=setInterval(advance,5000)
 }
 slide.onclick=()=>{
  if(timer){stopShow();slide.innerHTML=icons.Play+'Play slideshow'}
  else{show();slide.innerHTML=icons.Pause+'Pause slideshow'}
 }
 function clear(){
  rev++;stopShow()
  if(media?.dataset.feature)resumeAt=media.ended?0:media.currentTime
  if(media){media.onplay=media.onpause=media.onerror=media.onloadedmetadata=null;media.pause();media.removeAttribute('src');media.load();media.remove();media=null}
  if(localURL){URL.revokeObjectURL(localURL);localURL=null}
 }
 function reset(){
  clear();index=0;picture(art.beach)
  slide.innerHTML=icons.Play+'Play slideshow'
  play.innerHTML=icons.Play+(resumeAt>.1?'Resume video':'Play video')
  get('h2').textContent='Tera Ban Jaunga'
  slide.hidden=play.hidden=title.hidden=false
  choices()
 }
 function persist(f){
  extra=current=f
  save=save.then(()=>fileStore('readwrite',f)).catch(()=>{if(!closed)flash(f?'Playing for this visit. Device storage unavailable.':'Could not update device storage.')})
 }
 function load(file,selected=false){
  clear()
  const audio=file.type.startsWith('audio/')||/\.(m4a|mp3|aac|wav|flac|ogg)$/i.test(file.name||'')
  const el=media=document.createElement(audio?'audio':'video')
  el.controls=true
  el.playsInline=true
  const featured=file===feature
  el.setAttribute('aria-label',file.name||'Saved song')
  el.muted=mute
  el.preload='metadata'
  if(featured)el.dataset.feature='true'
  title.hidden=!audio
  slide.hidden=play.hidden=true
  if(audio)get('h2').textContent='Our song'
  choices()
  if(audio){
   el.onplay=()=>{title.hidden=true;show()}
   el.onpause=()=>{stopShow();title.hidden=false}
  }
  el.onerror=()=>{
   if(el!==media||closed)return
   reset()
   flash(featured?'Couldn’t load Tera Ban Jaunga. Tap Play video to retry.':'Unable to play this file. Try an MP4 video or MP3 audio.')
  }
  el.onloadedmetadata=()=>{
   if(el!==media||closed)return
   if(selected&&!custom){persist(file);flash('Song added on this device.')}
   if(featured&&resumeAt>0&&resumeAt<el.duration)el.currentTime=resumeAt
  }
  el.src=file.src||(localURL=URL.createObjectURL(file))
  player.replaceChildren(el)
  // Start inside the visitor's click. Native controls remain usable when
  // autoplay with sound requires another tap on this device.
  el.play().catch(error=>{
   if(!closed&&media===el&&error.name==='NotAllowedError')flash('Tap play on the cinema screen.')
  })
 }
 menu.onclick=reset
 play.onclick=()=>load(feature)
 saved.onclick=()=>{if(extra)load(extra)}
 get('.exitMovie').onclick=back
 source.onclick=()=>picker.click()
 picker.onchange=()=>{
  const file=picker.files[0];picker.value=''
  if(!file)return
  if(!file.type.match(/^(video|audio)\//)&&!file.name.match(/\.(webm|mp4|mp3|m4a|mov|wav|ogg)$/i)){flash('Choose a video or audio file.');return}
  load(file,true)
 }
 discard.onclick=()=>{persist(null);reset();flash('Song removed from this browser.')}
 load(custom?.movie||feature)
 if(!custom)savedMovie().then(()=>{if(!closed){extra=current;choices()}})
 return ()=>{closed=true;clear();removeEventListener('resize',size);panel.remove();document.body.classList.remove('watching')}
}
