(()=>{var{sin:Nr,cos:Fr,PI:af}=Math,_h=window.matchMedia("(prefers-reduced-motion: reduce)"),vh=[[-1,.165,.136,"#ff82bd",!0],[1,.226,.121,"#ffd375",!1],[-1,.297,.092,"#ffcc79",!1],[1,.14,.133,"#ffa3cb",!0],[-1,.184,.121,"#b999ff",!1],[1,.276,.101,"#ff91b3",!1]];function Ol(i,t,e,n){i.beginPath(),i.moveTo(t,e-n*1.55),i.quadraticCurveTo(t,e,t+n,e),i.quadraticCurveTo(t,e,t,e+n*1.55),i.quadraticCurveTo(t,e,t-n,e),i.quadraticCurveTo(t,e,t,e-n*1.55),i.fill()}function yh(i,t,e,n){i.save();let r=t/e<.78,s=Math.min(e,t*.83),a=Math.min(1,n*1.3),o=i.createLinearGradient(0,0,0,e*.43);o.addColorStop(0,"#0b0540aa"),o.addColorStop(.65,"#23095260"),o.addColorStop(1,"#36095700"),i.globalAlpha=a,i.fillStyle=o,i.fillRect(0,0,t,e*.43),i.globalCompositeOperation="lighter",i.fillStyle="#ffe5aa";for(let l=0;l<44;l++){let c=_h.matches?.7:.52+.48*Nr(n*2+l*8),h=(.5+.47*Nr(34*l+1))*t,m=e*(.035+.37*(l*.618%1));Math.abs(h-t*.5)<Math.min(.22*e,.34*t)&&m<e*.31||(i.globalAlpha=a*c*.86,Ol(i,h,m,1.2+s*.0035*c))}if(!_h.matches)for(let l=0;l<vh.length;l++){let[c,h,m,p,f]=vh[l],g=(n-.82*l)%4.92;if(g<0||g>2.38)continue;let _=t*.5+c*(r?.412*t:Math.min(.39*t,e*(.415+.041*Nr(l*2)))),d=e*(r?.143+h*.7:.02+h),u=m*s*(r?.74:1);if(i.strokeStyle=i.fillStyle=p,g<.45){let C=(1-g/.45)**1.65;i.globalAlpha=a*(1-C),i.lineWidth=1.55,i.beginPath(),i.moveTo(_,d+e*.19*C),i.lineTo(_,d+e*.224*C+4),i.stroke(),Ol(i,_,d+e*.19*C,3);continue}let b=g-.45,M=u*(1-Math.exp(-b*3.9)),v=u*.24*b*b,T=i.createRadialGradient(_,d,0,_,d,u);T.addColorStop(0,p),T.addColorStop(1,p+"00"),i.globalAlpha=a*.34*Math.exp(-2.4*b),i.fillStyle=T,i.fillRect(_-u,d-u,2*u,2*u),i.fillStyle=p;let E=f?78:104;for(let C=0;C<E;C++){let L=2*af*C/E,w=f?1:.53+.47*(.5+.5*Nr(C*92.42)),x=f?Nr(L)**3:Fr(L)*w,I=f?(-13*Fr(L)+5*Fr(2*L)+2*Fr(3*L)+Fr(4*L))/16:Nr(L)*w,B=_+M*x,D=d+M*I+v,N=(f?.084:.205)*u*Math.exp(-b*1.62);i.globalAlpha=a*Math.min(1,(1.94-b)*.86)*(.82+.18*Fr(C*16+12*b)),i.lineWidth=Math.max(1.2,s*.00265),i.beginPath(),i.moveTo(B,D),i.lineTo(B-x*N,D-I*N-b*u*.027),i.stroke(),C%4===0?Ol(i,B,D,1.45+s*.003):f&&i.fillRect(B-1,D-1,2,2)}}i.restore()}var Us=[[-10.85,-9.65,.68,1,"#c24870","#a73466","#a45954"],[-4.38,-14.39,-.4,.88,"#8463c8","#6349a1","#c07d61"],[-14.52,-3.15,1.08,.86,"#27a298","#207a82","#b46b4c"],[5.16,-14.32,-.35,.86,"#fb8b64","#cb5255","#b66b58"],[-9.68,10.85,2.38,.86,"#e5765e","#bd4958","#ad6e58"],[9.68,10.85,-2.34,.91,"#6076cf","#49438c","#b87663"]],Ns=[[-4.52,15.22,4.4],[4.52,15.22,4.7],[-15.58,6.18,4],[-15.54,-9.4,5],[15.58,6.18,4.2],[11.55,-10.76,4.8],[.32,-17.21,4.4],[16.42,-6.84,4.9]],Fs=[[-4.2,7.12,"#ff9651","#563346","wave"],[8.49,4.76,"#55c5ca","#30203b","balloon"],[-10.7,-.88,"#f77cb0","#a3433b","dance"],[-6.48,-9.12,"#b995ff","#332b4d","wave"],[-8.3,4.46,"#6d91ef","#572b36","balloon"],[6.37,-8.15,"#e3a243","#753141","dance"]],xe={x:20.5+.9,z:-7.9,entry:-4.43,halfWidth:2.1,exitX:20.5+.42,exitZ:-3.32},Ne={x:20.5+5.95,z:2.1,depth:3.55,entry:20.5+.57},Or={z:19.75+3.01,y:4.53,width:5.96,height:2.11,postX:2.53},Br=Array.from({length:7},(i,t)=>19.75+t*2.1),kl=(i,t)=>Math.abs(i)<2.96&&t>0||i<0&&Math.abs(t-2)<3||i>0&&t>-11.16&&t<5.6,zl=Array.from({length:32},(i,t)=>[(20.5-.77)*Math.sin(t*Math.PI/16),(20.5-.77)*Math.cos(t*Math.PI/16)]).filter(([i,t])=>!kl(i,t)),wi=[2.28,19.75-5.18],Vn=[-.49,19.75-1.6],wh=(i,t)=>i>19.75-.36&&t<=19.75-.36,Th=[[.43,19.75+2.3],[-13.9,4.75],[9.45,-5.84]],Eh=[[8.5,1.24],[-25.91+1.57,2],[-6,-4.65+1.45],[0,-10.5+1.76],[4.45,5.15+2.29],[Ne.entry,Ne.z],[xe.x,xe.entry]],Uo=2.42,dr=.936,Bl=2.23-.155-dr,Mh=[[...wi,.46],[4.45,5.15,1.22],[0,-10.5,.59],[-1.3,-10.5,.09],[1.3,-10.5,.09],...Us.map(([i,t,e,n])=>[i,t,2.16*n]),...Ns.map(([i,t])=>[i,t,.45]),...Fs.map(([i,t])=>[i,t,.46]),...zl.map(([i,t])=>[i,t,.18])];function bh(i,t,e,n,r,s){return Math.hypot(Math.max(0,e-i,i-n),Math.max(0,r-t,t-s))}function Sh(i,t){let e=t>18.75&&t<=Br.at(-1)-.82&&Math.abs(i)<=Bl,n=i<-19.35+.86&&i>=-25.91+.92&&Math.abs(t-2)<=Bl,r=i>=20.5-2.1&&i<=Ne.x-Ne.depth-1.39&&Math.abs(t-Ne.z)<=1.44,s=i>=20.5-1.8&&i<=xe.x+.2&&t>=-4.6&&t<=1.29,a=Math.abs(i-xe.x)<xe.halfWidth&&t>=xe.z-1.32&&t<=xe.entry+.06;if(!s&&!a&&!r&&!e&&!n&&Math.hypot(i,t)>20.5-dr-.5||!a&&!s&&i>xe.x-5.55&&t<-4.6&&Math.hypot(i-xe.x,t-xe.z)<5.58)return!1;for(let o of[-1,1])if(Math.hypot(i-2.23*o,Math.min(0,t-19.75))<dr+.148||Math.hypot(Math.max(0,i- -19.35),t-2-2.23*o)<dr+.148)return!1;for(let o=0;o<Mh.length;o++){let[l,c,h]=Mh[o];if((i-l)**2+(t-c)**2<(h+dr)**2)return!1}return!(bh(i,t,-6-3.16,-6+3.16,-4.65-.1,-4.65+.1)<dr||bh(i,t,8.5-4.58,8.5+4.58,-3.48,-.53)<dr)}function Ah(i,t,e){let n=Math.max(1,Math.ceil(Math.hypot(t,e)/.075)),r=!1;for(let s=0;s<n;s++)t&&Sh(i.x+t/n,i.z)&&(i.x+=t/n,r=!0),e&&Sh(i.x,i.z+e/n)&&(i.z+=e/n,r=!0);return r}function Ch(i,t){return t<=xe.entry&&t>=xe.z-1.32&&Math.abs(i-xe.x)<xe.halfWidth?6:i<=-25.91+1.34&&Math.abs(t-2)<=Bl?1:Math.abs(i-8.5)<1.04&&t<1.06&&t>0?0:-1}function Rh({scene:i,group:t,box:e,ball:n,cyl:r,beam:s,ring:a,bake:o,lights:l,heart:c}){let h=t(i,Ne.x,0,Ne.z);h.rotation.y=-Math.PI/2;let m="#9b4756",p="#f6a966",f="#231933",g="!#ffe6a2",_="!#ff71af",d=t(h);r(d,"#f4ac9c",0,-.365,3.05,5.94,6.14,.714,64),r(d,"#ffd0ab",0,-.24,3.05,5.49,5.58,.475,64);for(let[M,v,T]of[[2.12,.006,"#bc4a70"],[2.04,.014,"!#ffe2ad"],[1.96,.022,"#f57793"],[1.79,.03,"#df5377"]]){let E=r(d,T,0,v,3.46,M,M,.012,56);E.scale.z*=.74}for(let M of[-1,1]){let v=M*.51;e(d,m,v,.132,3.64,.99,.19,.76),n(d,"#ffac95",v,.228,3.64,.59,.144,.5),n(d,"#f36983",v,.286,3.64,.58,.134,.48),n(d,"#f98ba0",v,.449,3.99,.58,.374,.189).rotation.x=.18,n(d,"#e7527d",M*1.045,.421,3.68,.138,.164,.401);for(let T=0;T<4;T++){if(M<0&&T>=3)continue;let E=1.33+T*1.31,C=M*(2.58+.17*T);r(d,m,C,.21,E,.106,.147,.42),r(d,g,C,.53,E,.122,.133,.263),r(d,f,C,.74,E,.033,.21,.174,6),n(d,g,C,.832,E,.044)}for(let T=0;T<12;T++){if(M<0&&T>7)continue;let E=.02+T*.51,C=M*(4.21+.5*Math.sin(T*.67)),L=.33+.23*Math.cos(T*1.63)**2;n(d,T%2?"#377969":"#286064",C,.26,E,L,.85*L,L),n(d,T%3?_:g,C-.23*M,.43+L*.39,E,.074)}}e(d,m,0,2.93,-.261,7.74,4.93,.34),e(d,p,0,3.04,-.45,7.42,4.08,.06),e(d,"!#411f54",0,3.04,-.498,7.26,3.94,.06),c(d,0,3.1,-.62,1.92);for(let M of[-1,1]){l(d,[3.61*M,5.03,-.55],[0,5.03,-.55],.46,10);for(let v=0;v<6;v++){let T=M*(1.36+.35*v),E=3.04+.19*Math.sin(v*1.45);n(d,v%2?_:g,T,E,-.555,.069)}}for(let M=0;M<56;M++){let v=M*Math.PI/28;n(d,g,1.61*Math.sin(v)**3,3.29+.091*(13*Math.cos(v)-5*Math.cos(2*v)-2*Math.cos(3*v)-Math.cos(4*v)),-.581,.046)}e(d,"#632945",0,2.96,-.076,6.13,3.62,.14),e(d,g,0,2.96,-.045,5.91,3.39,.11),e(d,f,0,2.96,-.025,5.83,3.31,.11),e(d,"!#432051",0,2.96,.021,5.76,3.24,.03),c(d,0,3,.14,.89);for(let M of[-1,1])for(let v=0;v<9;v++)n(d,g,M*(.72+v*.234),2.96+.17*Math.sin(v*.84),.064,.03);e(d,m,0,.38,0,8.12,.76,.97),e(d,p,0,.79,.03,8.31,.121,1.03),e(d,g,0,.65,.5,7.89,.049,.044),e(d,p,0,5.32,-.03,8.33,.18,.48);for(let M of[-1,1]){let v=M*3.45;r(d,m,M*3.98,2.7,0,.127,.173,5.55),r(d,p,M*3.98,5.43,0,.217,.217,.135),n(d,g,M*3.98,5.62,0,.135),e(d,f,v,1.885,.218,.78,2.06,.545);for(let T of[1.435,2.393]){let E=T<2?.286:.19;a(d,T<2?_:g,v,T,.503,E,.032),n(d,"#4a365c",v,T,.491,E*.86,E*.86,.038),n(d,f,v,T,.53,E*.46,E*.46,.05)}e(d,f,v,3.99,.087,.46,.79,.22),e(d,g,v,3.99,.205,.34,.6,.15);for(let T=0;T<5;T++){let E=M*(.42+T*.765);e(d,"#ab535b",E,.32,.501,.696,.448,.036),n(d,g,E,.315,.53,.042)}for(let T=0;T<14;T++){let C=M*(4+.111*Math.sin(T*1.9)),L=2+T*.265;n(d,T%2?"#35806b":"#35915f",C,L,.198,.222,.23,.14).rotation.z=.53,T%2&&n(d,T%3?_:g,C-.096*M,L+.061,.198+.127,.1)}l(d,[4*M,5.53,.33],[0,5.39,.33],.505,12);for(let T=0;T<3;T++){let E=.91+.054*T;r(d,"!#fff0bf",M*(2.6-T*.23),E,.326,.076,.076,(E-.85)*2),n(d,"!#ffb351",M*(2.6-T*.23),E*2-.85+.069,.038,.078,.038)}}o(d);let u=t(h,0,5.88,.086),b;for(let M=0;M<=48;M++){let v=M*Math.PI/24,T=[.52*Math.sin(v)**3,.035*(13*Math.cos(v)-5*Math.cos(2*v)-2*Math.cos(3*v)-Math.cos(4*v)),0];b&&s(u,"!#ffbadb",b,T,.043),b=T}return o(u),M=>{u.scale.setScalar(1+.048*Math.sin(3*M))}}function No(i){let t=Math.min(.104,i*.139),e=Math.min(.181,.1+.095*i),n=Ne.depth/(1-t/e),r=360/Math.PI*Math.atan(.5/(n*t)),s=.375+.025*Math.max(0,1-i),a=2.8+Math.max(0,.85-i)*1.15;return{distance:n,fov:r,offset:2*(s+(2.96-a)*t)-1,scale:t,center:s,height:a}}function Ih(i,t){return new Promise((e,n)=>{let r=indexedDB.open("cove-cinema",1);r.onupgradeneeded=()=>r.result.createObjectStore("movie"),r.onerror=r.onblocked=()=>n(new Error("Storage unavailable")),r.onsuccess=()=>{let s=r.result,a=s.transaction("movie",i),o=a.objectStore("movie"),l=i==="readonly"?o.get("song"):t?o.put(t,"song"):o.delete("song");a.oncomplete=()=>{s.close(),e(l.result)},a.onabort=()=>{s.close(),n(a.error)}}})}var kr,lf,Ph=Promise.resolve();function Lh(){return lf??(lf=Ih("readonly").catch(()=>null).then(i=>kr??(kr=i)))}async function Dh(){return await Lh(),kr?new Promise((i,t)=>{let e=new FileReader;e.onerror=()=>t(e.error),e.onload=()=>i({src:e.result,type:kr.type}),e.readAsDataURL(kr)}):null}var Vl="tera-ban-jaunga.mp4";function Uh({settings:i,custom:t,art:e,icons:n,flash:r,back:s,world:a,mute:o}){let l={src:t?.feature||Vl,type:"video/mp4",name:"Tera Ban Jaunga"},c=document.createElement("section");c.className="cinema"+(a?"":" illustrated"),c.setAttribute("aria-label","Beach cinema"),c.innerHTML=`
 <div class="movieScreen">
  <div class="memories"></div>
  <div class="filmTitle">
   <span>Your favourite song</span>
   <h2>Tera Ban Jaunga</h2>
   <div class="filmActions">
    <button class="playMovie primary">${n.Play}Play video</button>
    <button class="preview">${n.Play}Play slideshow</button>
   </div>
  </div>
  <div class="projector"></div>
 </div>
 <div class="movieNav">
  <button class="exitMovie">${n.Footprints}Back to island</button>
  <button class="menuMovie primary">${n.Film}Cinema menu</button>
  <button class="saved" hidden>${n.Play}Saved song</button>
  <button class="source primary" hidden>${n.Music2}<span>Add song</span></button>
  <a class="watchLink" href="https://www.youtube.com/watch?v=0NXnRmoILSs&amp;list=RD0NXnRmoILSs&amp;start_radio=1" target="_blank" rel="noopener noreferrer" aria-label="Mera Humsafar on YouTube (opens in a new tab)" title="Mera Humsafar on YouTube (opens in a new tab)">
     <svg viewBox="0 0 24 18" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M5 1 Q1 1 1 5V13Q1 17 5 17H19Q23 17 23 13V5Q23 1 19 1Z M10 5.2V12.8L16.3 9Z"/></svg>

    </a>
  <input hidden type="file" accept="video/*,audio/*,.m4a,.mp3,.mp4,.webm" aria-label="Select a video or audio file">
  <button class="discard round" hidden aria-label="Remove saved song" title="Remove saved song">${n.Trash2}</button>
 </div>`;let h=Q=>c.querySelector(Q),m=h(".movieScreen"),p=h(".memories"),f=h(".filmTitle"),g=h(".preview"),_=h(".source"),d=h("input"),u=h(".projector"),b=h(".discard"),M=h(".watchLink"),v=h(".menuMovie"),T=h(".playMovie"),E=h(".saved"),C=t?.movie||null,L=0;function w(){let Q=!Z;v.hidden=Q,_.hidden=!Q||!!t,E.hidden=!Q||!C,b.hidden=!Q||!C||!!t,M.hidden=!Q,_.querySelector("span").textContent=C?"Change song":"Add song"}let x=i.pics.length?i.pics:[e.beach,e.ride,e.boat,e.island],I=document.createElement("img");I.src=e.beach,I.alt="",p.append(I);let B=0,D,N,Z,U=!1,z=0;document.body.classList.add("watching"),document.querySelector("main").append(c);function O(){let Q=innerWidth/innerHeight,{scale:rt,center:gt}=No(Q);m.style.width=innerHeight*rt*5.76+.5+"px",m.style.top=gt*innerHeight+"px"}O(),addEventListener("resize",O);function at(Q){let rt=new Image;rt.alt="",rt.onload=()=>{if(U||rt.dataset.token!==String(z))return;let gt=p.lastElementChild;p.append(rt),gt&&setTimeout(()=>gt.remove(),1e3)},rt.dataset.token=String(++z),rt.src=Q}function dt(){clearInterval(D),D=null,c.classList.remove("sliding")}function J(){if(D)return;c.classList.add("sliding");let Q=()=>at(x[B++%x.length]);Q(),D=setInterval(Q,5e3)}g.onclick=()=>{D?(dt(),g.innerHTML=n.Play+"Play slideshow"):(J(),g.innerHTML=n.Pause+"Pause slideshow")};function st(){z++,dt(),Z?.dataset.feature&&(L=Z.ended?0:Z.currentTime),Z&&(Z.onplay=Z.onpause=Z.onerror=Z.onloadedmetadata=null,Z.pause(),Z.removeAttribute("src"),Z.load(),Z.remove(),Z=null),N&&(URL.revokeObjectURL(N),N=null)}function ht(){st(),B=0,at(e.beach),g.innerHTML=n.Play+"Play slideshow",T.innerHTML=n.Play+(L>.1?"Resume video":"Play video"),h("h2").textContent="Tera Ban Jaunga",g.hidden=T.hidden=f.hidden=!1,w()}function V(Q){C=kr=Q,Ph=Ph.then(()=>Ih("readwrite",Q)).catch(()=>{U||r(Q?"Playing for this visit. Device storage unavailable.":"Could not update device storage.")})}function q(Q,rt=!1){st();let gt=Q.type.startsWith("audio/")||/\.(m4a|mp3|aac|wav|flac|ogg)$/i.test(Q.name||""),yt=Z=document.createElement(gt?"audio":"video");yt.controls=!0,yt.playsInline=!0;let mt=Q===l;yt.setAttribute("aria-label",Q.name||"Saved song"),yt.muted=o,yt.preload="metadata",mt&&(yt.dataset.feature="true"),f.hidden=!gt,g.hidden=T.hidden=!0,gt&&(h("h2").textContent="Our song"),w(),gt&&(yt.onplay=()=>{f.hidden=!0,J()},yt.onpause=()=>{dt(),f.hidden=!1}),yt.onerror=()=>{yt!==Z||U||(ht(),r(mt?"Couldn\u2019t load Tera Ban Jaunga. Tap Play video to retry.":"Unable to play this file. Try an MP4 video or MP3 audio."))},yt.onloadedmetadata=()=>{yt!==Z||U||(rt&&!t&&(V(Q),r("Song added on this device.")),mt&&L>0&&L<yt.duration&&(yt.currentTime=L))},yt.src=Q.src||(N=URL.createObjectURL(Q)),u.replaceChildren(yt),yt.play().catch(Ht=>{!U&&Z===yt&&Ht.name==="NotAllowedError"&&r("Tap play on the cinema screen.")})}return v.onclick=ht,T.onclick=()=>q(l),E.onclick=()=>{C&&q(C)},h(".exitMovie").onclick=s,_.onclick=()=>d.click(),d.onchange=()=>{let Q=d.files[0];if(d.value="",!!Q){if(!Q.type.match(/^(video|audio)\//)&&!Q.name.match(/\.(webm|mp4|mp3|m4a|mov|wav|ogg)$/i)){r("Choose a video or audio file.");return}q(Q,!0)}},b.onclick=()=>{V(null),ht(),r("Song removed from this browser.")},q(t?.movie||l),t||Lh().then(()=>{U||(C=kr,w())}),()=>{U=!0,st(),removeEventListener("resize",O),c.remove(),document.body.classList.remove("watching")}}var Nh=`
<defs>
  <radialGradient id="creamFur" cx=".4" cy=".28" r=".78"><stop stop-color="#fffef7"/><stop offset=".68" stop-color="#fff0da"/><stop offset="1" stop-color="#eeaf9e"/></radialGradient>
  <radialGradient id="cheek"><stop stop-color="#ff8094"/><stop offset="1" stop-color="#ff8fa4" stop-opacity="0"/></radialGradient>
  <linearGradient id="lilac" x2=".2" y2="1"><stop stop-color="#ead7ff"/><stop offset=".53" stop-color="#bb95ed"/><stop offset="1" stop-color="#8859be"/></linearGradient>
  <linearGradient id="coral" x2=".25" y2="1"><stop stop-color="#ffc9ce"/><stop offset=".5" stop-color="#ff8aa6"/><stop offset="1" stop-color="#e34776"/></linearGradient>
  <linearGradient id="sunset" x2=".18" y2="1"><stop stop-color="#7a52ac"/><stop offset=".55" stop-color="#f18caf"/><stop offset="1" stop-color="#ffce9d"/></linearGradient>
  <linearGradient id="locks" x2=".4" y2="1"><stop stop-color="#703144"/><stop offset=".44" stop-color="#49203a"/><stop offset="1" stop-color="#301636"/></linearGradient>
  <radialGradient id="skin" cx=".5" cy=".5" r=".57"><stop stop-color="#ffe0b4"/><stop offset=".75" stop-color="#ffc195"/><stop offset="1" stop-color="#e88571"/></radialGradient>
  <radialGradient id="latex" cx=".33" cy=".24" r=".79"><stop stop-color="#ffcbec"/><stop offset=".32" stop-color="#ff83bc"/><stop offset=".72" stop-color="#fa3889"/><stop offset=".91" stop-color="#d5196a"/><stop offset="1" stop-color="#ff71b1"/></radialGradient>
  <linearGradient id="roseSilk" x2=".22" y2="1"><stop stop-color="#ffb1ce"/><stop offset=".36" stop-color="#ff619e"/><stop offset=".82" stop-color="#ed296c"/><stop offset="1" stop-color="#b01265"/></linearGradient>
  <path id="tinyLove" d="M0 9 C-3 6 -13 0 -9 -6 Q-5 -12 0 -6 Q5 -12 9 -6 C13 0 3 6 0 9Z"/>
  <path id="spark" d="M0 -14 Q1 -2 10 0 Q1 1 0 14 Q-1 1 -10 0 Q-1 -2 0 -14" fill="#fff1bb"/>
  <path id="heroHeart" d="M0 -117 C-83 -228 -249 -155 -207 -24 C-183 51 -77 131 0 180 C77 131 183 51 207 -24 C249 -155 83 -228 0 -117Z"/>
  <g id="twinkleEye">
   <ellipse rx="10.2" ry="13" fill="#451e39"/><ellipse cy="5.5" rx="6.8" ry="5.5" fill="#8e4c50"/>
   <circle cx="3" cy="-5" r="4.3" fill="white"/><circle cx="-4" cy="4" r="1.9" fill="white"/>
  </g>
  <g id="stickerBow" fill="url(#coral)" stroke="#cd3566" stroke-width="1.6">
    <path d="M0 3 Q-18 -21 -27 -13 Q-33 -5 -27 11 Q-21 18 0 3 Q24 18 27 10 Q33 -9 25 -14 Q16 -20 0 3Z"/>
    <path d="M-7 1 L-21 -4 M5 3 L20 -4" stroke-linecap="round"/><rect x="-6" y="-6" width="13" height="16" rx="5"/>
  </g>
  <g id="foot" stroke="#a96365" stroke-width="2.6">
    <path d="M-15 -20 L-20 -4 Q-26 13 -10 15 L13 15 Q32 13 22 0 Q18 -6 9 -6 L13 -18" fill="url(#creamFur)"/>
    <path d="M-20 6 Q-1 9 23 6 Q27 16 8 16 H-10 Q-19 15 -20 6" fill="#e88ba7"/>
  </g>
  <clipPath id="frameClip"><rect width="236" height="282" rx="8"/></clipPath>
</defs>
<g id="players">
 <g id="keepsake">
  <rect x="-14" y="-14" width="264" height="340" rx="15" fill="#cd8794"/>
  <rect x="-14" y="-18" width="264" height="340" rx="15" fill="#fff7e8" stroke="#ffdbbe" stroke-width="2"/>
  <g clip-path="url(#frameClip)">
  <rect width="236" height="282" fill="url(#sunset)"/>
  <g id="portraitArt">
   <circle cx="38" cy="45" r="18" fill="#fff1bd"/><circle cx="46" cy="38" r="17" fill="#ae6ab0"/>
   <use href="#spark" x="198" y="24"/><use href="#spark" x="24" y="114"/><use href="#spark" x="207" y="191"/>
   <path d="M62 145 C32 69 82 20 140 32 C200 31 214 79 207 147 Q204 175 222 206 C252 270 180 284 135 260 C85 294 30 266 49 207 Q70 183 62 145" fill="url(#locks)"/>
   <path d="M82 184 Q64 223 86 247 M184 175 Q220 231 190 257" stroke="#944759" fill="none" stroke-width="6" stroke-linecap="round"/>
   <path d="M94 201 Q128 186 162 201 Q193 219 203 286 H70 L72 245 L41 212 L63 190 L83 214Z" fill="url(#coral)" stroke="#ba365d" stroke-width="3"/>
   <path d="M108 175 L108 203 Q126 226 144 204 L144 175" fill="url(#skin)"/>
   <path d="M101 202 Q112 216 125 215 Q143 215 150 202 Q154 236 125 220 Q96 234 101 202" fill="#fff3dc"/>
   <path d="M72 104 Q59 177 117 191 C183 202 190 146 187 99 Q151 59 89 74Z" fill="url(#skin)"/>
   <path d="M58 126 Q45 45 120 41 Q201 28 197 142 Q169 138 144 76 Q129 109 58 126" fill="url(#locks)"/>
   <path d="M81 96 Q96 67 133 64 M166 65 Q184 74 187 103" stroke="#9b505b" stroke-width="6" stroke-linecap="round" fill="none"/>
   <use href="#stickerBow" transform="translate(175 56) rotate(31) scale(1.32)"/>
   <ellipse cx="85" cy="154" rx="15" ry="10" fill="url(#cheek)"/><ellipse cx="151" cy="154" rx="17" ry="11" fill="url(#cheek)"/>
   <g id="herEyes"><use href="#twinkleEye" x="95" y="135"/><use href="#twinkleEye" x="143" y="135"/>
   <path d="M87 131 L82 126 M151 132 L156 126" stroke="#451e39" stroke-width="3" stroke-linecap="round"/></g>
   <path d="M109 159 Q117 170 127 159" stroke="#97324c" fill="none" stroke-width="3.7" stroke-linecap="round"/>
   <g id="herHand"><path d="M53 207 L32 177 C21 177 11 165 15 157 Q18 152 25 163 Q17 144 24 143 Q30 140 35 157 Q35 144 41 150 L46 168 L65 195Z" fill="url(#skin)" stroke="#bc685f" stroke-width="2"/>
   <path d="M49 211 L67 194" stroke="#fff5d9" stroke-width="8" stroke-linecap="round"/></g>
   <use href="#tinyLove" fill="#fff6f1" x="129" y="252"/>
  </g>
  <image id="realPortrait" preserveAspectRatio="xMidYMid meet"/>
  </g>
  <path d="M70 301 H96 M140 301 H166" stroke="#ecb5ae" stroke-linecap="round" stroke-width="2"/>
  <use href="#tinyLove" x="118" y="301" fill="#f35685"/>
  <path d="M67 -29 L169 -29 L164 -23 L171 -18 L166 -14 L170 -6 L68 -6 L72 -11 L66 -18 L71 -21Z" fill="#ffc5c6" opacity=".86" transform="rotate(-5 118 -17)"/>
 </g>
 <ellipse id="bunShade" rx="87" ry="12" fill="#250e38" opacity=".42"/>
 <g id="bunny" stroke="#954a60" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round">
  <circle cx="-57" cy="-55" r="25" fill="url(#creamFur)"/>
  <use id="backFoot" href="#foot"/><use id="frontFoot" href="#foot"/>
  <path d="M-39 -112 Q-86 -36 -42 -25 Q-2 -16 44 -27 Q65 -40 39 -108" fill="url(#lilac)"/>
  <path d="M-44 -33 Q0 -24 47 -36" stroke="#e3c4ff" stroke-width="4" fill="none"/>
  <path d="M-32 -97 Q-68 -77 -73 -105 Q-77 -132 -44 -134 L40 -115 L47 -95 Q17 -78 -32 -97Z" fill="#a571d9"/>
  <path d="M27 -95 Q8 -67 -42 -53" stroke="#955056" stroke-width="11" fill="none"/>
  <path d="M27 -95 Q8 -67 -42 -53" stroke="#ffac65" stroke-width="6" fill="none"/>
  <rect x="-65" y="-69" width="53" height="41" rx="10" fill="#e88947" transform="rotate(9 -35 -52)"/>
  <path d="M-63 -65 Q-37 -26 -11 -60" fill="#ffc476"/><use href="#tinyLove" transform="translate(-38 -51) scale(.63)" fill="#fff0ca" stroke="none"/>
  <g id="freeArm"><path d="M0 0 Q-10 20 3 38" stroke="#9751a4" stroke-width="28" fill="none"/><path d="M0 0 Q-10 20 3 38" stroke="#cc9df4" stroke-width="23" fill="none"/><ellipse cx="4" cy="39" rx="14" ry="15" fill="url(#creamFur)"/></g>
  <g id="bunHead">
   <g id="farEar">
    <path d="M-19 2 C-83 -64 -64 -138 -33 -110 Q-13 -95 1 -8Z" fill="url(#creamFur)"/>
    <path d="M-27 -25 Q-65 -106 -42 -97 Q-27 -88 -17 -31Z" fill="url(#coral)" stroke="none"/>
   </g>
   <g id="nearEar">
    <path d="M0 0 C2 -74 28 -141 54 -104 C73 -73 42 -17 27 7Z" fill="url(#creamFur)"/>
    <path d="M15 -27 Q30 -111 46 -96 Q58 -77 28 -24Z" fill="url(#coral)" stroke="none"/>
   </g>
   <path d="M-80 -10 C-76 -92 67 -97 78 -11 C103 46 48 63 2 61 C-55 64 -109 40 -80 -10Z" fill="url(#creamFur)"/>
   <path d="M-32 -65 Q-51 -89 -11 -73 Q-17 -98 16 -72" fill="#fff6e7"/>
   <ellipse cx="-39" cy="24" rx="23" ry="13" fill="url(#cheek)" stroke="none"/><ellipse cx="65" cy="21" rx="18" ry="12" fill="url(#cheek)" stroke="none"/>
   <g id="bunEyes" stroke="none"><use href="#twinkleEye" x="-20" y="1"/><use href="#twinkleEye" x="51" y="1"/></g>
   <path d="M7 14 Q16 11 23 14 Q22 21 15 22 Q9 20 7 14" fill="#9f4c58" stroke="none"/>
   <path d="M15 21 Q14 32 4 26 M15 21 Q18 32 27 25" fill="none" stroke-width="3.6" stroke="#642c40"/>
   <path d="M-46 22 l-3 5 M-37 22 l-3 5 M61 21 l-3 5 M69 21 l-3 5" stroke="#fff4d7" stroke-width="2.3"/>
   <path d="M-56 -53 L-50 -41 L-36 -39 L-46 -29 L-45 -15 L-58 -22 L-70 -17 L-67 -31 L-76 -42 L-62 -42Z" fill="#ffdb77" stroke="#d78650"/>
  </g>
  <g id="givingArm"><rect x="-7" y="-15" width="49" height="30" rx="15" fill="url(#lilac)"/><path d="M31 -12 V12" stroke="#e9cdff" stroke-width="5"/><ellipse cx="47" cy="0" rx="16" ry="14" fill="url(#creamFur)"/></g>
 </g>
</g>
<g id="stringGroup">
 <path id="cord" stroke="#fff1cb" stroke-width="2.5" fill="none" stroke-linecap="round"/>
 <g id="grip"><use href="#stickerBow" transform="scale(.43)"/></g>
</g>
<g id="prettyBalloon">
 <path d="M-1 71 L-10 84 Q0 89 11 84 L4 71Z" fill="#f5297f" stroke="#ff9dc4" stroke-width="1.6"/>
 <path d="M0 73 C-20 73 -63 34 -63 -10 C-63 -94 62 -101 62 -10 C62 34 20 73 0 73Z" fill="url(#latex)" stroke="#ffc0d9" stroke-width="2.5"/>
 <path d="M-42 -21 Q-37 -44 -15 -50" fill="none" stroke="#fff9fc" stroke-width="11" stroke-linecap="round" opacity=".82"/>
 <circle cx="-44" cy="-2" r="4" fill="#fff" opacity=".9"/>
 <use href="#tinyLove" transform="translate(15 3) rotate(-12) scale(1.78)" fill="#fff2f3" opacity=".92"/>
 <path d="M21 53 Q40 40 48 17" stroke="#ffaece" opacity=".76" stroke-width="4" stroke-linecap="round" fill="none"/>
 <use href="#stickerBow" transform="translate(0 76) scale(.63)"/>
</g>
<g id="handGleam"><use href="#spark" x="-14" y="-15"/><use href="#spark" transform="translate(17 7) scale(.76)"/><use href="#spark" transform="translate(10 -18) scale(.48)"/></g>
<g id="bigLove">
 <use href="#heroHeart" fill="url(#roseSilk)" stroke="#ffcbdc" stroke-width="4.5"/>
 <use href="#heroHeart" transform="scale(.939)" fill="none" stroke="#ffe2de" stroke-width="2.5" stroke-dasharray="3 8" stroke-linecap="round"/>
 <path d="M-176 -81 Q-166 -128 -119 -135" fill="none" stroke="white" stroke-width="12" stroke-linecap="round" opacity=".56"/>
 <circle cx="-178" cy="-55" r="5" fill="white" opacity=".55"/>
 <g fill="#fff3cc"><use href="#tinyLove" y="-80"/><use href="#spark" x="147" y="-92"/><use href="#spark" x="-55" y="88"/><use href="#spark" x="55" y="83"/></g>
 <text id="loveWords" text-anchor="middle" fill="#fff8e8" font-family="Swash,Georgia,serif"><tspan x="0" y="0" font-size="64">I love you</tspan> <tspan x="0" y="49" font-size="30">mera kuchu puchu</tspan></text>
</g>`;var Fh="http://www.w3.org/2000/svg",Fo=i=>Math.max(0,Math.min(1,i)),cf=i=>i*i*(3-2*i),bn=(i,t,e)=>i+(t-i)*e,Ye=(i,t,e)=>cf(Fo((i-t)/(e-t))),{sin:Re,cos:zr,PI:ei}=Math;function Oh(i,t){let e=i.querySelector("#balloonPhoto"),n=t?{...t}:null;e.innerHTML=`<div class="photoTitle">Balloon surprise</div>
 <input type="file" accept="image/*" hidden id="choosePortrait">
 <div class="row"><button type="button" id="browsePortrait"></button><button type="button" id="clearPortrait">Remove</button></div>
 <div class="small" id="portraitStatus" role="status"></div>
 <button type="button" id="handTarget" aria-label="Place the string at her hand. Use the arrow keys to adjust."><img alt="Surprise portrait"><span></span></button>`;let r=e.querySelector("input"),s=e.querySelector("#browsePortrait"),a=e.querySelector("#clearPortrait"),o=e.querySelector("#handTarget"),l=o.querySelector("span"),c=o.querySelector("img"),h=e.querySelector("#portraitStatus");function m(f,g){n.x=Fo(f),n.y=Fo(g),l.style.left=100*n.x+"%",l.style.top=100*n.y+"%"}function p(){s.textContent=n?"Change photo":"Add surprise photo",o.hidden=a.hidden=!n,h.textContent=n?"Tap her hand to place the balloon string.":"An illustrated portrait plays until you choose a photo.",n?(c.src=n.src,m(n.x,n.y)):c.removeAttribute("src")}return s.onclick=()=>r.click(),a.onclick=()=>{n=null,p()},r.onchange=async()=>{let f=r.files[0];if(!f)return;let g=Array.from(i.querySelectorAll("button:not(:disabled)"));g.forEach(_=>_.disabled=!0),h.textContent="Preparing your photo\u2026";try{let _=await createImageBitmap(f),d=document.createElement("canvas"),u=Math.min(1,1080/Math.max(_.width,_.height));d.width=Math.max(1,Math.round(_.width*u)),d.height=Math.max(1,Math.round(_.height*u)),d.getContext("2d").drawImage(_,0,0,d.width,d.height),_.close(),n={src:d.toDataURL("image/jpeg",.86),aspect:d.width/d.height,x:.25,y:.68},p()}catch{h.textContent="Couldn\u2019t read that photo. Please choose a JPG or PNG."}finally{r.value="",g.forEach(_=>_.disabled=!1)}},o.onclick=f=>{if(!f.detail)return;let g=c.getBoundingClientRect();m((f.clientX-g.left)/g.width,(f.clientY-g.top)/g.height)},o.onkeydown=f=>{f.key.startsWith("Arrow")&&(f.preventDefault(),m(n.x+.01*((f.key==="ArrowRight")-(f.key==="ArrowLeft")),n.y+.01*((f.key==="ArrowDown")-(f.key==="ArrowUp"))))},p(),()=>n}var Ti;function Oo(){try{let i=window.AudioContext||window.webkitAudioContext;Ti??(Ti=new i),Ti.state==="suspended"&&Ti.resume().catch(()=>{})}catch{}}function hf(){if(!Ti||Ti.state!=="running")return;let i=Ti.currentTime,t=Ti.createGain(),e=Ti.createOscillator();e.frequency.setValueAtTime(670,i),e.frequency.exponentialRampToValueAtTime(110,i+.105),t.gain.setValueAtTime(.001,i),t.gain.exponentialRampToValueAtTime(.23,i+.005),t.gain.exponentialRampToValueAtTime(1e-4,i+.145),e.connect(t).connect(Ti.destination),e.start(i),e.stop(i+.15)}function Hl(i,t,e,n=null){let r=document.createElement("dialog");r.id="romance",r.setAttribute("aria-label","A surprise for you"),r.innerHTML=`<div class="velvet"></div><canvas aria-hidden="true"></canvas>
 <svg class="stage" xmlns="${Fh}" aria-hidden="true">${Nh}</svg>
 <div class="surpriseTools"><button class="round" id="popSound"></button><button class="round" id="endSurprise" aria-label="Close surprise">${t.X}</button></div>
 <div class="srText" role="status"></div>
 <button hidden class="primary" id="again">${t.RotateCcw}Play again</button>`;let s=!1;if(n){r.classList.add("inGame");let _t=document.createElement("div");if(_t.className="afterBalloon",_t.innerHTML='<button id="continueWalking">'+t.Footprints+"Keep walking</button>",_t.append(r.querySelector("#again")),_t.querySelector("#continueWalking").onclick=()=>r.close(),r.append(_t),r.querySelector("#popSound").hidden=!0,i){let ot=document.createElementNS(Fh,"g");ot.innerHTML='<clipPath id="miniCircle"><circle cy="-67" r="40"/></clipPath><circle cy="-67" r="43" fill="#fff1dc"/><image x="-40" y="-107" width="80" height="80" preserveAspectRatio="xMidYMid slice" clip-path="url(#miniCircle)"/>',ot.querySelector("image").setAttribute("href",i.src),r.querySelector("#bigLove").append(ot),ot.setAttribute("transform","translate(0 -28) scale(.76)"),r.querySelector("#loveWords").setAttribute("transform","translate(0 5) scale(.94)")}}document.body.append(r);let a=_t=>r.querySelector("#"+_t),o=r.querySelector("svg.stage"),l=r.querySelector("canvas"),c=l.getContext("2d"),h=a("again"),m=r.querySelector("[role=status]"),p=a("popSound"),f=new Map,g=_t=>(f.has(_t)||f.set(_t,a(_t)),f.get(_t)),_=(_t,ot,P,ne=0,Bt=1)=>g(_t).setAttribute("transform","translate("+ot+" "+P+") rotate("+ne+") scale("+Bt+")"),d=(_t,ot)=>g(_t).setAttribute("opacity",Fo(ot)),u=matchMedia("(prefers-reduced-motion: reduce)").matches,b=e;function M(){p.innerHTML=b?t.Volume2:t.VolumeX,p.setAttribute("aria-label",b?"Mute pop":"Enable pop"),b&&Oo()}p.onclick=()=>{b=!b,M()},M(),r.showModal(),a("endSurprise").onclick=()=>r.close();let v={x:31,y:161};if(i){let _t=Math.min(236,282*i.aspect),ot=_t/i.aspect,P=(236-_t)/2,ne=(282-ot)/2,Bt=a("realPortrait");for(let[kt,Ct]of Object.entries({x:P,y:ne,width:_t,height:ot,href:i.src}))Bt.setAttribute(kt,Ct);d("portraitArt",0),v.x=P+_t*i.x,v.y=ne+ot*i.y}let T,E,C,L,w,x,I;function B(){let _t=r.clientWidth,ot=r.clientHeight;L=Math.min(_t/586,ot/745,1.7),T=_t/L,E=ot/L,o.setAttribute("viewBox",[0,0,T,E].join(" ")),C=E*.52+Math.min(325,E*.305),x=E*.46,I=Math.min(T/570,E/(ot<540?650:585),1.83),w=Math.min(devicePixelRatio||1,2,2300/Math.max(_t,ot)),l.width=Math.round(_t*w),l.height=Math.round(ot*w),c.setTransform(L*w,0,0,L*w,0,0),u&&q&&Ht(performance.now())}let D=a("heroHeart"),N=D.getTotalLength(),Z=new Path2D(a("tinyLove").getAttribute("d")),U=Array.from({length:98},()=>[Math.random(),Math.random(),Math.random()*6,Math.random()*2+.9]),z=["#ffe1f1","#ff76aa","#fff9fb","#ff4e91","#ffffff","#ffb6cb"],O=u?52:146,at=Array.from({length:O},(_t,ot)=>{let P=ot*2.399963,ne=Math.sqrt(Math.random()),Bt=D.getPointAtLength(N*ot/O);return{a:P,speed:.7+.5*Math.random(),delay:.65*Math.random(),dx:zr(P)*ne,dy:Re(P)*ne,x:Bt.x,y:Bt.y,r:.6+Math.random()*.87,col:z[ot%z.length]}}),dt=7.75,J=14.15,st,ht,V,q,Q=0,rt=!1;B();function gt(){b&&Oo(),h.hidden=!0,V=q=!1,Q=0,m.textContent=n?"The balloon bursts into pink and white hearts.":"A bunny brings a pink balloon to the portrait. It floats up and bursts into hearts.",a("endSurprise").focus({preventScroll:!0}),cancelAnimationFrame(ht),st=performance.now()-(n?dt*1e3:0),Ht(st)}function yt(){document.hidden?(Q=performance.now(),cancelAnimationFrame(ht)):Q&&(st+=performance.now()-Q,Q=0,ht=requestAnimationFrame(Ht))}function mt(){rt=!0,cancelAnimationFrame(ht),removeEventListener("resize",B),document.removeEventListener("visibilitychange",yt),r.remove(),n&&n.done(s)}r.addEventListener("close",mt,{once:!0}),addEventListener("resize",B),document.addEventListener("visibilitychange",yt),h.onclick=n?()=>{s=!0,r.close()}:gt;function Ht(_t){if(rt||!r.open)return;let ot=(_t-st)*.001,P=u?0:ot,ne=Ye(ot,0,.56),Bt=Ye(ot,9.7,11.7),kt=T/2,Ct=kt-21,Yt=C-326-6*Ye(ot,3.97,4.4)*(1-Ye(ot,5.37,5.89)),Et=n?n.y*E:Math.max(106,E*.144);if(!n&&(ot<11.9||!V)){let K=Ct+v.x,Y=Yt+v.y,nt=Ye(ot,0,3.18),lt=Re(ei*nt)**.45,vt=Ye(ot,4.7,5.23)*(1-Ye(ot,8.42,9.2)),Mt=nt*ei*10,oe=u?kt-134:bn(-125,kt-134,nt),xt=u?0:Math.abs(Re(Mt))*12*lt+Re(P*3)*2,Lt=C-xt;d("players",ne*(1-Bt)),_("keepsake",Ct,Yt+(1-ne)*25),_("bunShade",oe,C-2,0,.93-.09*lt),_("bunny",oe,Lt);for(let le of[-1,1]){let jt=le*Re(Mt)*lt;_(le===1?"frontFoot":"backFoot",le*23+jt*19,-16-Math.max(0,le*zr(Mt))*13*lt,-jt*18)}let Wt=Ye(ot,2.6,3.47)*(1-Ye(ot,4.08,4.85)),Zt=Ye(ot,4.92,7.54);_("bunHead",0,-154,3*Re(Mt)*lt-4*Wt-13*Zt+Re(P*2)),_("farEar",-25,-49,6*Re(Mt+.5)*lt+4*zr(P*2)),_("nearEar",7,-51,5*Re(Mt-.6)*lt-4*zr(P*2));let Ut=le=>1-.94*Math.exp(-Math.pow(((ot+le)%3.54-1.58)/.077,2));g("bunEyes").setAttribute("transform","translate(0 "+-4*Zt+") scale(1 "+Ut(0)+")"),g("herEyes").setAttribute("transform","translate(0 135) scale(1 "+Ut(.73)+") translate(0 -135)"),_("freeArm",-48,-84,23+Re(Mt)*lt*35+vt*(113+Re(P*8)*19));let ae=-18-21*Wt+75*Ye(ot,4.1,4.85)+Re(P*3)*3;_("givingArm",35,-76,ae);let Ft=oe+35+47*zr(ae*ei/180),ue=Lt-76+47*Re(ae*ei/180),F=Ye(ot,3.23,4.32),wt=Ye(ot,5.38,dt),X=Ye(ot,5.38,6.27),ut=bn(Ft,K,F),Dt=bn(ue,Y,F)-24*Re(F*ei);i||g("herHand").setAttribute("transform","rotate("+X*-14+" 57 197)");let Rt=v.x>118?1:-1,Kt=Ct+(Rt===1?211:25),Ee=bn(bn(Ft+25,Kt,F),kt,wt)+(u?0:Re(P*3)*8*(1-wt)+Re(wt*ei*2)*25),Je=Math.max(Et+63,Math.min(Y-167,Yt-67)),fe=bn(bn(ue-221,Je,F)+Re(P*3.3)*6,Et,wt),qt=bn(ut,Ee-9+12*Re(P*4),X),We=bn(Dt,fe+185,X),ve=Re(P*2)*4*(1-wt),mn=Ee-Re(ve*ei/180)*75;g("cord").setAttribute("d","M"+mn+" "+(fe+73)+" Q"+((mn+qt)*.5+15*Re(P*2.55)+Rt*48*F*(1-X))+" "+(We+fe+72)*.5+" "+qt+" "+We),_("grip",qt,We),_("handGleam",K,Y,0,.85+.18*Re(P*7)),d("handGleam",Ye(ot,3.98,4.4)*(1-Ye(ot,5.48,5.9)));let tn=Ye(ot,dt-.18,dt);_("prettyBalloon",Ee,fe,ve,1+.13*tn),d("prettyBalloon",ot<dt?1:0),d("stringGroup",1-Ye(ot,dt,dt+.2))}else d("players",0),d("prettyBalloon",0),d("stringGroup",0),d("handGleam",0);ot>=dt&&!V&&(V=!0,b&&hf());let A=Ye(ot,12.17,13.39),y=Ye(ot,12.96,13.9),W=u?1:1+.016*Re(P*3.4)*A;_("bigLove",kt,x,0,I*(.89+.11*A)*W),d("bigLove",A),d("loveWords",y),c.clearRect(0,0,T,E);for(let[K,Y,nt,lt]of U){let vt=.57+.38*Re(P*1.6+nt);c.globalAlpha=vt,c.fillStyle=nt<3?"#ffdea8":"#fff1f2",c.beginPath(),c.arc(K*T,Y*E,lt,0,ei*2),c.fill(),nt>5&&(c.fillRect(K*T-.8,Y*E-5*lt,1.6,10*lt),c.fillRect(K*T-3*lt,Y*E-.8,6*lt,1.6))}if(c.globalAlpha=1,V){let K=ot-dt;K<.48&&(c.strokeStyle="rgba(255,221,233,"+(1-K/.48)+")",c.lineWidth=4,c.beginPath(),c.arc(kt,Et,66+K*188,0,2*ei),c.stroke());for(let Y of at){let nt=1-Math.exp(-K*4.4),lt=Math.max(0,K-.39*Y.speed),vt=Ye(ot,10.49+Y.delay,12.68+Y.delay),Mt=u?.35:1,oe=(n?T*n.x:kt)+Mt*nt*(Y.dx*Math.min(T*.46,720)+Re(P*2+Y.a)*35),xt=Et+nt*Y.dy*Math.min(125,E*.13)+Math.min(E*.67,lt*E*.151*Y.speed)+Re(P*2+Y.a)*8,Lt=Re(vt*ei)*Mt,Wt=Re(P*1.8+Y.a),Zt=1.02+.135*A+.044*Wt*A,Ut=bn(oe,kt+Y.x*Zt*I*W,vt)+zr(Y.a)*Lt*85,ae=bn(xt,x+Y.y*Zt*I*W,vt)+Re(Y.a)*Lt*65,Ft=Y.r*bn(1.22,.77,vt)*bn(1,.75+.21*Wt,A);c.save(),c.translate(Ut,ae),c.rotate((.48*Re(P*2+Y.a)+Y.dx*.6)*Mt),c.scale(Ft,Ft),c.fillStyle=Y.col,c.globalAlpha=(1-.56*A)*bn(.62,1,.5+.5*Wt),c.fill(Z),c.restore()}}ot>=J&&!q&&(q=!0,h.hidden=!1,m.textContent=a("loveWords").textContent),(!q||!u)&&(ht=requestAnimationFrame(Ht))}gt()}var Os={Film:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"></rect><path d="M7 3v18"></path><path d="M3 7.5h4"></path><path d="M3 12h18"></path><path d="M3 16.5h4"></path><path d="M17 3v18"></path><path d="M17 7.5h4"></path><path d="M17 16.5h4"></path></svg>',Heart:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>',Map:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"></path><path d="M15 5.764v15"></path><path d="M9 3.236v15"></path></svg>',Camera:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg>',Sparkles:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path><path d="M20 3v4"></path><path d="M22 5h-4"></path><path d="M4 17v2"></path><path d="M5 18H3"></path></svg>',WandSparkles:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"></path><path d="m14 7 3 3"></path><path d="M5 6v4"></path><path d="M19 14v4"></path><path d="M10 2v2"></path><path d="M7 8H3"></path><path d="M21 16h-4"></path><path d="M11 3H9"></path></svg>',Settings2:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7h-9"></path><path d="M14 17H5"></path><circle cx="17" cy="17" r="3"></circle><circle cx="7" cy="7" r="3"></circle></svg>',PencilLine:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"></path><path d="m15 5 3 3"></path></svg>',Volume2:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"></path><path d="M16 9a5 5 0 0 1 0 6"></path><path d="M19.364 18.364a9 9 0 0 0 0-12.728"></path></svg>',VolumeX:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"></path><line x1="22" x2="16" y1="9" y2="15"></line><line x1="16" x2="22" y1="9" y2="15"></line></svg>',Maximize:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3"></path><path d="M21 8V5a2 2 0 0 0-2-2h-3"></path><path d="M3 16v3a2 2 0 0 0 2 2h3"></path><path d="M16 21h3a2 2 0 0 0 2-2v-3"></path></svg>',Minimize:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v3a2 2 0 0 1-2 2H3"></path><path d="M21 8h-3a2 2 0 0 1-2-2V3"></path><path d="M3 16h3a2 2 0 0 1 2 2v3"></path><path d="M16 21v-3a2 2 0 0 1 2-2h3"></path></svg>',Play:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>',X:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>',Mail:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>',FerrisWheel:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2"></circle><path d="M12 2v4"></path><path d="m6.8 15-3.5 2"></path><path d="m20.7 7-3.5 2"></path><path d="M6.8 9 3.3 7"></path><path d="m20.7 17-3.5-2"></path><path d="m9 22 3-8 3 8"></path><path d="M8 22h8"></path><path d="M18 18.7a9 9 0 1 0-12 0"></path></svg>',Ship:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10.189V14"></path><path d="M12 2v3"></path><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"></path><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76"></path><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"></path></svg>',Images:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 22H4a2 2 0 0 1-2-2V6"></path><path d="m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18"></path><circle cx="12" cy="8" r="2"></circle><rect width="16" height="16" x="6" y="2" rx="2"></rect></svg>',House:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>',Star:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>',Gift:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"></rect><path d="M12 8v13"></path><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"></path><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"></path></svg>',Check:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"></path></svg>',Download:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" x2="12" y1="15" y2="3"></line></svg>',Plus:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>',Trash2:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path><line x1="10" x2="10" y1="11" y2="17"></line><line x1="14" x2="14" y1="11" y2="17"></line></svg>',Moon:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>',HelpCircle:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><path d="M12 17h.01"></path></svg>',CircleHelp:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><path d="M12 17h.01"></path></svg>',Footprints:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"></path><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"></path><path d="M16 17h4"></path><path d="M4 13h4"></path></svg>',BookHeart:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8.2A2.22 2.22 0 0 0 13.8 6c-.8 0-1.4.3-1.8.9-.4-.6-1-.9-1.8-.9A2.22 2.22 0 0 0 8 8.2c0 .6.3 1.2.7 1.6A226.652 226.652 0 0 0 12 13a404 404 0 0 0 3.3-3.1 2.413 2.413 0 0 0 .7-1.7"></path><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"></path></svg>',LocateFixed:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="2" x2="5" y1="12" y2="12"></line><line x1="19" x2="22" y1="12" y2="12"></line><line x1="12" x2="12" y1="2" y2="5"></line><line x1="12" x2="12" y1="19" y2="22"></line><circle cx="12" cy="12" r="7"></circle><circle cx="12" cy="12" r="3"></circle></svg>',PartyPopper:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.8 11.3 2 22l10.7-3.79"></path><path d="M4 3h.01"></path><path d="M22 8h.01"></path><path d="M15 2h.01"></path><path d="M22 20h.01"></path><path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"></path><path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17"></path><path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7"></path><path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"></path></svg>',LockKeyhole:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="16" r="1"></circle><rect x="3" y="10" width="18" height="12" rx="2"></rect><path d="M7 10V7a5 5 0 0 1 10 0v3"></path></svg>',RotateCcw:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>',ChevronLeft:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"></path></svg>',ChevronRight:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"></path></svg>',Music2:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="18" r="4"></circle><path d="M12 18V2l7 4"></path></svg>',Aperture:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="m14.31 8 5.74 9.94"></path><path d="M9.69 8h11.48"></path><path d="m7.38 12 5.74-9.94"></path><path d="M9.69 16 3.95 6.06"></path><path d="M14.31 16H2.83"></path><path d="m16.62 12-5.74 9.94"></path></svg>',MapPin:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>',Compass:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"></path><circle cx="12" cy="12" r="10"></circle></svg>',ImagePlus:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 5h6"></path><path d="M19 2v6"></path><path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5"></path><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path><circle cx="9" cy="9" r="2"></circle></svg>',Pause:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="4" width="4" height="16" rx="1"></rect><rect x="6" y="4" width="4" height="16" rx="1"></rect></svg>'};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Pa="175";var uu=0,Mc=1,du=2;var bc=1,fu=2,ai=3,Di=0,un=1,li=2,Bi=0,_r=1,Sc=2,wc=3,Tc=4,pu=5,rr=100,mu=101,gu=102,xu=103,_u=104,vu=200,yu=201,Mu=202,bu=203,oa=204,aa=205,Su=206,wu=207,Tu=208,Eu=209,Au=210,Cu=211,Ru=212,Pu=213,Iu=214,Ia=0,La=1,Da=2,vr=3,Ua=4,Na=5,Fa=6,Oa=7,Ec=0,Lu=1,Du=2,ki=0,Uu=1,Nu=2,Fu=3,Ou=4,Bu=5,ku=6,zu=7;var Ac=300,Sr=301,wr=302,Ba=303,ka=304,go=306,la=1e3,ir=1001,ca=1002,wn=1003,Vu=1004;var xo=1005;var Xn=1006,za=1007;var ar=1008;var ci=1009,Cc=1010,Rc=1011,ps=1012,Va=1013,lr=1014,qn=1015,ms=1016,Ha=1017,Ga=1018,gs=1020,Pc=35902,Ic=1021,Lc=1022,On=1023,Dc=1024,Uc=1025,ns=1026,xs=1027,Wa=1028,Xa=1029,Nc=1030,qa=1031;var Ya=1033,_o=33776,vo=33777,yo=33778,Mo=33779,Za=35840,Ja=35841,$a=35842,Ka=35843,Qa=36196,ja=37492,tl=37496,el=37808,nl=37809,il=37810,rl=37811,sl=37812,ol=37813,al=37814,ll=37815,cl=37816,hl=37817,ul=37818,dl=37819,fl=37820,pl=37821,bo=36492,ml=36494,gl=36495,Fc=36283,xl=36284,_l=36285,vl=36286;var Ys=2300,ha=2301,sa=2302,uc=2400,dc=2401,fc=2402;var Hu=3200,Gu=3201;var Oc=0,Wu=1,zi="",_n="srgb",yr="srgb-linear",Zs="linear",Ie="srgb";var xr=7680;var pc=519,Xu=512,qu=513,Yu=514,Bc=515,Zu=516,Ju=517,$u=518,Ku=519,mc=35044;var kc="300 es",ii=2e3,Js=2001;var Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bh=1234567,Xs=Math.PI/180,is=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function zc(i,t){return(i%t+t)%t}function uf(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function df(i,t,e){return i!==t?(e-i)/(t-i):0}function qs(i,t,e){return(1-e)*i+e*t}function ff(i,t,e,n){return qs(i,t,1-Math.exp(-e*n))}function pf(i,t=1){return t-Math.abs(zc(i,t*2)-t)}function mf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function gf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function xf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function _f(i,t){return i+Math.random()*(t-i)}function vf(i){return i*(.5-Math.random())}function yf(i){i!==void 0&&(Bh=i);let t=Bh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mf(i){return i*Xs}function bf(i){return i*is}function Sf(i){return(i&i-1)===0&&i!==0}function wf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Tf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ef(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),m=s((t-n)/2),p=a((t-n)/2),f=s((n-t)/2),g=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*m,l*p,o*c);break;case"YZY":i.set(l*p,o*h,l*m,o*c);break;case"ZXZ":i.set(l*m,l*p,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ts(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Yn={DEG2RAD:Xs,RAD2DEG:is,generateUUID:_s,clamp:me,euclideanModulo:zc,mapLinear:uf,inverseLerp:df,lerp:qs,damp:ff,pingpong:pf,smoothstep:mf,smootherstep:gf,randInt:xf,randFloat:_f,randFloatSpread:vf,seededRandom:yf,degToRad:Mf,radToDeg:bf,isPowerOfTwo:Sf,ceilPowerOfTwo:wf,floorPowerOfTwo:Tf,setQuaternionFromProperEuler:Ef,normalize:xn,denormalize:ts},_e=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class i{constructor(t,e,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],m=n[7],p=n[2],f=n[5],g=n[8],_=r[0],d=r[3],u=r[6],b=r[1],M=r[4],v=r[7],T=r[2],E=r[5],C=r[8];return s[0]=a*_+o*b+l*T,s[3]=a*d+o*M+l*E,s[6]=a*u+o*v+l*C,s[1]=c*_+h*b+m*T,s[4]=c*d+h*M+m*E,s[7]=c*u+h*v+m*C,s[2]=p*_+f*b+g*T,s[5]=p*d+f*M+g*E,s[8]=p*u+f*v+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=h*a-o*c,p=o*l-h*s,f=c*s-a*l,g=e*m+n*p+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=m*_,t[1]=(r*c-h*n)*_,t[2]=(o*n-r*a)*_,t[3]=p*_,t[4]=(h*e-r*l)*_,t[5]=(r*s-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Gl.makeScale(t,e)),this}rotate(t){return this.premultiply(Gl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gl=new ie;function Vc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qu(){let i=$s("canvas");return i.style.display="block",i}var kh={};function So(i){i in kh||(kh[i]=!0,console.warn(i))}function ju(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function td(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ed(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var zh=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Af(){let i={enabled:!0,workingColorSpace:yr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ie&&(r.r=Li(r.r),r.g=Li(r.g),r.b=Li(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(r.r=es(r.r),r.g=es(r.g),r.b=es(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===zi?Zs:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yr]:{primaries:t,whitePoint:n,transfer:Zs,toXYZ:zh,fromXYZ:Vh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:zh,fromXYZ:Vh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}var Se=Af();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vr,ua=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vr===void 0&&(Vr=$s("canvas")),Vr.width=t.width,Vr.height=t.height;let r=Vr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Vr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$s("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Li(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cf=0,rs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Wl(r[a].image)):s.push(Wl(r[a]))}else s=Wl(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rf=0,vn=class i extends Ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ir,r=ir,s=Xn,a=ar,o=On,l=ci,c=i.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=_s(),this.name="",this.source=new rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case la:t.x=t.x-Math.floor(t.x);break;case ir:t.x=t.x<0?0:1;break;case ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case la:t.y=t.y-Math.floor(t.y);break;case ir:t.y=t.y<0?0:1;break;case ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Ac;vn.DEFAULT_ANISOTROPY=1;var Pe=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],m=l[8],p=l[1],f=l[5],g=l[9],_=l[2],d=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(m-_)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(m+_)<.1&&Math.abs(g+d)<.1&&Math.abs(c+f+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(f+1)/2,T=(u+1)/2,E=(h+p)/4,C=(m+_)/4,L=(g+d)/4;return M>v&&M>T?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=E/n,s=C/n):v>T?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=E/r,s=L/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=C/s,r=L/s),this.set(n,r,s,e),this}let b=Math.sqrt((d-g)*(d-g)+(m-_)*(m-_)+(p-h)*(p-h));return Math.abs(b)<.001&&(b=1),this.x=(d-g)/b,this.y=(m-_)/b,this.z=(p-h)/b,this.w=Math.acos((c+f+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},da=class extends Ui{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new vn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new rs(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends da{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ks=class extends vn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fa=class extends vn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],m=n[r+3],p=s[a+0],f=s[a+1],g=s[a+2],_=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m;return}if(o===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(m!==_||l!==p||c!==f||h!==g){let d=1-o,u=l*p+c*f+h*g+m*_,b=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){let T=Math.sqrt(M),E=Math.atan2(T,u*b);d=Math.sin(d*E)/T,o=Math.sin(o*E)/T}let v=o*b;if(l=l*d+p*v,c=c*d+f*v,h=h*d+g*v,m=m*d+_*v,d===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=T,c*=T,h*=T,m*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],m=s[a],p=s[a+1],f=s[a+2],g=s[a+3];return t[e]=o*g+h*m+l*f-c*p,t[e+1]=l*g+h*p+c*m-o*f,t[e+2]=c*g+h*f+o*p-l*m,t[e+3]=h*g-o*m-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),m=o(s/2),p=l(n/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=p*h*m+c*f*g,this._y=c*f*m-p*h*g,this._z=c*h*g+p*f*m,this._w=c*h*m-p*f*g;break;case"YXZ":this._x=p*h*m+c*f*g,this._y=c*f*m-p*h*g,this._z=c*h*g-p*f*m,this._w=c*h*m+p*f*g;break;case"ZXY":this._x=p*h*m-c*f*g,this._y=c*f*m+p*h*g,this._z=c*h*g+p*f*m,this._w=c*h*m-p*f*g;break;case"ZYX":this._x=p*h*m-c*f*g,this._y=c*f*m+p*h*g,this._z=c*h*g-p*f*m,this._w=c*h*m+p*f*g;break;case"YZX":this._x=p*h*m+c*f*g,this._y=c*f*m+p*h*g,this._z=c*h*g-p*f*m,this._w=c*h*m-p*f*g;break;case"XZY":this._x=p*h*m-c*f*g,this._y=c*f*m-p*h*g,this._z=c*h*g+p*f*m,this._w=c*h*m+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],m=e[10],p=n+o+m;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>m){let f=2*Math.sqrt(1+n-o-m);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>m){let f=2*Math.sqrt(1+o-n-m);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+m-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*r+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),m=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=a*m+this._w*p,this._x=n*m+this._x*p,this._y=r*m+this._y*p,this._z=s*m+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),m=2*(s*n-a*e);return this.x=e+l*c+a*m-o*h,this.y=n+l*h+o*c-s*m,this.z=r+l*m+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xl.copy(this).projectOnVector(t),this.sub(Xl)}reflect(t){return this.sub(Xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xl=new G,Hh=new yn,si=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(s,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bs),ko.subVectors(this.max,Bs),Hr.subVectors(t.a,Bs),Gr.subVectors(t.b,Bs),Wr.subVectors(t.c,Bs),$i.subVectors(Gr,Hr),Ki.subVectors(Wr,Gr),fr.subVectors(Hr,Wr);let e=[0,-$i.z,$i.y,0,-Ki.z,Ki.y,0,-fr.z,fr.y,$i.z,0,-$i.x,Ki.z,0,-Ki.x,fr.z,0,-fr.x,-$i.y,$i.x,0,-Ki.y,Ki.x,0,-fr.y,fr.x,0];return!ql(e,Hr,Gr,Wr,ko)||(e=[1,0,0,0,1,0,0,0,1],!ql(e,Hr,Gr,Wr,ko))?!1:(zo.crossVectors($i,Ki),e=[zo.x,zo.y,zo.z],ql(e,Hr,Gr,Wr,ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ei=[new G,new G,new G,new G,new G,new G,new G,new G],Hn=new G,Bo=new si,Hr=new G,Gr=new G,Wr=new G,$i=new G,Ki=new G,fr=new G,Bs=new G,ko=new G,zo=new G,pr=new G;function ql(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){pr.fromArray(i,s);let o=r.x*Math.abs(pr.x)+r.y*Math.abs(pr.y)+r.z*Math.abs(pr.z),l=t.dot(pr),c=e.dot(pr),h=n.dot(pr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Pf=new si,ks=new G,Yl=new G,Ni=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pf.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ks.subVectors(t,this.center);let e=ks.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(ks,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ks.copy(t.center).add(Yl)),this.expandByPoint(ks.copy(t.center).sub(Yl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new G,Zl=new G,Vo=new G,Qi=new G,Jl=new G,Ho=new G,$l=new G,ss=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Zl.copy(t).add(e).multiplyScalar(.5),Vo.copy(e).sub(t).normalize(),Qi.copy(this.origin).sub(Zl);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Vo),o=Qi.dot(this.direction),l=-Qi.dot(Vo),c=Qi.lengthSq(),h=Math.abs(1-a*a),m,p,f,g;if(h>0)if(m=a*l-o,p=a*o-l,g=s*h,m>=0)if(p>=-g)if(p<=g){let _=1/h;m*=_,p*=_,f=m*(m+a*p+2*o)+p*(a*m+p+2*l)+c}else p=s,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+c;else p=-s,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+c;else p<=-g?(m=Math.max(0,-(-a*s+o)),p=m>0?-s:Math.min(Math.max(-s,-l),s),f=-m*m+p*(p+2*l)+c):p<=g?(m=0,p=Math.min(Math.max(-s,-l),s),f=p*(p+2*l)+c):(m=Math.max(0,-(a*s+o)),p=m>0?s:Math.min(Math.max(-s,-l),s),f=-m*m+p*(p+2*l)+c);else p=a>0?-s:s,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(Zl).addScaledVector(Vo,p),f}intersectSphere(t,e){Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),r=Ai.dot(Ai)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,r=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,r=(t.min.x-p.x)*c),h>=0?(s=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(s=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),m>=0?(o=(t.min.z-p.z)*m,l=(t.max.z-p.z)*m):(o=(t.max.z-p.z)*m,l=(t.min.z-p.z)*m),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,r,s){Jl.subVectors(e,t),Ho.subVectors(n,t),$l.crossVectors(Jl,Ho);let a=this.direction.dot($l),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qi.subVectors(this.origin,t);let l=o*this.direction.dot(Ho.crossVectors(Qi,Ho));if(l<0)return null;let c=o*this.direction.dot(Jl.cross(Qi));if(c<0||l+c>a)return null;let h=-o*Qi.dot($l);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class i{constructor(t,e,n,r,s,a,o,l,c,h,m,p,f,g,_,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,m,p,f,g,_,d)}set(t,e,n,r,s,a,o,l,c,h,m,p,f,g,_,d){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=r,u[1]=s,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=m,u[14]=p,u[3]=f,u[7]=g,u[11]=_,u[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/Xr.setFromMatrixColumn(t,0).length(),s=1/Xr.setFromMatrixColumn(t,1).length(),a=1/Xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),m=Math.sin(s);if(t.order==="XYZ"){let p=a*h,f=a*m,g=o*h,_=o*m;e[0]=l*h,e[4]=-l*m,e[8]=c,e[1]=f+g*c,e[5]=p-_*c,e[9]=-o*l,e[2]=_-p*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,f=l*m,g=c*h,_=c*m;e[0]=p+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*m,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,f=l*m,g=c*h,_=c*m;e[0]=p-_*o,e[4]=-a*m,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,f=a*m,g=o*h,_=o*m;e[0]=l*h,e[4]=g*c-f,e[8]=p*c+_,e[1]=l*m,e[5]=_*c+p,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-p*m,e[8]=g*m+f,e[1]=m,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*m+g,e[10]=p-_*m}else if(t.order==="XZY"){let p=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-m,e[8]=c*h,e[1]=p*m+_,e[5]=a*h,e[9]=f*m-g,e[2]=g*m-f,e[6]=o*h,e[10]=_*m+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(If,t,Lf)}lookAt(t,e,n){let r=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ji.crossVectors(n,Pn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ji.crossVectors(n,Pn)),ji.normalize(),Go.crossVectors(Pn,ji),r[0]=ji.x,r[4]=Go.x,r[8]=Pn.x,r[1]=ji.y,r[5]=Go.y,r[9]=Pn.y,r[2]=ji.z,r[6]=Go.z,r[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],m=n[5],p=n[9],f=n[13],g=n[2],_=n[6],d=n[10],u=n[14],b=n[3],M=n[7],v=n[11],T=n[15],E=r[0],C=r[4],L=r[8],w=r[12],x=r[1],I=r[5],B=r[9],D=r[13],N=r[2],Z=r[6],U=r[10],z=r[14],O=r[3],at=r[7],dt=r[11],J=r[15];return s[0]=a*E+o*x+l*N+c*O,s[4]=a*C+o*I+l*Z+c*at,s[8]=a*L+o*B+l*U+c*dt,s[12]=a*w+o*D+l*z+c*J,s[1]=h*E+m*x+p*N+f*O,s[5]=h*C+m*I+p*Z+f*at,s[9]=h*L+m*B+p*U+f*dt,s[13]=h*w+m*D+p*z+f*J,s[2]=g*E+_*x+d*N+u*O,s[6]=g*C+_*I+d*Z+u*at,s[10]=g*L+_*B+d*U+u*dt,s[14]=g*w+_*D+d*z+u*J,s[3]=b*E+M*x+v*N+T*O,s[7]=b*C+M*I+v*Z+T*at,s[11]=b*L+M*B+v*U+T*dt,s[15]=b*w+M*D+v*z+T*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],m=t[6],p=t[10],f=t[14],g=t[3],_=t[7],d=t[11],u=t[15];return g*(+s*l*m-r*c*m-s*o*p+n*c*p+r*o*f-n*l*f)+_*(+e*l*f-e*c*p+s*a*p-r*a*f+r*c*h-s*l*h)+d*(+e*c*m-e*o*f-s*a*m+n*a*f+s*o*h-n*c*h)+u*(-r*o*h-e*l*m+e*o*p+r*a*m-n*a*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=t[9],p=t[10],f=t[11],g=t[12],_=t[13],d=t[14],u=t[15],b=m*d*c-_*p*c+_*l*f-o*d*f-m*l*u+o*p*u,M=g*p*c-h*d*c-g*l*f+a*d*f+h*l*u-a*p*u,v=h*_*c-g*m*c+g*o*f-a*_*f-h*o*u+a*m*u,T=g*m*l-h*_*l-g*o*p+a*_*p+h*o*d-a*m*d,E=e*b+n*M+r*v+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return t[0]=b*C,t[1]=(_*p*s-m*d*s-_*r*f+n*d*f+m*r*u-n*p*u)*C,t[2]=(o*d*s-_*l*s+_*r*c-n*d*c-o*r*u+n*l*u)*C,t[3]=(m*l*s-o*p*s-m*r*c+n*p*c+o*r*f-n*l*f)*C,t[4]=M*C,t[5]=(h*d*s-g*p*s+g*r*f-e*d*f-h*r*u+e*p*u)*C,t[6]=(g*l*s-a*d*s-g*r*c+e*d*c+a*r*u-e*l*u)*C,t[7]=(a*p*s-h*l*s+h*r*c-e*p*c-a*r*f+e*l*f)*C,t[8]=v*C,t[9]=(g*m*s-h*_*s-g*n*f+e*_*f+h*n*u-e*m*u)*C,t[10]=(a*_*s-g*o*s+g*n*c-e*_*c-a*n*u+e*o*u)*C,t[11]=(h*o*s-a*m*s-h*n*c+e*m*c+a*n*f-e*o*f)*C,t[12]=T*C,t[13]=(h*_*r-g*m*r+g*n*p-e*_*p-h*n*d+e*m*d)*C,t[14]=(g*o*r-a*_*r-g*n*l+e*_*l+a*n*d-e*o*d)*C,t[15]=(a*m*r-h*o*r+h*n*l-e*m*l-a*n*p+e*o*p)*C,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,m=o+o,p=s*c,f=s*h,g=s*m,_=a*h,d=a*m,u=o*m,b=l*c,M=l*h,v=l*m,T=n.x,E=n.y,C=n.z;return r[0]=(1-(_+u))*T,r[1]=(f+v)*T,r[2]=(g-M)*T,r[3]=0,r[4]=(f-v)*E,r[5]=(1-(p+u))*E,r[6]=(d+b)*E,r[7]=0,r[8]=(g+M)*C,r[9]=(d-b)*C,r[10]=(1-(p+_))*C,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=Xr.set(r[0],r[1],r[2]).length(),a=Xr.set(r[4],r[5],r[6]).length(),o=Xr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Gn.copy(this);let c=1/s,h=1/a,m=1/o;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=m,Gn.elements[9]*=m,Gn.elements[10]*=m,e.setFromRotationMatrix(Gn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=ii){let l=this.elements,c=2*s/(e-t),h=2*s/(n-r),m=(e+t)/(e-t),p=(n+r)/(n-r),f,g;if(o===ii)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Js)f=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=ii){let l=this.elements,c=1/(e-t),h=1/(n-r),m=1/(a-s),p=(e+t)*c,f=(n+r)*h,g,_;if(o===ii)g=(a+s)*m,_=-2*m;else if(o===Js)g=s*m,_=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Xr=new G,Gn=new pe,If=new G(0,0,0),Lf=new G(1,1,1),ji=new G,Go=new G,Pn=new G,Gh=new pe,Wh=new yn,Tn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],m=r[2],p=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(me(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-me(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var os=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Df=0,Xh=new G,qr=new yn,Ci=new pe,Wo=new G,zs=new G,Uf=new G,Nf=new yn,qh=new G(1,0,0),Yh=new G(0,1,0),Zh=new G(0,0,1),Jh={type:"added"},Ff={type:"removed"},Yr={type:"childadded",child:null},Kl={type:"childremoved",child:null},hn=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Tn,n=new yn,r=new G(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new pe},normalMatrix:{value:new ie}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.multiply(qr),this}rotateOnWorldAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.premultiply(qr),this}rotateX(t){return this.rotateOnAxis(qh,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis(Zh,t)}translateOnAxis(t,e){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qh,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis(Zh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wo.copy(t):Wo.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(zs,Wo,this.up):Ci.lookAt(Wo,zs,this.up),this.quaternion.setFromRotationMatrix(Ci),r&&(Ci.extractRotation(r.matrixWorld),qr.setFromRotationMatrix(Ci),this.quaternion.premultiply(qr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jh),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ff),Kl.child=t,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jh),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,Uf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,Nf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];s(t.shapes,m)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),m=a(t.shapes),p=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};hn.DEFAULT_UP=new G(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new G,Ri=new G,Ql=new G,Pi=new G,Zr=new G,Jr=new G,$h=new G,jl=new G,tc=new G,ec=new G,nc=new Pe,ic=new Pe,rc=new Pe,nr=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Wn.subVectors(t,e),r.cross(Wn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Wn.subVectors(r,e),Ri.subVectors(n,e),Ql.subVectors(t,e);let a=Wn.dot(Wn),o=Wn.dot(Ri),l=Wn.dot(Ql),c=Ri.dot(Ri),h=Ri.dot(Ql),m=a*c-o*o;if(m===0)return s.set(0,0,0),null;let p=1/m,f=(c*l-o*h)*p,g=(a*h-o*l)*p;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Pi.x),l.addScaledVector(a,Pi.y),l.addScaledVector(o,Pi.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return nc.setScalar(0),ic.setScalar(0),rc.setScalar(0),nc.fromBufferAttribute(t,e),ic.fromBufferAttribute(t,n),rc.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(nc,s.x),a.addScaledVector(ic,s.y),a.addScaledVector(rc,s.z),a}static isFrontFacing(t,e,n,r){return Wn.subVectors(n,e),Ri.subVectors(t,e),Wn.cross(Ri).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),Wn.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;Zr.subVectors(r,n),Jr.subVectors(s,n),jl.subVectors(t,n);let l=Zr.dot(jl),c=Jr.dot(jl);if(l<=0&&c<=0)return e.copy(n);tc.subVectors(t,r);let h=Zr.dot(tc),m=Jr.dot(tc);if(h>=0&&m<=h)return e.copy(r);let p=l*m-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Zr,a);ec.subVectors(t,s);let f=Zr.dot(ec),g=Jr.dot(ec);if(g>=0&&f<=g)return e.copy(s);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Jr,o);let d=h*g-f*m;if(d<=0&&m-h>=0&&f-g>=0)return $h.subVectors(s,r),o=(m-h)/(m-h+(f-g)),e.copy(r).addScaledVector($h,o);let u=1/(d+_+p);return a=_*u,o=p*u,e.copy(n).addScaledVector(Zr,a).addScaledVector(Jr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tr={h:0,s:0,l:0},Xo={h:0,s:0,l:0};function sc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=Se.workingColorSpace){if(t=zc(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=sc(a,s,t+1/3),this.g=sc(a,s,t),this.b=sc(a,s,t-1/3)}return Se.toWorkingColorSpace(this,r),this}setStyle(t,e=_n){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){let n=nd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return Se.fromWorkingColorSpace(fn.copy(this),t),Math.round(me(fn.r*255,0,255))*65536+Math.round(me(fn.g*255,0,255))*256+Math.round(me(fn.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.fromWorkingColorSpace(fn.copy(this),e);let n=fn.r,r=fn.g,s=fn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(r-s)/m+(r<s?6:0);break;case r:l=(s-n)/m+2;break;case s:l=(n-r)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.fromWorkingColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=_n){Se.fromWorkingColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,r=fn.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(tr),this.setHSL(tr.h+t,tr.s+e,tr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(tr),t.getHSL(Xo);let n=qs(tr.h,Xo.h,e),r=qs(tr.s,Xo.s,e),s=qs(tr.l,Xo.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new ce;ce.NAMES=nd;var Of=0,Fi=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=_r,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oa,this.blendDst=aa,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oa&&(n.blendSrc=this.blendSrc),this.blendDst!==aa&&(n.blendDst=this.blendDst),this.blendEquation!==rr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Fn=class extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var $e=new G,qo=new _e,Bf=0,Sn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mc,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qo.fromBufferAttribute(this,e),qo.applyMatrix3(t),this.setXY(e,qo.x,qo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ts(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ts(e,this.array)),e}setX(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ts(e,this.array)),e}setY(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ts(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ts(e,this.array)),e}setW(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),r=xn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),r=xn(r,this.array),s=xn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mc&&(t.usage=this.usage),t}};var Qs=class extends Sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var js=class extends Sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ze=class extends Sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},kf=0,Nn=new pe,oc=new hn,$r=new G,In=new si,Vs=new si,on=new G,En=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vc(t)?js:Qs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ie().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return oc.lookAt(t),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ze(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];In.setFromBufferAttribute(s),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Vs.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(In.min,Vs.min),In.expandByPoint(on),on.addVectors(In.max,Vs.max),In.expandByPoint(on)):(In.expandByPoint(Vs.min),In.expandByPoint(Vs.max))}In.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)on.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(on));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)on.fromBufferAttribute(o,c),l&&($r.fromBufferAttribute(t,c),on.add($r)),r=Math.max(r,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Sn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new G,l[L]=new G;let c=new G,h=new G,m=new G,p=new _e,f=new _e,g=new _e,_=new G,d=new G;function u(L,w,x){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,w),m.fromBufferAttribute(n,x),p.fromBufferAttribute(s,L),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,x),h.sub(c),m.sub(c),f.sub(p),g.sub(p);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(m,-f.y).multiplyScalar(I),d.copy(m).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[L].add(_),o[w].add(_),o[x].add(_),l[L].add(d),l[w].add(d),l[x].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,w=b.length;L<w;++L){let x=b[L],I=x.start,B=x.count;for(let D=I,N=I+B;D<N;D+=3)u(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new G,v=new G,T=new G,E=new G;function C(L){T.fromBufferAttribute(r,L),E.copy(T);let w=o[L];M.copy(w),M.sub(T.multiplyScalar(T.dot(w))).normalize(),v.crossVectors(E,w);let I=v.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,I)}for(let L=0,w=b.length;L<w;++L){let x=b[L],I=x.start,B=x.count;for(let D=I,N=I+B;D<N;D+=3)C(t.getX(D+0)),C(t.getX(D+1)),C(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let r=new G,s=new G,a=new G,o=new G,l=new G,c=new G,h=new G,m=new G;if(t)for(let p=0,f=t.count;p<f;p+=3){let g=t.getX(p+0),_=t.getX(p+1),d=t.getX(p+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,d),h.subVectors(a,s),m.subVectors(r,s),h.cross(m),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,s),m.subVectors(r,s),h.cross(m),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,m=o.normalized,p=new c.constructor(l.length*h),f=0,g=0;for(let _=0,d=l.length;_<d;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let u=0;u<h;u++)p[g++]=c[f++]}return new Sn(p,h,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,m=c.length;h<m;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,p=c.length;m<p;m++){let f=c[m];h.push(f.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],m=s[c];for(let p=0,f=m.length;p<f;p++)h.push(m[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kh=new pe,mr=new ss,Yo=new Ni,Qh=new G,Zo=new G,Jo=new G,$o=new G,ac=new G,Ko=new G,jh=new G,Qo=new G,Ke=class extends hn{constructor(t=new En,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Ko.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],m=s[l];h!==0&&(ac.fromBufferAttribute(m,t),a?Ko.addScaledVector(ac,h):Ko.addScaledVector(ac.sub(e),h))}e.add(Ko)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),mr.copy(t.ray).recast(t.near),!(Yo.containsPoint(mr.origin)===!1&&(mr.intersectSphere(Yo,Qh)===null||mr.origin.distanceToSquared(Qh)>(t.far-t.near)**2))&&(Kh.copy(s).invert(),mr.copy(t.ray).applyMatrix4(Kh),!(n.boundingBox!==null&&mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mr)))}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,m=s.attributes.normal,p=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let d=p[g],u=a[d.materialIndex],b=Math.max(d.start,f.start),M=Math.min(o.count,Math.min(d.start+d.count,f.start+f.count));for(let v=b,T=M;v<T;v+=3){let E=o.getX(v),C=o.getX(v+1),L=o.getX(v+2);r=jo(this,u,t,n,c,h,m,E,C,L),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let d=g,u=_;d<u;d+=3){let b=o.getX(d),M=o.getX(d+1),v=o.getX(d+2);r=jo(this,a,t,n,c,h,m,b,M,v),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let d=p[g],u=a[d.materialIndex],b=Math.max(d.start,f.start),M=Math.min(l.count,Math.min(d.start+d.count,f.start+f.count));for(let v=b,T=M;v<T;v+=3){let E=v,C=v+1,L=v+2;r=jo(this,u,t,n,c,h,m,E,C,L),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let d=g,u=_;d<u;d+=3){let b=d,M=d+1,v=d+2;r=jo(this,a,t,n,c,h,m,b,M,v),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}}};function zf(i,t,e,n,r,s,a,o){let l;if(t.side===un?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===Di,o),l===null)return null;Qo.copy(o),Qo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Qo);return c<e.near||c>e.far?null:{distance:c,point:Qo.clone(),object:i}}function jo(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,Zo),i.getVertexPosition(l,Jo),i.getVertexPosition(c,$o);let h=zf(i,t,e,n,Zo,Jo,$o,jh);if(h){let m=new G;nr.getBarycoord(jh,Zo,Jo,$o,m),r&&(h.uv=nr.getInterpolatedAttribute(r,o,l,c,m,new _e)),s&&(h.uv1=nr.getInterpolatedAttribute(s,o,l,c,m,new _e)),a&&(h.normal=nr.getInterpolatedAttribute(a,o,l,c,m,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new G,materialIndex:0};nr.getNormal(Zo,Jo,$o,p.normal),h.face=p,h.barycoord=m}return h}var oi=class i extends En{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],m=[],p=0,f=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(m,2));function g(_,d,u,b,M,v,T,E,C,L,w){let x=v/C,I=T/L,B=v/2,D=T/2,N=E/2,Z=C+1,U=L+1,z=0,O=0,at=new G;for(let dt=0;dt<U;dt++){let J=dt*I-D;for(let st=0;st<Z;st++){let ht=st*x-B;at[_]=ht*b,at[d]=J*M,at[u]=N,c.push(at.x,at.y,at.z),at[_]=0,at[d]=0,at[u]=E>0?1:-1,h.push(at.x,at.y,at.z),m.push(st/C),m.push(1-dt/L),z+=1}}for(let dt=0;dt<L;dt++)for(let J=0;J<C;J++){let st=p+J+Z*dt,ht=p+J+Z*(dt+1),V=p+(J+1)+Z*(dt+1),q=p+(J+1)+Z*dt;l.push(st,ht,q),l.push(ht,V,q),O+=6}o.addGroup(f,O,w),f+=O,p+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Tr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=Tr(i[e]);for(let r in n)t[r]=n[r]}return t}function Vf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var id={clone:Tr,merge:pn},Hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hf,this.fragmentShader=Gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Tr(t.uniforms),this.uniformsGroups=Vf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},to=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},er=new G,tu=new _e,eu=new _e,cn=class extends to{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return is*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(er.x,er.y).multiplyScalar(-t/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(er.x,er.y).multiplyScalar(-t/er.z)}getViewSize(t,e){return this.getViewBounds(t,tu,eu),e.subVectors(eu,tu)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xs*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Kr=-90,Qr=1,pa=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cn(Kr,Qr,t,e);r.layers=this.layers,this.add(r);let s=new cn(Kr,Qr,t,e);s.layers=this.layers,this.add(s);let a=new cn(Kr,Qr,t,e);a.layers=this.layers,this.add(a);let o=new cn(Kr,Qr,t,e);o.layers=this.layers,this.add(o);let l=new cn(Kr,Qr,t,e);l.layers=this.layers,this.add(l);let c=new cn(Kr,Qr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Js)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,m=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(m,p,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},eo=class extends vn{constructor(t=[],e=Sr,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ma=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new eo(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new oi(5,5,5),s=new An({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Bi});s.uniforms.tEquirect.value=e;let a=new Ke(r,s),o=e.minFilter;return e.minFilter===ar&&(e.minFilter=Xn),new pa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}},Ii=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wf={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let d=e.getJointPose(_,n),u=this._getHandJoint(c,_);d!==null&&(u.matrix.fromArray(d.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=d.radius),u.visible=d!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],p=h.position.distanceTo(m.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wf)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ii;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},no=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ce(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var io=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ga=class extends vn{constructor(t=null,e=1,n=1,r,s,a,o,l,c=wn,h=wn,m,p){super(null,a,o,l,c,h,r,s,m,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ro=class extends Sn{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},jr=new pe,nu=new pe,ta=[],iu=new si,Xf=new pe,Hs=new Ke,Gs=new Ni,Mr=class extends Ke{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ro(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Xf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,jr),iu.copy(t.boundingBox).applyMatrix4(jr),this.boundingBox.union(iu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,jr),Gs.copy(t.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),t.ray.intersectsSphere(Gs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,jr),nu.multiplyMatrices(n,jr),Hs.matrixWorld=nu,Hs.raycast(t,ta);for(let a=0,o=ta.length;a<o;a++){let l=ta[a];l.instanceId=s,l.object=this,e.push(l)}ta.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ro(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ga(new Float32Array(r*this.count),r,this.count,Wa,qn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},lc=new G,qf=new G,Yf=new ie,ni=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=lc.subVectors(n,e).cross(qf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(lc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yf.getNormalMatrix(t),r=this.coplanarPoint(lc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},gr=new Ni,ea=new G,ls=class{constructor(t=new ni,e=new ni,n=new ni,r=new ni,s=new ni,a=new ni){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii){let n=this.planes,r=t.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],m=r[6],p=r[7],f=r[8],g=r[9],_=r[10],d=r[11],u=r[12],b=r[13],M=r[14],v=r[15];if(n[0].setComponents(l-s,p-c,d-f,v-u).normalize(),n[1].setComponents(l+s,p+c,d+f,v+u).normalize(),n[2].setComponents(l+a,p+h,d+g,v+b).normalize(),n[3].setComponents(l-a,p-h,d-g,v-b).normalize(),n[4].setComponents(l-o,p-m,d-_,v-M).normalize(),e===ii)n[5].setComponents(l+o,p+m,d+_,v+M).normalize();else if(e===Js)n[5].setComponents(o,m,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gr)}intersectsSprite(t){return gr.center.set(0,0,0),gr.radius=.7071067811865476,gr.applyMatrix4(t.matrixWorld),this.intersectsSphere(gr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(ea.x=r.normal.x>0?t.max.x:t.min.x,ea.y=r.normal.y>0?t.max.y:t.min.y,ea.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var cs=class extends Fi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ru=new pe,gc=new ss,na=new Ni,ia=new G,so=class extends hn{constructor(t=new En,e=new cs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(r),na.radius+=s,t.ray.intersectsSphere(na)===!1)return;ru.copy(r).invert(),gc.copy(t.ray).applyMatrix4(ru);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,m=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=p,_=f;g<_;g++){let d=c.getX(g);ia.fromBufferAttribute(m,d),su(ia,d,l,r,t,e,this)}}else{let p=Math.max(0,a.start),f=Math.min(m.count,a.start+a.count);for(let g=p,_=f;g<_;g++)ia.fromBufferAttribute(m,g),su(ia,g,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function su(i,t,e,n,r,s,a){let o=gc.distanceSqToPoint(i);if(o<e){let l=new G;gc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var oo=class extends vn{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ao=class extends vn{constructor(t,e,n=lr,r,s,a,o=wn,l=wn,c,h=ns){if(h!==ns&&h!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var lo=class i extends En{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],m=[],p=[],f=[],g=0,_=[],d=n/2,u=0;b(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ze(m,3)),this.setAttribute("normal",new Ze(p,3)),this.setAttribute("uv",new Ze(f,2));function b(){let v=new G,T=new G,E=0,C=(e-t)/n;for(let L=0;L<=s;L++){let w=[],x=L/s,I=x*(e-t)+t;for(let B=0;B<=r;B++){let D=B/r,N=D*l+o,Z=Math.sin(N),U=Math.cos(N);T.x=I*Z,T.y=-x*n+d,T.z=I*U,m.push(T.x,T.y,T.z),v.set(Z,C,U).normalize(),p.push(v.x,v.y,v.z),f.push(D,1-x),w.push(g++)}_.push(w)}for(let L=0;L<r;L++)for(let w=0;w<s;w++){let x=_[w][L],I=_[w+1][L],B=_[w+1][L+1],D=_[w][L+1];(t>0||w!==0)&&(h.push(x,I,D),E+=3),(e>0||w!==s-1)&&(h.push(I,B,D),E+=3)}c.addGroup(u,E,0),u+=E}function M(v){let T=g,E=new _e,C=new G,L=0,w=v===!0?t:e,x=v===!0?1:-1;for(let B=1;B<=r;B++)m.push(0,d*x,0),p.push(0,x,0),f.push(.5,.5),g++;let I=g;for(let B=0;B<=r;B++){let N=B/r*l+o,Z=Math.cos(N),U=Math.sin(N);C.x=w*U,C.y=d*x,C.z=w*Z,m.push(C.x,C.y,C.z),p.push(0,x,0),E.x=Z*.5+.5,E.y=U*.5*x+.5,f.push(E.x,E.y),g++}for(let B=0;B<r;B++){let D=T+B,N=I+B;v===!0?h.push(N,N+1,D):h.push(N+1,N,D),L+=3}c.addGroup(u,L,v===!0?1:2),u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Oi=class i extends En{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,m=t/o,p=e/l,f=[],g=[],_=[],d=[];for(let u=0;u<h;u++){let b=u*p-a;for(let M=0;M<c;M++){let v=M*m-s;g.push(v,-b,0),_.push(0,0,1),d.push(M/o),d.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<o;b++){let M=b+c*u,v=b+c*(u+1),T=b+1+c*(u+1),E=b+1+c*u;f.push(M,v,E),f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(_,3)),this.setAttribute("uv",new Ze(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var hs=class i extends En{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],m=new G,p=new G,f=[],g=[],_=[],d=[];for(let u=0;u<=n;u++){let b=[],M=u/n,v=0;u===0&&a===0?v=.5/e:u===n&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let E=T/e;m.x=-t*Math.cos(r+E*s)*Math.sin(a+M*o),m.y=t*Math.cos(a+M*o),m.z=t*Math.sin(r+E*s)*Math.sin(a+M*o),g.push(m.x,m.y,m.z),p.copy(m).normalize(),_.push(p.x,p.y,p.z),d.push(E+v,1-M),b.push(c++)}h.push(b)}for(let u=0;u<n;u++)for(let b=0;b<e;b++){let M=h[u][b+1],v=h[u][b],T=h[u+1][b],E=h[u+1][b+1];(u!==0||a>0)&&f.push(M,v,E),(u!==n-1||l<Math.PI)&&f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(_,3)),this.setAttribute("uv",new Ze(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var us=class i extends En{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new G,m=new G,p=new G;for(let f=0;f<=n;f++)for(let g=0;g<=r;g++){let _=g/r*s,d=f/n*Math.PI*2;m.x=(t+e*Math.cos(d))*Math.cos(_),m.y=(t+e*Math.cos(d))*Math.sin(_),m.z=e*Math.sin(d),o.push(m.x,m.y,m.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),p.subVectors(m,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=r;g++){let _=(r+1)*f+g-1,d=(r+1)*(f-1)+g-1,u=(r+1)*(f-1)+g,b=(r+1)*f+g;a.push(_,d,b),a.push(d,u,b)}this.setIndex(a),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var co=class extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oc,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var xa=class extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_a=class extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ra(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Zf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var br=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},va=class extends br{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uc,endingEnd:uc}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dc:s=t,o=2*e-n;break;case fc:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dc:a=t,l=2*n-e;break;case fc:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(n-e)/(r-e),_=g*g,d=_*g,u=-p*d+2*p*_-p*g,b=(1+p)*d+(-1.5-2*p)*_+(-.5+p)*g+1,M=(-1-f)*d+(1.5+f)*_+.5*g,v=f*d-f*_;for(let T=0;T!==o;++T)s[T]=u*a[h+T]+b*a[c+T]+M*a[l+T]+v*a[m+T];return s}},ya=class extends br{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(r-e),m=1-h;for(let p=0;p!==o;++p)s[p]=a[c+p]*m+a[l+p]*h;return s}},Ma=class extends br{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ra(e,this.TimeBufferType),this.values=ra(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ra(t.times,Array),values:ra(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new va(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ys:e=this.InterpolantFactoryMethodDiscrete;break;case ha:e=this.InterpolantFactoryMethodLinear;break;case sa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return ha;case this.InterpolantFactoryMethodSmooth:return sa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&Zf(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===sa,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(r)l=!0;else{let m=o*n,p=m-n,f=m+n;for(let g=0;g!==n;++g){let _=e[m+g];if(_!==e[p+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*n,p=a*n;for(let f=0;f!==n;++f)e[p+f]=e[m+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=ha;var sr=class extends Ln{constructor(t,e,n){super(t,e,n)}};sr.prototype.ValueTypeName="bool";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Ys;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends Ln{constructor(t,e,n,r){super(t,e,n,r)}};ba.prototype.ValueTypeName="color";var Sa=class extends Ln{constructor(t,e,n,r){super(t,e,n,r)}};Sa.prototype.ValueTypeName="number";var wa=class extends br{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)yn.slerpFlat(s,0,a,c-o,a,c,l);return s}},ho=class extends Ln{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new wa(this.times,this.values,this.getValueSize(),t)}};ho.prototype.ValueTypeName="quaternion";ho.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends Ln{constructor(t,e,n){super(t,e,n)}};or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=Ys;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends Ln{constructor(t,e,n,r){super(t,e,n,r)}};Ta.prototype.ValueTypeName="vector";var Ea=class{constructor(t,e,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,p=c.length;m<p;m+=2){let f=c[m],g=c[m+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},rd=new Ea,Aa=class{constructor(t){this.manager=t!==void 0?t:rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Aa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ds=class extends hn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},uo=class extends ds{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},cc=new pe,ou=new G,au=new G,Ca=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(ou),au.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(au),e.updateMatrixWorld(),cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var lu=new pe,Ws=new G,hc=new G,xc=class extends Ca{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new Pe(2,1,1,1),new Pe(0,1,1,1),new Pe(3,1,1,1),new Pe(1,1,1,1),new Pe(3,0,1,1),new Pe(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ws.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ws),hc.copy(n.position),hc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(hc),n.updateMatrixWorld(),r.makeTranslation(-Ws.x,-Ws.y,-Ws.z),lu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lu)}},fo=class extends ds{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new xc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},po=class extends to{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_c=class extends Ca{constructor(){super(new po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fs=class extends ds{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new _c}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ra=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}};var Gc="\\[\\]\\.:\\/",Jf=new RegExp("["+Gc+"]","g"),Wc="[^"+Gc+"]",$f="[^"+Gc.replace("\\.","")+"]",Kf=/((?:WC+[\/:])*)/.source.replace("WC",Wc),Qf=/(WCOD+)?/.source.replace("WCOD",$f),jf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),tp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),ep=new RegExp("^"+Kf+Qf+jf+tp+"$"),np=["material","materials","bones","map"],vc=class{constructor(t,e,n){let r=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jf,"")}static parseTrackName(t){let e=ep.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);np.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=vc;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ex=new Float32Array(1);var cu=new pe,mo=class{constructor(t,e,n=0,r=1/0){this.ray=new ss(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cu),this}intersectObject(t,e=!0,n=[]){return yc(t,this,n,e),n.sort(hu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)yc(t[r],this,n,e);return n.sort(hu),n}};function hu(i,t){return i.distance-t.distance}function yc(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)yc(s[a],t,e,!0)}}function Xc(i,t,e,n){let r=ip(n);switch(e){case Ic:return i*t;case Dc:return i*t;case Uc:return i*t*2;case Wa:return i*t/r.components*r.byteLength;case Xa:return i*t/r.components*r.byteLength;case Nc:return i*t*2/r.components*r.byteLength;case qa:return i*t*2/r.components*r.byteLength;case Lc:return i*t*3/r.components*r.byteLength;case On:return i*t*4/r.components*r.byteLength;case Ya:return i*t*4/r.components*r.byteLength;case _o:case vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yo:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:case Ka:return Math.max(i,16)*Math.max(t,8)/4;case Za:case $a:return Math.max(i,8)*Math.max(t,8)/2;case Qa:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case bo:case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fc:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _l:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ip(i){switch(i){case ci:case Cc:return{byteLength:1,components:1};case ps:case Rc:case ms:return{byteLength:2,components:1};case Ha:case Ga:return{byteLength:2,components:4};case lr:case Va:case qn:return{byteLength:4,components:1};case Pc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pa);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Cd(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function rp(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,m=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,c){let h=l.array,m=l.updateRanges;if(i.bindBuffer(c,o),m.length===0)i.bufferSubData(c,0,h);else{m.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<m.length;f++){let g=m[p],_=m[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,m[p]=_)}m.length=p+1;for(let f=0,g=m.length;f<g;f++){let _=m[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,op=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,_p=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,vp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Cp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Rp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Pp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Op=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$p=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Kp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,im=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,am=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,pm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Am=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Gm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ym=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,jm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,i0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,u0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,d0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,f0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,x0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,v0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,y0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,S0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,T0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,E0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,A0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,R0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,I0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,D0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,U0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,N0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,F0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,O0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,de={alphahash_fragment:sp,alphahash_pars_fragment:op,alphamap_fragment:ap,alphamap_pars_fragment:lp,alphatest_fragment:cp,alphatest_pars_fragment:hp,aomap_fragment:up,aomap_pars_fragment:dp,batching_pars_vertex:fp,batching_vertex:pp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:xp,iridescence_fragment:_p,bumpmap_pars_fragment:vp,clipping_planes_fragment:yp,clipping_planes_pars_fragment:Mp,clipping_planes_pars_vertex:bp,clipping_planes_vertex:Sp,color_fragment:wp,color_pars_fragment:Tp,color_pars_vertex:Ep,color_vertex:Ap,common:Cp,cube_uv_reflection_fragment:Rp,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Ip,displacementmap_vertex:Lp,emissivemap_fragment:Dp,emissivemap_pars_fragment:Up,colorspace_fragment:Np,colorspace_pars_fragment:Fp,envmap_fragment:Op,envmap_common_pars_fragment:Bp,envmap_pars_fragment:kp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:Kp,envmap_vertex:Vp,fog_vertex:Hp,fog_pars_vertex:Gp,fog_fragment:Wp,fog_pars_fragment:Xp,gradientmap_pars_fragment:qp,lightmap_pars_fragment:Yp,lights_lambert_fragment:Zp,lights_lambert_pars_fragment:Jp,lights_pars_begin:$p,lights_toon_fragment:Qp,lights_toon_pars_fragment:jp,lights_phong_fragment:tm,lights_phong_pars_fragment:em,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:rm,lights_fragment_maps:sm,lights_fragment_end:om,logdepthbuf_fragment:am,logdepthbuf_pars_fragment:lm,logdepthbuf_pars_vertex:cm,logdepthbuf_vertex:hm,map_fragment:um,map_pars_fragment:dm,map_particle_fragment:fm,map_particle_pars_fragment:pm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphinstance_vertex:xm,morphcolor_vertex:_m,morphnormal_vertex:vm,morphtarget_pars_vertex:ym,morphtarget_vertex:Mm,normal_fragment_begin:bm,normal_fragment_maps:Sm,normal_pars_fragment:wm,normal_pars_vertex:Tm,normal_vertex:Em,normalmap_pars_fragment:Am,clearcoat_normal_fragment_begin:Cm,clearcoat_normal_fragment_maps:Rm,clearcoat_pars_fragment:Pm,iridescence_pars_fragment:Im,opaque_fragment:Lm,packing:Dm,premultiplied_alpha_fragment:Um,project_vertex:Nm,dithering_fragment:Fm,dithering_pars_fragment:Om,roughnessmap_fragment:Bm,roughnessmap_pars_fragment:km,shadowmap_pars_fragment:zm,shadowmap_pars_vertex:Vm,shadowmap_vertex:Hm,shadowmask_pars_fragment:Gm,skinbase_vertex:Wm,skinning_pars_vertex:Xm,skinning_vertex:qm,skinnormal_vertex:Ym,specularmap_fragment:Zm,specularmap_pars_fragment:Jm,tonemapping_fragment:$m,tonemapping_pars_fragment:Km,transmission_fragment:Qm,transmission_pars_fragment:jm,uv_pars_fragment:t0,uv_pars_vertex:e0,uv_vertex:n0,worldpos_vertex:i0,background_vert:r0,background_frag:s0,backgroundCube_vert:o0,backgroundCube_frag:a0,cube_vert:l0,cube_frag:c0,depth_vert:h0,depth_frag:u0,distanceRGBA_vert:d0,distanceRGBA_frag:f0,equirect_vert:p0,equirect_frag:m0,linedashed_vert:g0,linedashed_frag:x0,meshbasic_vert:_0,meshbasic_frag:v0,meshlambert_vert:y0,meshlambert_frag:M0,meshmatcap_vert:b0,meshmatcap_frag:S0,meshnormal_vert:w0,meshnormal_frag:T0,meshphong_vert:E0,meshphong_frag:A0,meshphysical_vert:C0,meshphysical_frag:R0,meshtoon_vert:P0,meshtoon_frag:I0,points_vert:L0,points_frag:D0,shadow_vert:U0,shadow_frag:N0,sprite_vert:F0,sprite_frag:O0},Pt={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},hi={basic:{uniforms:pn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:pn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ce(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:pn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:pn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:pn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new ce(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:pn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:pn([Pt.points,Pt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:pn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:pn([Pt.common,Pt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:pn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:pn([Pt.sprite,Pt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:pn([Pt.common,Pt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:pn([Pt.lights,Pt.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};hi.physical={uniforms:pn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var yl={r:0,b:0,g:0},Er=new Tn,B0=new pe;function k0(i,t,e,n,r,s,a){let o=new ce(0),l=s===!0?0:1,c,h,m=null,p=0,f=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1,T=g(M);T===null?u(o,l):T&&T.isColor&&(u(T,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(M,v){let T=g(v);T&&(T.isCubeTexture||T.mapping===go)?(h===void 0&&(h=new Ke(new oi(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Tr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Er.copy(v.backgroundRotation),Er.x*=-1,Er.y*=-1,Er.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(B0.makeRotationFromEuler(Er)),h.material.toneMapped=Se.getTransfer(T.colorSpace)!==Ie,(m!==T||p!==T.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,m=T,p=T.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Ke(new Oi(2,2),new An({name:"BackgroundMaterial",uniforms:Tr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Se.getTransfer(T.colorSpace)!==Ie,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(m!==T||p!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,m=T,p=T.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function u(M,v){M.getRGB(yl,Hc(i)),n.buffers.color.setClear(yl.r,yl.g,yl.b,v,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),l=v,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,u(o,l)},render:_,addToRenderList:d,dispose:b}}function z0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,a=!1;function o(x,I,B,D,N){let Z=!1,U=m(D,B,I);s!==U&&(s=U,c(s.object)),Z=f(x,D,B,N),Z&&g(x,D,B,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,v(x,I,B,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function m(x,I,B){let D=B.wireframe===!0,N=n[x.id];N===void 0&&(N={},n[x.id]=N);let Z=N[I.id];Z===void 0&&(Z={},N[I.id]=Z);let U=Z[D];return U===void 0&&(U=p(l()),Z[D]=U),U}function p(x){let I=[],B=[],D=[];for(let N=0;N<e;N++)I[N]=0,B[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:D,object:x,attributes:{},index:null}}function f(x,I,B,D){let N=s.attributes,Z=I.attributes,U=0,z=B.getAttributes();for(let O in z)if(z[O].location>=0){let dt=N[O],J=Z[O];if(J===void 0&&(O==="instanceMatrix"&&x.instanceMatrix&&(J=x.instanceMatrix),O==="instanceColor"&&x.instanceColor&&(J=x.instanceColor)),dt===void 0||dt.attribute!==J||J&&dt.data!==J.data)return!0;U++}return s.attributesNum!==U||s.index!==D}function g(x,I,B,D){let N={},Z=I.attributes,U=0,z=B.getAttributes();for(let O in z)if(z[O].location>=0){let dt=Z[O];dt===void 0&&(O==="instanceMatrix"&&x.instanceMatrix&&(dt=x.instanceMatrix),O==="instanceColor"&&x.instanceColor&&(dt=x.instanceColor));let J={};J.attribute=dt,dt&&dt.data&&(J.data=dt.data),N[O]=J,U++}s.attributes=N,s.attributesNum=U,s.index=D}function _(){let x=s.newAttributes;for(let I=0,B=x.length;I<B;I++)x[I]=0}function d(x){u(x,0)}function u(x,I){let B=s.newAttributes,D=s.enabledAttributes,N=s.attributeDivisors;B[x]=1,D[x]===0&&(i.enableVertexAttribArray(x),D[x]=1),N[x]!==I&&(i.vertexAttribDivisor(x,I),N[x]=I)}function b(){let x=s.newAttributes,I=s.enabledAttributes;for(let B=0,D=I.length;B<D;B++)I[B]!==x[B]&&(i.disableVertexAttribArray(B),I[B]=0)}function M(x,I,B,D,N,Z,U){U===!0?i.vertexAttribIPointer(x,I,B,N,Z):i.vertexAttribPointer(x,I,B,D,N,Z)}function v(x,I,B,D){_();let N=D.attributes,Z=B.getAttributes(),U=I.defaultAttributeValues;for(let z in Z){let O=Z[z];if(O.location>=0){let at=N[z];if(at===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(at=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(at=x.instanceColor)),at!==void 0){let dt=at.normalized,J=at.itemSize,st=t.get(at);if(st===void 0)continue;let ht=st.buffer,V=st.type,q=st.bytesPerElement,Q=V===i.INT||V===i.UNSIGNED_INT||at.gpuType===Va;if(at.isInterleavedBufferAttribute){let rt=at.data,gt=rt.stride,yt=at.offset;if(rt.isInstancedInterleavedBuffer){for(let mt=0;mt<O.locationSize;mt++)u(O.location+mt,rt.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let mt=0;mt<O.locationSize;mt++)d(O.location+mt);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let mt=0;mt<O.locationSize;mt++)M(O.location+mt,J/O.locationSize,V,dt,gt*q,(yt+J/O.locationSize*mt)*q,Q)}else{if(at.isInstancedBufferAttribute){for(let rt=0;rt<O.locationSize;rt++)u(O.location+rt,at.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let rt=0;rt<O.locationSize;rt++)d(O.location+rt);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let rt=0;rt<O.locationSize;rt++)M(O.location+rt,J/O.locationSize,V,dt,J*q,J/O.locationSize*rt*q,Q)}}else if(U!==void 0){let dt=U[z];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(O.location,dt);break;case 3:i.vertexAttrib3fv(O.location,dt);break;case 4:i.vertexAttrib4fv(O.location,dt);break;default:i.vertexAttrib1fv(O.location,dt)}}}}b()}function T(){L();for(let x in n){let I=n[x];for(let B in I){let D=I[B];for(let N in D)h(D[N].object),delete D[N];delete I[B]}delete n[x]}}function E(x){if(n[x.id]===void 0)return;let I=n[x.id];for(let B in I){let D=I[B];for(let N in D)h(D[N].object),delete D[N];delete I[B]}delete n[x.id]}function C(x){for(let I in n){let B=n[I];if(B[x.id]===void 0)continue;let D=B[x.id];for(let N in D)h(D[N].object),delete D[N];delete B[x.id]}}function L(){w(),a=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:d,disableUnusedAttributes:b}}function V0(i,t,e){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,m){m!==0&&(i.drawArraysInstanced(n,c,h,m),e.update(h,n,m))}function o(c,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,m);let f=0;for(let g=0;g<m;g++)f+=h[g];e.update(f,n,1)}function l(c,h,m,p){if(m===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,m);let g=0;for(let _=0;_<m;_++)g+=h[_]*p[_];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function H0(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==On&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let L=C===ms&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ci&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==qn&&!L)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:d,maxAttributes:u,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:T,maxSamples:E}}function G0(i){let t=this,e=null,n=0,r=!1,s=!1,a=new ni,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let f=m.length!==0||p||n!==0||r;return r=p,n=m.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,p){e=h(m,p,0)},this.setState=function(m,p,f){let g=m.clippingPlanes,_=m.clipIntersection,d=m.clipShadows,u=i.get(m);if(!r||g===null||g.length===0||s&&!d)s?h(null):c();else{let b=s?0:n,M=b*4,v=u.clippingState||null;l.value=v,v=h(g,p,M,f);for(let T=0;T!==M;++T)v[T]=e[T];u.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,p,f,g){let _=m!==null?m.length:0,d=null;if(_!==0){if(d=l.value,g!==!0||d===null){let u=f+_*4,b=p.matrixWorldInverse;o.getNormalMatrix(b),(d===null||d.length<u)&&(d=new Float32Array(u));for(let M=0,v=f;M!==_;++M,v+=4)a.copy(m[M]).applyMatrix4(b,o),a.normal.toArray(d,v),d[v+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}function W0(i){let t=new WeakMap;function e(a,o){return o===Ba?a.mapping=Sr:o===ka&&(a.mapping=wr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ba||o===ka)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ma(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",r),e(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var ys=4,sd=[.125,.215,.35,.446,.526,.582],Rr=20,qc=new po,od=new ce,Yc=null,Zc=0,Jc=0,$c=!1,Cr=(1+Math.sqrt(5))/2,vs=1/Cr,ad=[new G(-Cr,vs,0),new G(Cr,vs,0),new G(-vs,0,Cr),new G(vs,0,Cr),new G(0,Cr,-vs),new G(0,Cr,vs),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],X0=new G,Sl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=X0}=s;Yc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Jc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Yc,Zc,Jc),this._renderer.xr.enabled=$c,t.scissorTest=!1,Ml(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Sr||t.mapping===wr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Yc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Jc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:ms,format:On,colorSpace:yr,depthBuffer:!1},r=ld(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ld(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q0(s)),this._blurMaterial=Y0(s,t,e)}return r}_compileMaterial(t){let e=new Ke(this._lodPlanes[0],t);this._renderer.compile(e,qc)}_sceneToCubeUV(t,e,n,r,s){let l=new cn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],m=this._renderer,p=m.autoClear,f=m.toneMapping;m.getClearColor(od),m.toneMapping=ki,m.autoClear=!1;let g=new Fn({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),_=new Ke(new oi,g),d=!1,u=t.background;u?u.isColor&&(g.color.copy(u),t.background=null,d=!0):(g.color.copy(od),d=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[b],s.y,s.z)):M===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[b]));let v=this._cubeSize;Ml(r,M*v,b>2?v:0,v,v),m.setRenderTarget(r),d&&m.render(_,l),m.render(t,l)}_.geometry.dispose(),_.material.dispose(),m.toneMapping=f,m.autoClear=p,t.background=u}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===Sr||t.mapping===wr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Ke(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let l=this._cubeSize;Ml(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,qc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ad[(r-s-1)%ad.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,m=new Ke(this._lodPlanes[r],c),p=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Rr-1),_=s/g,d=isFinite(s)?1+Math.floor(h*_):Rr;d>Rr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Rr}`);let u=[],b=0;for(let C=0;C<Rr;++C){let L=C/_,w=Math.exp(-L*L/2);u.push(w),C===0?b+=w:C<d&&(b+=2*w)}for(let C=0;C<u.length;C++)u[C]=u[C]/b;p.envMap.value=t.texture,p.samples.value=d,p.weights.value=u,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-n;let v=this._sizeLods[r],T=3*v*(r>M-ys?r-M+ys:0),E=4*(this._cubeSize-v);Ml(e,T,E,3*v,2*v),l.setRenderTarget(e),l.render(m,qc)}};function q0(i){let t=[],e=[],n=[],r=i,s=i-ys+1+sd.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);e.push(o);let l=1/o;a>i-ys?l=sd[a-i+ys-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,m=1+c,p=[h,h,m,h,m,m,h,h,m,m,h,m],f=6,g=6,_=3,d=2,u=1,b=new Float32Array(_*g*f),M=new Float32Array(d*g*f),v=new Float32Array(u*g*f);for(let E=0;E<f;E++){let C=E%3*2/3-1,L=E>2?0:-1,w=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];b.set(w,_*g*E),M.set(p,d*g*E);let x=[E,E,E,E,E,E];v.set(x,u*g*E)}let T=new En;T.setAttribute("position",new Sn(b,_)),T.setAttribute("uv",new Sn(M,d)),T.setAttribute("faceIndex",new Sn(v,u)),t.push(T),r>ys&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ld(i,t,e){let n=new ri(i,t,e);return n.texture.mapping=go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ml(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Y0(i,t,e){let n=new Float32Array(Rr),r=new G(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Rr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function cd(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function hd(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function oh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Z0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ba||l===ka,h=l===Sr||l===wr;if(c||h){let m=t.get(o),p=m!==void 0?m.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new Sl(i)),m=c?e.fromEquirectangular(o,m):e.fromCubemap(o,m),m.texture.pmremVersion=o.pmremVersion,t.set(o,m),m.texture;if(m!==void 0)return m.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&r(f)?(e===null&&(e=new Sl(i)),m=c?e.fromEquirectangular(o):e.fromCubemap(o),m.texture.pmremVersion=o.pmremVersion,t.set(o,m),o.addEventListener("dispose",s),m.texture):null}}}return o}function r(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function J0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&So("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function $0(i,t,e,n){let r={},s=new WeakMap;function a(m){let p=m.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete r[p.id];let f=s.get(p);f&&(t.remove(f),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(m,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,e.memory.geometries++),p}function l(m){let p=m.attributes;for(let f in p)t.update(p[f],i.ARRAY_BUFFER)}function c(m){let p=[],f=m.index,g=m.attributes.position,_=0;if(f!==null){let b=f.array;_=f.version;for(let M=0,v=b.length;M<v;M+=3){let T=b[M+0],E=b[M+1],C=b[M+2];p.push(T,E,E,C,C,T)}}else if(g!==void 0){let b=g.array;_=g.version;for(let M=0,v=b.length/3-1;M<v;M+=3){let T=M+0,E=M+1,C=M+2;p.push(T,E,E,C,C,T)}}else return;let d=new(Vc(p)?js:Qs)(p,1);d.version=_;let u=s.get(m);u&&t.remove(u),s.set(m,d)}function h(m){let p=s.get(m);if(p){let f=m.index;f!==null&&p.version<f.version&&c(m)}else c(m);return s.get(m)}return{get:o,update:l,getWireframeAttribute:h}}function K0(i,t,e){let n;function r(p){n=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,f){i.drawElements(n,f,s,p*a),e.update(f,n,1)}function c(p,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,p*a,g),e.update(f,n,g))}function h(p,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,p,0,g);let d=0;for(let u=0;u<g;u++)d+=f[u];e.update(d,n,1)}function m(p,f,g,_){if(g===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<p.length;u++)c(p[u]/a,f[u],_[u]);else{d.multiDrawElementsInstancedWEBGL(n,f,0,s,p,0,_,0,g);let u=0;for(let b=0;b<g;b++)u+=f[b]*_[b];e.update(u,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function Q0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function j0(i,t,e){let n=new WeakMap,r=new Pe;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==m){let w=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let v=o.attributes.position.count*M,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*T*4*m),C=new Ks(E,v,T,m);C.type=qn,C.needsUpdate=!0;let L=M*4;for(let x=0;x<m;x++){let I=d[x],B=u[x],D=b[x],N=v*T*4*x;for(let Z=0;Z<I.count;Z++){let U=Z*L;f===!0&&(r.fromBufferAttribute(I,Z),E[N+U+0]=r.x,E[N+U+1]=r.y,E[N+U+2]=r.z,E[N+U+3]=0),g===!0&&(r.fromBufferAttribute(B,Z),E[N+U+4]=r.x,E[N+U+5]=r.y,E[N+U+6]=r.z,E[N+U+7]=0),_===!0&&(r.fromBufferAttribute(D,Z),E[N+U+8]=r.x,E[N+U+9]=r.y,E[N+U+10]=r.z,E[N+U+11]=D.itemSize===4?r.w:1)}}p={count:m,texture:C,size:new _e(v,T)},n.set(o,p),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function tg(i,t,e,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,m=t.get(l,h);if(r.get(m)!==c&&(t.update(m),r.set(m,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return m}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}var Rd=new vn,ud=new ao(1,1),Pd=new Ks,Id=new fa,Ld=new eo,dd=[],fd=[],pd=new Float32Array(16),md=new Float32Array(9),gd=new Float32Array(4);function bs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=dd[r];if(s===void 0&&(s=new Float32Array(r),dd[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Tl(i,t){let e=fd[t];e===void 0&&(e=new Int32Array(t),fd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function eg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function sg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(nn(e,n))return;gd.set(n),i.uniformMatrix2fv(this.addr,!1,gd),rn(e,n)}}function og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(nn(e,n))return;md.set(n),i.uniformMatrix3fv(this.addr,!1,md),rn(e,n)}}function ag(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(nn(e,n))return;pd.set(n),i.uniformMatrix4fv(this.addr,!1,pd),rn(e,n)}}function lg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function gg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ud.compareFunction=Bc,s=ud):s=Rd,e.setTexture2D(t||s,r)}function xg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Id,r)}function _g(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Ld,r)}function vg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Pd,r)}function yg(i){switch(i){case 5126:return eg;case 35664:return ng;case 35665:return ig;case 35666:return rg;case 35674:return sg;case 35675:return og;case 35676:return ag;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return hg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return vg}}function Mg(i,t){i.uniform1fv(this.addr,t)}function bg(i,t){let e=bs(t,this.size,2);i.uniform2fv(this.addr,e)}function Sg(i,t){let e=bs(t,this.size,3);i.uniform3fv(this.addr,e)}function wg(i,t){let e=bs(t,this.size,4);i.uniform4fv(this.addr,e)}function Tg(i,t){let e=bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Eg(i,t){let e=bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ag(i,t){let e=bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cg(i,t){i.uniform1iv(this.addr,t)}function Rg(i,t){i.uniform2iv(this.addr,t)}function Pg(i,t){i.uniform3iv(this.addr,t)}function Ig(i,t){i.uniform4iv(this.addr,t)}function Lg(i,t){i.uniform1uiv(this.addr,t)}function Dg(i,t){i.uniform2uiv(this.addr,t)}function Ug(i,t){i.uniform3uiv(this.addr,t)}function Ng(i,t){i.uniform4uiv(this.addr,t)}function Fg(i,t,e){let n=this.cache,r=t.length,s=Tl(e,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||Rd,s[a])}function Og(i,t,e){let n=this.cache,r=t.length,s=Tl(e,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Id,s[a])}function Bg(i,t,e){let n=this.cache,r=t.length,s=Tl(e,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Ld,s[a])}function kg(i,t,e){let n=this.cache,r=t.length,s=Tl(e,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Pd,s[a])}function zg(i){switch(i){case 5126:return Mg;case 35664:return bg;case 35665:return Sg;case 35666:return wg;case 35674:return Tg;case 35675:return Eg;case 35676:return Ag;case 5124:case 35670:return Cg;case 35667:case 35671:return Rg;case 35668:case 35672:return Pg;case 35669:case 35673:return Ig;case 5125:return Lg;case 36294:return Dg;case 36295:return Ug;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return kg}}var Qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yg(e.type)}},jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zg(e.type)}},th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function xd(i,t){i.seq.push(t),i.map[t.id]=t}function Vg(i,t,e){let n=i.name,r=n.length;for(Kc.lastIndex=0;;){let s=Kc.exec(n),a=Kc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){xd(e,c===void 0?new Qc(o,i,t):new jc(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new th(o),xd(e,m)),e=m}}}var Ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);Vg(s,a,this)}}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function _d(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Hg=37297,Gg=0;function Wg(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var vd=new ie;function Xg(i){Se._getMatrix(vd,Se.workingColorSpace,i);let t=`mat3( ${vd.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case Zs:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+Wg(i.getShaderSource(t),a)}else return r}function qg(i,t){let e=Xg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Yg(i,t){let e;switch(t){case Uu:e="Linear";break;case Nu:e="Reinhard";break;case Fu:e="Cineon";break;case Ou:e="ACESFilmic";break;case ku:e="AgX";break;case zu:e="Neutral";break;case Bu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bl=new G;function Zg(){Se.getLuminanceCoefficients(bl);let i=bl.x.toFixed(4),t=bl.y.toFixed(4),e=bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wo).join(`
`)}function $g(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function wo(i){return i!==""}function Md(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function eh(i){return i.replace(Qg,t1)}var jg=new Map;function t1(i,t){let e=de[t];if(e===void 0){let n=jg.get(t);if(n!==void 0)e=de[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return eh(e)}var e1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(i){return i.replace(e1,n1)}function n1(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function wd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function i1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===fu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(t="SHADOWMAP_TYPE_VSM"),t}function r1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Sr:case wr:t="ENVMAP_TYPE_CUBE";break;case go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function s1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case wr:t="ENVMAP_MODE_REFRACTION";break}return t}function o1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ec:t="ENVMAP_BLENDING_MULTIPLY";break;case Lu:t="ENVMAP_BLENDING_MIX";break;case Du:t="ENVMAP_BLENDING_ADD";break}return t}function a1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function l1(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=i1(e),c=r1(e),h=s1(e),m=o1(e),p=a1(e),f=Jg(e),g=$g(s),_=r.createProgram(),d,u,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(wo).join(`
`),d.length>0&&(d+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(wo).join(`
`),u.length>0&&(u+=`
`)):(d=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wo).join(`
`),u=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?de.tonemapping_pars_fragment:"",e.toneMapping!==ki?Yg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,qg("linearToOutputTexel",e.outputColorSpace),Zg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wo).join(`
`)),a=eh(a),a=Md(a,e),a=bd(a,e),o=eh(o),o=Md(o,e),o=bd(o,e),a=Sd(a),o=Sd(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,d=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,u=["#define varying in",e.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=b+d+a,v=b+u+o,T=_d(r,r.VERTEX_SHADER,M),E=_d(r,r.FRAGMENT_SHADER,v);r.attachShader(_,T),r.attachShader(_,E),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function C(I){if(i.debug.checkShaderErrors){let B=r.getProgramInfoLog(_).trim(),D=r.getShaderInfoLog(T).trim(),N=r.getShaderInfoLog(E).trim(),Z=!0,U=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,T,E);else{let z=yd(r,T,"vertex"),O=yd(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+z+`
`+O)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(D===""||N==="")&&(U=!1);U&&(I.diagnostics={runnable:Z,programLog:B,vertexShader:{log:D,prefix:d},fragmentShader:{log:N,prefix:u}})}r.deleteShader(T),r.deleteShader(E),L=new Ms(r,_),w=Kg(r,_)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(_,Hg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=E,this}var c1=0,nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ih(t),e.set(t,n)),n}},ih=class{constructor(t){this.id=c1++,this.code=t,this.usedTimes=0}};function h1(i,t,e,n,r,s,a){let o=new os,l=new nh,c=new Set,h=[],m=r.logarithmicDepthBuffer,p=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function d(w,x,I,B,D){let N=B.fog,Z=D.geometry,U=w.isMeshStandardMaterial?B.environment:null,z=(w.isMeshStandardMaterial?e:t).get(w.envMap||U),O=z&&z.mapping===go?z.image.height:null,at=g[w.type];w.precision!==null&&(f=r.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let dt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,J=dt!==void 0?dt.length:0,st=0;Z.morphAttributes.position!==void 0&&(st=1),Z.morphAttributes.normal!==void 0&&(st=2),Z.morphAttributes.color!==void 0&&(st=3);let ht,V,q,Q;if(at){let fe=hi[at];ht=fe.vertexShader,V=fe.fragmentShader}else ht=w.vertexShader,V=w.fragmentShader,l.update(w),q=l.getVertexShaderID(w),Q=l.getFragmentShaderID(w);let rt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),yt=D.isInstancedMesh===!0,mt=D.isBatchedMesh===!0,Ht=!!w.map,_t=!!w.matcap,ot=!!z,P=!!w.aoMap,ne=!!w.lightMap,Bt=!!w.bumpMap,kt=!!w.normalMap,Ct=!!w.displacementMap,Yt=!!w.emissiveMap,Et=!!w.metalnessMap,A=!!w.roughnessMap,y=w.anisotropy>0,W=w.clearcoat>0,K=w.dispersion>0,Y=w.iridescence>0,nt=w.sheen>0,lt=w.transmission>0,vt=y&&!!w.anisotropyMap,Mt=W&&!!w.clearcoatMap,oe=W&&!!w.clearcoatNormalMap,xt=W&&!!w.clearcoatRoughnessMap,Lt=Y&&!!w.iridescenceMap,Wt=Y&&!!w.iridescenceThicknessMap,Zt=nt&&!!w.sheenColorMap,Ut=nt&&!!w.sheenRoughnessMap,ae=!!w.specularMap,Ft=!!w.specularColorMap,ue=!!w.specularIntensityMap,F=lt&&!!w.transmissionMap,wt=lt&&!!w.thicknessMap,X=!!w.gradientMap,ut=!!w.alphaMap,Dt=w.alphaTest>0,Rt=!!w.alphaHash,Kt=!!w.extensions,Ee=ki;w.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Ee=i.toneMapping);let Je={shaderID:at,shaderType:w.type,shaderName:w.name,vertexShader:ht,fragmentShader:V,defines:w.defines,customVertexShaderID:q,customFragmentShaderID:Q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:mt,batchingColor:mt&&D._colorsTexture!==null,instancing:yt,instancingColor:yt&&D.instanceColor!==null,instancingMorph:yt&&D.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:yr,alphaToCoverage:!!w.alphaToCoverage,map:Ht,matcap:_t,envMap:ot,envMapMode:ot&&z.mapping,envMapCubeUVHeight:O,aoMap:P,lightMap:ne,bumpMap:Bt,normalMap:kt,displacementMap:p&&Ct,emissiveMap:Yt,normalMapObjectSpace:kt&&w.normalMapType===Wu,normalMapTangentSpace:kt&&w.normalMapType===Oc,metalnessMap:Et,roughnessMap:A,anisotropy:y,anisotropyMap:vt,clearcoat:W,clearcoatMap:Mt,clearcoatNormalMap:oe,clearcoatRoughnessMap:xt,dispersion:K,iridescence:Y,iridescenceMap:Lt,iridescenceThicknessMap:Wt,sheen:nt,sheenColorMap:Zt,sheenRoughnessMap:Ut,specularMap:ae,specularColorMap:Ft,specularIntensityMap:ue,transmission:lt,transmissionMap:F,thicknessMap:wt,gradientMap:X,opaque:w.transparent===!1&&w.blending===_r&&w.alphaToCoverage===!1,alphaMap:ut,alphaTest:Dt,alphaHash:Rt,combine:w.combine,mapUv:Ht&&_(w.map.channel),aoMapUv:P&&_(w.aoMap.channel),lightMapUv:ne&&_(w.lightMap.channel),bumpMapUv:Bt&&_(w.bumpMap.channel),normalMapUv:kt&&_(w.normalMap.channel),displacementMapUv:Ct&&_(w.displacementMap.channel),emissiveMapUv:Yt&&_(w.emissiveMap.channel),metalnessMapUv:Et&&_(w.metalnessMap.channel),roughnessMapUv:A&&_(w.roughnessMap.channel),anisotropyMapUv:vt&&_(w.anisotropyMap.channel),clearcoatMapUv:Mt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:oe&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&_(w.sheenRoughnessMap.channel),specularMapUv:ae&&_(w.specularMap.channel),specularColorMapUv:Ft&&_(w.specularColorMap.channel),specularIntensityMapUv:ue&&_(w.specularIntensityMap.channel),transmissionMapUv:F&&_(w.transmissionMap.channel),thicknessMapUv:wt&&_(w.thicknessMap.channel),alphaMapUv:ut&&_(w.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(kt||y),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!Z.attributes.uv&&(Ht||ut),fog:!!N,useFog:w.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:gt,skinning:D.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:st,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:Ht&&w.map.isVideoTexture===!0&&Se.getTransfer(w.map.colorSpace)===Ie,decodeVideoTextureEmissive:Yt&&w.emissiveMap.isVideoTexture===!0&&Se.getTransfer(w.emissiveMap.colorSpace)===Ie,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===li,flipSided:w.side===un,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Kt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&w.extensions.multiDraw===!0||mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function u(w){let x=[];if(w.shaderID?x.push(w.shaderID):(x.push(w.customVertexShaderID),x.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)x.push(I),x.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(b(x,w),M(x,w),x.push(i.outputColorSpace)),x.push(w.customProgramCacheKey),x.join()}function b(w,x){w.push(x.precision),w.push(x.outputColorSpace),w.push(x.envMapMode),w.push(x.envMapCubeUVHeight),w.push(x.mapUv),w.push(x.alphaMapUv),w.push(x.lightMapUv),w.push(x.aoMapUv),w.push(x.bumpMapUv),w.push(x.normalMapUv),w.push(x.displacementMapUv),w.push(x.emissiveMapUv),w.push(x.metalnessMapUv),w.push(x.roughnessMapUv),w.push(x.anisotropyMapUv),w.push(x.clearcoatMapUv),w.push(x.clearcoatNormalMapUv),w.push(x.clearcoatRoughnessMapUv),w.push(x.iridescenceMapUv),w.push(x.iridescenceThicknessMapUv),w.push(x.sheenColorMapUv),w.push(x.sheenRoughnessMapUv),w.push(x.specularMapUv),w.push(x.specularColorMapUv),w.push(x.specularIntensityMapUv),w.push(x.transmissionMapUv),w.push(x.thicknessMapUv),w.push(x.combine),w.push(x.fogExp2),w.push(x.sizeAttenuation),w.push(x.morphTargetsCount),w.push(x.morphAttributeCount),w.push(x.numDirLights),w.push(x.numPointLights),w.push(x.numSpotLights),w.push(x.numSpotLightMaps),w.push(x.numHemiLights),w.push(x.numRectAreaLights),w.push(x.numDirLightShadows),w.push(x.numPointLightShadows),w.push(x.numSpotLightShadows),w.push(x.numSpotLightShadowsWithMaps),w.push(x.numLightProbes),w.push(x.shadowMapType),w.push(x.toneMapping),w.push(x.numClippingPlanes),w.push(x.numClipIntersection),w.push(x.depthPacking)}function M(w,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let x=g[w.type],I;if(x){let B=hi[x];I=id.clone(B.uniforms)}else I=w.uniforms;return I}function T(w,x){let I;for(let B=0,D=h.length;B<D;B++){let N=h[B];if(N.cacheKey===x){I=N,++I.usedTimes;break}}return I===void 0&&(I=new l1(i,x,w,s),h.push(I)),I}function E(w){if(--w.usedTimes===0){let x=h.indexOf(w);h[x]=h[h.length-1],h.pop(),w.destroy()}}function C(w){l.remove(w)}function L(){l.dispose()}return{getParameters:d,getProgramCacheKey:u,getUniforms:v,acquireProgram:T,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:L}}function u1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function d1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Td(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ed(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(m,p,f,g,_,d){let u=i[t];return u===void 0?(u={id:m.id,object:m,geometry:p,material:f,groupOrder:g,renderOrder:m.renderOrder,z:_,group:d},i[t]=u):(u.id=m.id,u.object=m,u.geometry=p,u.material=f,u.groupOrder=g,u.renderOrder=m.renderOrder,u.z=_,u.group=d),t++,u}function o(m,p,f,g,_,d){let u=a(m,p,f,g,_,d);f.transmission>0?n.push(u):f.transparent===!0?r.push(u):e.push(u)}function l(m,p,f,g,_,d){let u=a(m,p,f,g,_,d);f.transmission>0?n.unshift(u):f.transparent===!0?r.unshift(u):e.unshift(u)}function c(m,p){e.length>1&&e.sort(m||d1),n.length>1&&n.sort(p||Td),r.length>1&&r.sort(p||Td)}function h(){for(let m=t,p=i.length;m<p;m++){let f=i[m];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function f1(){let i=new WeakMap;function t(n,r){let s=i.get(n),a;return s===void 0?(a=new Ed,i.set(n,[a])):r>=s.length?(a=new Ed,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function p1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new ce};break;case"SpotLight":e={position:new G,direction:new G,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function m1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var g1=0;function x1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _1(i){let t=new p1,e=m1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let r=new G,s=new pe,a=new pe;function o(c){let h=0,m=0,p=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,_=0,d=0,u=0,b=0,M=0,v=0,T=0,E=0,C=0;c.sort(x1);for(let w=0,x=c.length;w<x;w++){let I=c[w],B=I.color,D=I.intensity,N=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=B.r*D,m+=B.g*D,p+=B.b*D;else if(I.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(I.sh.coefficients[U],D);C++}else if(I.isDirectionalLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,O=e.get(I);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=I.shadow.matrix,b++}n.directional[f]=U,f++}else if(I.isSpotLight){let U=t.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(B).multiplyScalar(D),U.distance=N,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,n.spot[_]=U;let z=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,z.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[_]=z.matrix,I.castShadow){let O=e.get(I);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,n.spotShadow[_]=O,n.spotShadowMap[_]=Z,v++}_++}else if(I.isRectAreaLight){let U=t.get(I);U.color.copy(B).multiplyScalar(D),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),n.rectArea[d]=U,d++}else if(I.isPointLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){let z=I.shadow,O=e.get(I);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=I.shadow.matrix,M++}n.point[g]=U,g++}else if(I.isHemisphereLight){let U=t.get(I);U.skyColor.copy(I.color).multiplyScalar(D),U.groundColor.copy(I.groundColor).multiplyScalar(D),n.hemi[u]=U,u++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=p;let L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==d||L.hemiLength!==u||L.numDirectionalShadows!==b||L.numPointShadows!==M||L.numSpotShadows!==v||L.numSpotMaps!==T||L.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=d,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,L.directionalLength=f,L.pointLength=g,L.spotLength=_,L.rectAreaLength=d,L.hemiLength=u,L.numDirectionalShadows=b,L.numPointShadows=M,L.numSpotShadows=v,L.numSpotMaps=T,L.numLightProbes=C,n.version=g1++)}function l(c,h){let m=0,p=0,f=0,g=0,_=0,d=h.matrixWorldInverse;for(let u=0,b=c.length;u<b;u++){let M=c[u];if(M.isDirectionalLight){let v=n.directional[m];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),m++}else if(M.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(d),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),f++}else if(M.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(d),a.identity(),s.copy(M.matrixWorld),s.premultiply(d),a.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let v=n.point[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(d),_++}}}return{setup:o,setupView:l,state:n}}function Ad(i){let t=new _1(i),e=[],n=[];function r(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function v1(i){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new Ad(i),t.set(r,[o])):s>=a.length?(o=new Ad(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function b1(i,t,e){let n=new ls,r=new _e,s=new _e,a=new Pe,o=new xa({depthPacking:Gu}),l=new _a,c={},h=e.maxTextureSize,m={[Di]:un,[un]:Di,[li]:li},p=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:y1,fragmentShader:M1}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new En;g.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ke(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bc;let u=this.type;this.render=function(E,C,L){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;let w=i.getRenderTarget(),x=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Bi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let D=u!==ai&&this.type===ai,N=u===ai&&this.type!==ai;for(let Z=0,U=E.length;Z<U;Z++){let z=E[Z],O=z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let at=O.getFrameExtents();if(r.multiply(at),s.copy(O.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/at.x),r.x=s.x*at.x,O.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/at.y),r.y=s.y*at.y,O.mapSize.y=s.y)),O.map===null||D===!0||N===!0){let J=this.type!==ai?{minFilter:wn,magFilter:wn}:{};O.map!==null&&O.map.dispose(),O.map=new ri(r.x,r.y,J),O.map.texture.name=z.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let dt=O.getViewportCount();for(let J=0;J<dt;J++){let st=O.getViewport(J);a.set(s.x*st.x,s.y*st.y,s.x*st.z,s.y*st.w),B.viewport(a),O.updateMatrices(z,J),n=O.getFrustum(),v(C,L,O.camera,z,this.type)}O.isPointLightShadow!==!0&&this.type===ai&&b(O,L),O.needsUpdate=!1}u=this.type,d.needsUpdate=!1,i.setRenderTarget(w,x,I)};function b(E,C){let L=t.update(_);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ri(r.x,r.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(C,null,L,p,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(C,null,L,f,_,null)}function M(E,C,L,w){let x=null,I=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)x=I;else if(x=L.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let B=x.uuid,D=C.uuid,N=c[B];N===void 0&&(N={},c[B]=N);let Z=N[D];Z===void 0&&(Z=x.clone(),N[D]=Z,C.addEventListener("dispose",T)),x=Z}if(x.visible=C.visible,x.wireframe=C.wireframe,w===ai?x.side=C.shadowSide!==null?C.shadowSide:C.side:x.side=C.shadowSide!==null?C.shadowSide:m[C.side],x.alphaMap=C.alphaMap,x.alphaTest=C.alphaTest,x.map=C.map,x.clipShadows=C.clipShadows,x.clippingPlanes=C.clippingPlanes,x.clipIntersection=C.clipIntersection,x.displacementMap=C.displacementMap,x.displacementScale=C.displacementScale,x.displacementBias=C.displacementBias,x.wireframeLinewidth=C.wireframeLinewidth,x.linewidth=C.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let B=i.properties.get(x);B.light=L}return x}function v(E,C,L,w,x){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===ai)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);let D=t.update(E),N=E.material;if(Array.isArray(N)){let Z=D.groups;for(let U=0,z=Z.length;U<z;U++){let O=Z[U],at=N[O.materialIndex];if(at&&at.visible){let dt=M(E,at,w,x);E.onBeforeShadow(i,E,C,L,D,dt,O),i.renderBufferDirect(L,null,D,dt,E,O),E.onAfterShadow(i,E,C,L,D,dt,O)}}}else if(N.visible){let Z=M(E,N,w,x);E.onBeforeShadow(i,E,C,L,D,Z,null),i.renderBufferDirect(L,null,D,Z,E,null),E.onAfterShadow(i,E,C,L,D,Z,null)}}let B=E.children;for(let D=0,N=B.length;D<N;D++)v(B[D],C,L,w,x)}function T(E){E.target.removeEventListener("dispose",T);for(let L in c){let w=c[L],x=E.target.uuid;x in w&&(w[x].dispose(),delete w[x])}}}var S1={[Ia]:La,[Da]:Fa,[Ua]:Oa,[vr]:Na,[La]:Ia,[Fa]:Da,[Oa]:Ua,[Na]:vr};function w1(i,t){function e(){let F=!1,wt=new Pe,X=null,ut=new Pe(0,0,0,0);return{setMask:function(Dt){X!==Dt&&!F&&(i.colorMask(Dt,Dt,Dt,Dt),X=Dt)},setLocked:function(Dt){F=Dt},setClear:function(Dt,Rt,Kt,Ee,Je){Je===!0&&(Dt*=Ee,Rt*=Ee,Kt*=Ee),wt.set(Dt,Rt,Kt,Ee),ut.equals(wt)===!1&&(i.clearColor(Dt,Rt,Kt,Ee),ut.copy(wt))},reset:function(){F=!1,X=null,ut.set(-1,0,0,0)}}}function n(){let F=!1,wt=!1,X=null,ut=null,Dt=null;return{setReversed:function(Rt){if(wt!==Rt){let Kt=t.get("EXT_clip_control");Rt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),wt=Rt;let Ee=Dt;Dt=null,this.setClear(Ee)}},getReversed:function(){return wt},setTest:function(Rt){Rt?rt(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(Rt){X!==Rt&&!F&&(i.depthMask(Rt),X=Rt)},setFunc:function(Rt){if(wt&&(Rt=S1[Rt]),ut!==Rt){switch(Rt){case Ia:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Da:i.depthFunc(i.LESS);break;case vr:i.depthFunc(i.LEQUAL);break;case Ua:i.depthFunc(i.EQUAL);break;case Na:i.depthFunc(i.GEQUAL);break;case Fa:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=Rt}},setLocked:function(Rt){F=Rt},setClear:function(Rt){Dt!==Rt&&(wt&&(Rt=1-Rt),i.clearDepth(Rt),Dt=Rt)},reset:function(){F=!1,X=null,ut=null,Dt=null,wt=!1}}}function r(){let F=!1,wt=null,X=null,ut=null,Dt=null,Rt=null,Kt=null,Ee=null,Je=null;return{setTest:function(fe){F||(fe?rt(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(fe){wt!==fe&&!F&&(i.stencilMask(fe),wt=fe)},setFunc:function(fe,qt,We){(X!==fe||ut!==qt||Dt!==We)&&(i.stencilFunc(fe,qt,We),X=fe,ut=qt,Dt=We)},setOp:function(fe,qt,We){(Rt!==fe||Kt!==qt||Ee!==We)&&(i.stencilOp(fe,qt,We),Rt=fe,Kt=qt,Ee=We)},setLocked:function(fe){F=fe},setClear:function(fe){Je!==fe&&(i.clearStencil(fe),Je=fe)},reset:function(){F=!1,wt=null,X=null,ut=null,Dt=null,Rt=null,Kt=null,Ee=null,Je=null}}}let s=new e,a=new n,o=new r,l=new WeakMap,c=new WeakMap,h={},m={},p=new WeakMap,f=[],g=null,_=!1,d=null,u=null,b=null,M=null,v=null,T=null,E=null,C=new ce(0,0,0),L=0,w=!1,x=null,I=null,B=null,D=null,N=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,z=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=z>=1):O.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=z>=2);let at=null,dt={},J=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),ht=new Pe().fromArray(J),V=new Pe().fromArray(st);function q(F,wt,X,ut){let Dt=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(F,Rt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<X;Kt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(wt,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(wt+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return Rt}let Q={};Q[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(i.DEPTH_TEST),a.setFunc(vr),Bt(!1),kt(Mc),rt(i.CULL_FACE),P(Bi);function rt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function gt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function yt(F,wt){return m[F]!==wt?(i.bindFramebuffer(F,wt),m[F]=wt,F===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=wt),F===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=wt),!0):!1}function mt(F,wt){let X=f,ut=!1;if(F){X=p.get(wt),X===void 0&&(X=[],p.set(wt,X));let Dt=F.textures;if(X.length!==Dt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Kt=Dt.length;Rt<Kt;Rt++)X[Rt]=i.COLOR_ATTACHMENT0+Rt;X.length=Dt.length,ut=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,ut=!0);ut&&i.drawBuffers(X)}function Ht(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let _t={[rr]:i.FUNC_ADD,[mu]:i.FUNC_SUBTRACT,[gu]:i.FUNC_REVERSE_SUBTRACT};_t[xu]=i.MIN,_t[_u]=i.MAX;let ot={[vu]:i.ZERO,[yu]:i.ONE,[Mu]:i.SRC_COLOR,[oa]:i.SRC_ALPHA,[Au]:i.SRC_ALPHA_SATURATE,[Tu]:i.DST_COLOR,[Su]:i.DST_ALPHA,[bu]:i.ONE_MINUS_SRC_COLOR,[aa]:i.ONE_MINUS_SRC_ALPHA,[Eu]:i.ONE_MINUS_DST_COLOR,[wu]:i.ONE_MINUS_DST_ALPHA,[Cu]:i.CONSTANT_COLOR,[Ru]:i.ONE_MINUS_CONSTANT_COLOR,[Pu]:i.CONSTANT_ALPHA,[Iu]:i.ONE_MINUS_CONSTANT_ALPHA};function P(F,wt,X,ut,Dt,Rt,Kt,Ee,Je,fe){if(F===Bi){_===!0&&(gt(i.BLEND),_=!1);return}if(_===!1&&(rt(i.BLEND),_=!0),F!==pu){if(F!==d||fe!==w){if((u!==rr||v!==rr)&&(i.blendEquation(i.FUNC_ADD),u=rr,v=rr),fe)switch(F){case _r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sc:i.blendFunc(i.ONE,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,M=null,T=null,E=null,C.set(0,0,0),L=0,d=F,w=fe}return}Dt=Dt||wt,Rt=Rt||X,Kt=Kt||ut,(wt!==u||Dt!==v)&&(i.blendEquationSeparate(_t[wt],_t[Dt]),u=wt,v=Dt),(X!==b||ut!==M||Rt!==T||Kt!==E)&&(i.blendFuncSeparate(ot[X],ot[ut],ot[Rt],ot[Kt]),b=X,M=ut,T=Rt,E=Kt),(Ee.equals(C)===!1||Je!==L)&&(i.blendColor(Ee.r,Ee.g,Ee.b,Je),C.copy(Ee),L=Je),d=F,w=!1}function ne(F,wt){F.side===li?gt(i.CULL_FACE):rt(i.CULL_FACE);let X=F.side===un;wt&&(X=!X),Bt(X),F.blending===_r&&F.transparent===!1?P(Bi):P(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);let ut=F.stencilWrite;o.setTest(ut),ut&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Yt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(F){x!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),x=F)}function kt(F){F!==uu?(rt(i.CULL_FACE),F!==I&&(F===Mc?i.cullFace(i.BACK):F===du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),I=F}function Ct(F){F!==B&&(U&&i.lineWidth(F),B=F)}function Yt(F,wt,X){F?(rt(i.POLYGON_OFFSET_FILL),(D!==wt||N!==X)&&(i.polygonOffset(wt,X),D=wt,N=X)):gt(i.POLYGON_OFFSET_FILL)}function Et(F){F?rt(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function A(F){F===void 0&&(F=i.TEXTURE0+Z-1),at!==F&&(i.activeTexture(F),at=F)}function y(F,wt,X){X===void 0&&(at===null?X=i.TEXTURE0+Z-1:X=at);let ut=dt[X];ut===void 0&&(ut={type:void 0,texture:void 0},dt[X]=ut),(ut.type!==F||ut.texture!==wt)&&(at!==X&&(i.activeTexture(X),at=X),i.bindTexture(F,wt||Q[F]),ut.type=F,ut.texture=wt)}function W(){let F=dt[at];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function K(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xt(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Wt(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Zt(F){ht.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ht.copy(F))}function Ut(F){V.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),V.copy(F))}function ae(F,wt){let X=c.get(wt);X===void 0&&(X=new WeakMap,c.set(wt,X));let ut=X.get(F);ut===void 0&&(ut=i.getUniformBlockIndex(wt,F.name),X.set(F,ut))}function Ft(F,wt){let ut=c.get(wt).get(F);l.get(wt)!==ut&&(i.uniformBlockBinding(wt,ut,F.__bindingPointIndex),l.set(wt,ut))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},at=null,dt={},m={},p=new WeakMap,f=[],g=null,_=!1,d=null,u=null,b=null,M=null,v=null,T=null,E=null,C=new ce(0,0,0),L=0,w=!1,x=null,I=null,B=null,D=null,N=null,ht.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:rt,disable:gt,bindFramebuffer:yt,drawBuffers:mt,useProgram:Ht,setBlending:P,setMaterial:ne,setFlipSided:Bt,setCullFace:kt,setLineWidth:Ct,setPolygonOffset:Yt,setScissorTest:Et,activeTexture:A,bindTexture:y,unbindTexture:W,compressedTexImage2D:K,compressedTexImage3D:Y,texImage2D:Lt,texImage3D:Wt,updateUBOMapping:ae,uniformBlockBinding:Ft,texStorage2D:oe,texStorage3D:xt,texSubImage2D:nt,texSubImage3D:lt,compressedTexSubImage2D:vt,compressedTexSubImage3D:Mt,scissor:Zt,viewport:Ut,reset:ue}}function T1(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,h=new WeakMap,m,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return f?new OffscreenCanvas(A,y):$s("canvas")}function _(A,y,W){let K=1,Y=Et(A);if((Y.width>W||Y.height>W)&&(K=W/Math.max(Y.width,Y.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let nt=Math.floor(K*Y.width),lt=Math.floor(K*Y.height);m===void 0&&(m=g(nt,lt));let vt=y?g(nt,lt):m;return vt.width=nt,vt.height=lt,vt.getContext("2d").drawImage(A,0,0,nt,lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+nt+"x"+lt+")."),vt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),A;return A}function d(A){return A.generateMipmaps}function u(A){i.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,y,W,K,Y=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let nt=y;if(y===i.RED&&(W===i.FLOAT&&(nt=i.R32F),W===i.HALF_FLOAT&&(nt=i.R16F),W===i.UNSIGNED_BYTE&&(nt=i.R8)),y===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.R8UI),W===i.UNSIGNED_SHORT&&(nt=i.R16UI),W===i.UNSIGNED_INT&&(nt=i.R32UI),W===i.BYTE&&(nt=i.R8I),W===i.SHORT&&(nt=i.R16I),W===i.INT&&(nt=i.R32I)),y===i.RG&&(W===i.FLOAT&&(nt=i.RG32F),W===i.HALF_FLOAT&&(nt=i.RG16F),W===i.UNSIGNED_BYTE&&(nt=i.RG8)),y===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RG8UI),W===i.UNSIGNED_SHORT&&(nt=i.RG16UI),W===i.UNSIGNED_INT&&(nt=i.RG32UI),W===i.BYTE&&(nt=i.RG8I),W===i.SHORT&&(nt=i.RG16I),W===i.INT&&(nt=i.RG32I)),y===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),W===i.UNSIGNED_INT&&(nt=i.RGB32UI),W===i.BYTE&&(nt=i.RGB8I),W===i.SHORT&&(nt=i.RGB16I),W===i.INT&&(nt=i.RGB32I)),y===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),W===i.UNSIGNED_INT&&(nt=i.RGBA32UI),W===i.BYTE&&(nt=i.RGBA8I),W===i.SHORT&&(nt=i.RGBA16I),W===i.INT&&(nt=i.RGBA32I)),y===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),y===i.RGBA){let lt=Y?Zs:Se.getTransfer(K);W===i.FLOAT&&(nt=i.RGBA32F),W===i.HALF_FLOAT&&(nt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(nt=lt===Ie?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function v(A,y){let W;return A?y===null||y===lr||y===gs?W=i.DEPTH24_STENCIL8:y===qn?W=i.DEPTH32F_STENCIL8:y===ps&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===lr||y===gs?W=i.DEPTH_COMPONENT24:y===qn?W=i.DEPTH_COMPONENT32F:y===ps&&(W=i.DEPTH_COMPONENT16),W}function T(A,y){return d(A)===!0||A.isFramebufferTexture&&A.minFilter!==wn&&A.minFilter!==Xn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function E(A){let y=A.target;y.removeEventListener("dispose",E),L(y),y.isVideoTexture&&h.delete(y)}function C(A){let y=A.target;y.removeEventListener("dispose",C),x(y)}function L(A){let y=n.get(A);if(y.__webglInit===void 0)return;let W=A.source,K=p.get(W);if(K){let Y=K[y.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&w(A),Object.keys(K).length===0&&p.delete(W)}n.remove(A)}function w(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let W=A.source,K=p.get(W);delete K[y.__cacheKey],a.memory.textures--}function x(A){let y=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let Y=0;Y<y.__webglFramebuffer[K].length;Y++)i.deleteFramebuffer(y.__webglFramebuffer[K][Y]);else i.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)i.deleteFramebuffer(y.__webglFramebuffer[K]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let W=A.textures;for(let K=0,Y=W.length;K<Y;K++){let nt=n.get(W[K]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),a.memory.textures--),n.remove(W[K])}n.remove(A)}let I=0;function B(){I=0}function D(){let A=I;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),I+=1,A}function N(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function Z(A,y){let W=n.get(A);if(A.isVideoTexture&&Ct(A),A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){let K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(W,A,y);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+y)}function U(A,y){let W=n.get(A);if(A.version>0&&W.__version!==A.version){V(W,A,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+y)}function z(A,y){let W=n.get(A);if(A.version>0&&W.__version!==A.version){V(W,A,y);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+y)}function O(A,y){let W=n.get(A);if(A.version>0&&W.__version!==A.version){q(W,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+y)}let at={[la]:i.REPEAT,[ir]:i.CLAMP_TO_EDGE,[ca]:i.MIRRORED_REPEAT},dt={[wn]:i.NEAREST,[Vu]:i.NEAREST_MIPMAP_NEAREST,[xo]:i.NEAREST_MIPMAP_LINEAR,[Xn]:i.LINEAR,[za]:i.LINEAR_MIPMAP_NEAREST,[ar]:i.LINEAR_MIPMAP_LINEAR},J={[Xu]:i.NEVER,[Ku]:i.ALWAYS,[qu]:i.LESS,[Bc]:i.LEQUAL,[Yu]:i.EQUAL,[$u]:i.GEQUAL,[Zu]:i.GREATER,[Ju]:i.NOTEQUAL};function st(A,y){if(y.type===qn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Xn||y.magFilter===za||y.magFilter===xo||y.magFilter===ar||y.minFilter===Xn||y.minFilter===za||y.minFilter===xo||y.minFilter===ar)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,at[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,at[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,at[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,dt[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,dt[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,J[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===wn||y.minFilter!==xo&&y.minFilter!==ar||y.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ht(A,y){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",E));let K=y.source,Y=p.get(K);Y===void 0&&(Y={},p.set(K,Y));let nt=N(y);if(nt!==A.__cacheKey){Y[nt]===void 0&&(Y[nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),Y[nt].usedTimes++;let lt=Y[A.__cacheKey];lt!==void 0&&(Y[A.__cacheKey].usedTimes--,lt.usedTimes===0&&w(y)),A.__cacheKey=nt,A.__webglTexture=Y[nt].texture}return W}function V(A,y,W){let K=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=i.TEXTURE_3D);let Y=ht(A,y),nt=y.source;e.bindTexture(K,A.__webglTexture,i.TEXTURE0+W);let lt=n.get(nt);if(nt.version!==lt.__version||Y===!0){e.activeTexture(i.TEXTURE0+W);let vt=Se.getPrimaries(Se.workingColorSpace),Mt=y.colorSpace===zi?null:Se.getPrimaries(y.colorSpace),oe=y.colorSpace===zi||vt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let xt=_(y.image,!1,r.maxTextureSize);xt=Yt(y,xt);let Lt=s.convert(y.format,y.colorSpace),Wt=s.convert(y.type),Zt=M(y.internalFormat,Lt,Wt,y.colorSpace,y.isVideoTexture);st(K,y);let Ut,ae=y.mipmaps,Ft=y.isVideoTexture!==!0,ue=lt.__version===void 0||Y===!0,F=nt.dataReady,wt=T(y,xt);if(y.isDepthTexture)Zt=v(y.format===xs,y.type),ue&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,Zt,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,Zt,xt.width,xt.height,0,Lt,Wt,null));else if(y.isDataTexture)if(ae.length>0){Ft&&ue&&e.texStorage2D(i.TEXTURE_2D,wt,Zt,ae[0].width,ae[0].height);for(let X=0,ut=ae.length;X<ut;X++)Ut=ae[X],Ft?F&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Ut.width,Ut.height,Lt,Wt,Ut.data):e.texImage2D(i.TEXTURE_2D,X,Zt,Ut.width,Ut.height,0,Lt,Wt,Ut.data);y.generateMipmaps=!1}else Ft?(ue&&e.texStorage2D(i.TEXTURE_2D,wt,Zt,xt.width,xt.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt.width,xt.height,Lt,Wt,xt.data)):e.texImage2D(i.TEXTURE_2D,0,Zt,xt.width,xt.height,0,Lt,Wt,xt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ft&&ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Zt,ae[0].width,ae[0].height,xt.depth);for(let X=0,ut=ae.length;X<ut;X++)if(Ut=ae[X],y.format!==On)if(Lt!==null)if(Ft){if(F)if(y.layerUpdates.size>0){let Dt=Xc(Ut.width,Ut.height,y.format,y.type);for(let Rt of y.layerUpdates){let Kt=Ut.data.subarray(Rt*Dt/Ut.data.BYTES_PER_ELEMENT,(Rt+1)*Dt/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,Rt,Ut.width,Ut.height,1,Lt,Kt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Ut.width,Ut.height,xt.depth,Lt,Ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Zt,Ut.width,Ut.height,xt.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Ut.width,Ut.height,xt.depth,Lt,Wt,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,Zt,Ut.width,Ut.height,xt.depth,0,Lt,Wt,Ut.data)}else{Ft&&ue&&e.texStorage2D(i.TEXTURE_2D,wt,Zt,ae[0].width,ae[0].height);for(let X=0,ut=ae.length;X<ut;X++)Ut=ae[X],y.format!==On?Lt!==null?Ft?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,Ut.width,Ut.height,Lt,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,X,Zt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?F&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Ut.width,Ut.height,Lt,Wt,Ut.data):e.texImage2D(i.TEXTURE_2D,X,Zt,Ut.width,Ut.height,0,Lt,Wt,Ut.data)}else if(y.isDataArrayTexture)if(Ft){if(ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Zt,xt.width,xt.height,xt.depth),F)if(y.layerUpdates.size>0){let X=Xc(xt.width,xt.height,y.format,y.type);for(let ut of y.layerUpdates){let Dt=xt.data.subarray(ut*X/xt.data.BYTES_PER_ELEMENT,(ut+1)*X/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,xt.width,xt.height,1,Lt,Wt,Dt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Lt,Wt,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Zt,xt.width,xt.height,xt.depth,0,Lt,Wt,xt.data);else if(y.isData3DTexture)Ft?(ue&&e.texStorage3D(i.TEXTURE_3D,wt,Zt,xt.width,xt.height,xt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Lt,Wt,xt.data)):e.texImage3D(i.TEXTURE_3D,0,Zt,xt.width,xt.height,xt.depth,0,Lt,Wt,xt.data);else if(y.isFramebufferTexture){if(ue)if(Ft)e.texStorage2D(i.TEXTURE_2D,wt,Zt,xt.width,xt.height);else{let X=xt.width,ut=xt.height;for(let Dt=0;Dt<wt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,Zt,X,ut,0,Lt,Wt,null),X>>=1,ut>>=1}}else if(ae.length>0){if(Ft&&ue){let X=Et(ae[0]);e.texStorage2D(i.TEXTURE_2D,wt,Zt,X.width,X.height)}for(let X=0,ut=ae.length;X<ut;X++)Ut=ae[X],Ft?F&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Lt,Wt,Ut):e.texImage2D(i.TEXTURE_2D,X,Zt,Lt,Wt,Ut);y.generateMipmaps=!1}else if(Ft){if(ue){let X=Et(xt);e.texStorage2D(i.TEXTURE_2D,wt,Zt,X.width,X.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,Wt,xt)}else e.texImage2D(i.TEXTURE_2D,0,Zt,Lt,Wt,xt);d(y)&&u(K),lt.__version=nt.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function q(A,y,W){if(y.image.length!==6)return;let K=ht(A,y),Y=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+W);let nt=n.get(Y);if(Y.version!==nt.__version||K===!0){e.activeTexture(i.TEXTURE0+W);let lt=Se.getPrimaries(Se.workingColorSpace),vt=y.colorSpace===zi?null:Se.getPrimaries(y.colorSpace),Mt=y.colorSpace===zi||lt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let oe=y.isCompressedTexture||y.image[0].isCompressedTexture,xt=y.image[0]&&y.image[0].isDataTexture,Lt=[];for(let ut=0;ut<6;ut++)!oe&&!xt?Lt[ut]=_(y.image[ut],!0,r.maxCubemapSize):Lt[ut]=xt?y.image[ut].image:y.image[ut],Lt[ut]=Yt(y,Lt[ut]);let Wt=Lt[0],Zt=s.convert(y.format,y.colorSpace),Ut=s.convert(y.type),ae=M(y.internalFormat,Zt,Ut,y.colorSpace),Ft=y.isVideoTexture!==!0,ue=nt.__version===void 0||K===!0,F=Y.dataReady,wt=T(y,Wt);st(i.TEXTURE_CUBE_MAP,y);let X;if(oe){Ft&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,ae,Wt.width,Wt.height);for(let ut=0;ut<6;ut++){X=Lt[ut].mipmaps;for(let Dt=0;Dt<X.length;Dt++){let Rt=X[Dt];y.format!==On?Zt!==null?Ft?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt,0,0,Rt.width,Rt.height,Zt,Rt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt,ae,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt,0,0,Rt.width,Rt.height,Zt,Ut,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt,ae,Rt.width,Rt.height,0,Zt,Ut,Rt.data)}}}else{if(X=y.mipmaps,Ft&&ue){X.length>0&&wt++;let ut=Et(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,ae,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(xt){Ft?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Lt[ut].width,Lt[ut].height,Zt,Ut,Lt[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ae,Lt[ut].width,Lt[ut].height,0,Zt,Ut,Lt[ut].data);for(let Dt=0;Dt<X.length;Dt++){let Kt=X[Dt].image[ut].image;Ft?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt+1,0,0,Kt.width,Kt.height,Zt,Ut,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt+1,ae,Kt.width,Kt.height,0,Zt,Ut,Kt.data)}}else{Ft?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Zt,Ut,Lt[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ae,Zt,Ut,Lt[ut]);for(let Dt=0;Dt<X.length;Dt++){let Rt=X[Dt];Ft?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt+1,0,0,Zt,Ut,Rt.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt+1,ae,Zt,Ut,Rt.image[ut])}}}d(y)&&u(i.TEXTURE_CUBE_MAP),nt.__version=Y.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Q(A,y,W,K,Y,nt){let lt=s.convert(W.format,W.colorSpace),vt=s.convert(W.type),Mt=M(W.internalFormat,lt,vt,W.colorSpace),oe=n.get(y),xt=n.get(W);if(xt.__renderTarget=y,!oe.__hasExternalTextures){let Lt=Math.max(1,y.width>>nt),Wt=Math.max(1,y.height>>nt);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?e.texImage3D(Y,nt,Mt,Lt,Wt,y.depth,0,lt,vt,null):e.texImage2D(Y,nt,Mt,Lt,Wt,0,lt,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),kt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Y,xt.__webglTexture,0,Bt(y)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,Y,xt.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(A,y,W){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let K=y.depthTexture,Y=K&&K.isDepthTexture?K.type:null,nt=v(y.stencilBuffer,Y),lt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=Bt(y);kt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,nt,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,nt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,nt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,A)}else{let K=y.textures;for(let Y=0;Y<K.length;Y++){let nt=K[Y],lt=s.convert(nt.format,nt.colorSpace),vt=s.convert(nt.type),Mt=M(nt.internalFormat,lt,vt,nt.colorSpace),oe=Bt(y);W&&kt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Mt,y.width,y.height):kt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Mt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(y.depthTexture);K.__renderTarget=y,(!K.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Z(y.depthTexture,0);let Y=K.__webglTexture,nt=Bt(y);if(y.depthTexture.format===ns)kt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0);else if(y.depthTexture.format===xs)kt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function yt(A){let y=n.get(A),W=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let K=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){let Y=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",Y)};K.addEventListener("dispose",Y),y.__depthDisposeCallback=Y}y.__boundDepthTexture=K}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");gt(y.__webglFramebuffer,A)}else if(W){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=i.createRenderbuffer(),rt(y.__webglDepthbuffer[K],A,!1);else{let Y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=y.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),rt(y.__webglDepthbuffer,A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Y)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(A,y,W){let K=n.get(A);y!==void 0&&Q(K.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&yt(A)}function Ht(A){let y=A.texture,W=n.get(A),K=n.get(y);A.addEventListener("dispose",C);let Y=A.textures,nt=A.isWebGLCubeRenderTarget===!0,lt=Y.length>1;if(lt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=y.version,a.memory.textures++),nt){W.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer[vt]=[];for(let Mt=0;Mt<y.mipmaps.length;Mt++)W.__webglFramebuffer[vt][Mt]=i.createFramebuffer()}else W.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer=[];for(let vt=0;vt<y.mipmaps.length;vt++)W.__webglFramebuffer[vt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(lt)for(let vt=0,Mt=Y.length;vt<Mt;vt++){let oe=n.get(Y[vt]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&kt(A)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let vt=0;vt<Y.length;vt++){let Mt=Y[vt];W.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[vt]);let oe=s.convert(Mt.format,Mt.colorSpace),xt=s.convert(Mt.type),Lt=M(Mt.internalFormat,oe,xt,Mt.colorSpace,A.isXRRenderTarget===!0),Wt=Bt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,Lt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,W.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(W.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),st(i.TEXTURE_CUBE_MAP,y);for(let vt=0;vt<6;vt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Mt=0;Mt<y.mipmaps.length;Mt++)Q(W.__webglFramebuffer[vt][Mt],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Mt);else Q(W.__webglFramebuffer[vt],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);d(y)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){for(let vt=0,Mt=Y.length;vt<Mt;vt++){let oe=Y[vt],xt=n.get(oe);e.bindTexture(i.TEXTURE_2D,xt.__webglTexture),st(i.TEXTURE_2D,oe),Q(W.__webglFramebuffer,A,oe,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,0),d(oe)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(vt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,K.__webglTexture),st(vt,y),y.mipmaps&&y.mipmaps.length>0)for(let Mt=0;Mt<y.mipmaps.length;Mt++)Q(W.__webglFramebuffer[Mt],A,y,i.COLOR_ATTACHMENT0,vt,Mt);else Q(W.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,vt,0);d(y)&&u(vt),e.unbindTexture()}A.depthBuffer&&yt(A)}function _t(A){let y=A.textures;for(let W=0,K=y.length;W<K;W++){let Y=y[W];if(d(Y)){let nt=b(A),lt=n.get(Y).__webglTexture;e.bindTexture(nt,lt),u(nt),e.unbindTexture()}}}let ot=[],P=[];function ne(A){if(A.samples>0){if(kt(A)===!1){let y=A.textures,W=A.width,K=A.height,Y=i.COLOR_BUFFER_BIT,nt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(A),vt=y.length>1;if(vt)for(let Mt=0;Mt<y.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let Mt=0;Mt<y.length;Mt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[Mt]);let oe=n.get(y[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,W,K,0,0,W,K,Y,i.NEAREST),l===!0&&(ot.length=0,P.length=0,ot.push(i.COLOR_ATTACHMENT0+Mt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ot.push(nt),P.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let Mt=0;Mt<y.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,lt.__webglColorRenderbuffer[Mt]);let oe=n.get(y[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,oe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Bt(A){return Math.min(r.maxSamples,A.samples)}function kt(A){let y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ct(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Yt(A,y){let W=A.colorSpace,K=A.format,Y=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||W!==yr&&W!==zi&&(Se.getTransfer(W)===Ie?(K!==On||Y!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),y}function Et(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=B,this.setTexture2D=Z,this.setTexture2DArray=U,this.setTexture3D=z,this.setTextureCube=O,this.rebindTextures=mt,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=kt}function E1(i,t){function e(n,r=zi){let s,a=Se.getTransfer(r);if(n===ci)return i.UNSIGNED_BYTE;if(n===Ha)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cc)return i.BYTE;if(n===Rc)return i.SHORT;if(n===ps)return i.UNSIGNED_SHORT;if(n===Va)return i.INT;if(n===lr)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===ms)return i.HALF_FLOAT;if(n===Ic)return i.ALPHA;if(n===Lc)return i.RGB;if(n===On)return i.RGBA;if(n===Dc)return i.LUMINANCE;if(n===Uc)return i.LUMINANCE_ALPHA;if(n===ns)return i.DEPTH_COMPONENT;if(n===xs)return i.DEPTH_STENCIL;if(n===Wa)return i.RED;if(n===Xa)return i.RED_INTEGER;if(n===Nc)return i.RG;if(n===qa)return i.RG_INTEGER;if(n===Ya)return i.RGBA_INTEGER;if(n===_o||n===vo||n===yo||n===Mo)if(a===Ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===_o)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===_o)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Za||n===Ja||n===$a||n===Ka)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Za)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ka)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qa||n===ja||n===tl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Qa||n===ja)return a===Ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===tl)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===el||n===nl||n===il||n===rl||n===sl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===el)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rl)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ol)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===al)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hl)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bo||n===ml||n===gl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===bo)return a===Ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fc||n===xl||n===_l||n===vl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===bo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_l)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var A1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let r=new vn,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new An({vertexShader:A1,fragmentShader:C1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ke(new Oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sh=class extends Ui{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,p=null,f=null,g=null,_=new rh,d=e.getContextAttributes(),u=null,b=null,M=[],v=[],T=new _e,E=null,C=new cn;C.viewport=new Pe;let L=new cn;L.viewport=new Pe;let w=[C,L],x=new Ra,I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let q=M[V];return q===void 0&&(q=new as,M[V]=q),q.getTargetRaySpace()},this.getControllerGrip=function(V){let q=M[V];return q===void 0&&(q=new as,M[V]=q),q.getGripSpace()},this.getHand=function(V){let q=M[V];return q===void 0&&(q=new as,M[V]=q),q.getHandSpace()};function D(V){let q=v.indexOf(V.inputSource);if(q===-1)return;let Q=M[q];Q!==void 0&&(Q.update(V.inputSource,V.frame,c||a),Q.dispatchEvent({type:V.type,data:V.inputSource}))}function N(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",Z);for(let V=0;V<M.length;V++){let q=v[V];q!==null&&(v[V]=null,M[V].disconnect(q))}I=null,B=null,_.reset(),t.setRenderTarget(u),f=null,p=null,m=null,r=null,b=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return m},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(u=t.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",N),r.addEventListener("inputsourceschange",Z),d.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,rt=null,gt=null;d.depth&&(gt=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=d.stencil?xs:ns,rt=d.stencil?gs:lr);let yt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:s};m=new XRWebGLBinding(r,e),p=m.createProjectionLayer(yt),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new ri(p.textureWidth,p.textureHeight,{format:On,type:ci,depthTexture:new ao(p.textureWidth,p.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let Q={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,Q),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ri(f.framebufferWidth,f.framebufferHeight,{format:On,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ht.setContext(r),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(V){for(let q=0;q<V.removed.length;q++){let Q=V.removed[q],rt=v.indexOf(Q);rt>=0&&(v[rt]=null,M[rt].disconnect(Q))}for(let q=0;q<V.added.length;q++){let Q=V.added[q],rt=v.indexOf(Q);if(rt===-1){for(let yt=0;yt<M.length;yt++)if(yt>=v.length){v.push(Q),rt=yt;break}else if(v[yt]===null){v[yt]=Q,rt=yt;break}if(rt===-1)break}let gt=M[rt];gt&&gt.connect(Q)}}let U=new G,z=new G;function O(V,q,Q){U.setFromMatrixPosition(q.matrixWorld),z.setFromMatrixPosition(Q.matrixWorld);let rt=U.distanceTo(z),gt=q.projectionMatrix.elements,yt=Q.projectionMatrix.elements,mt=gt[14]/(gt[10]-1),Ht=gt[14]/(gt[10]+1),_t=(gt[9]+1)/gt[5],ot=(gt[9]-1)/gt[5],P=(gt[8]-1)/gt[0],ne=(yt[8]+1)/yt[0],Bt=mt*P,kt=mt*ne,Ct=rt/(-P+ne),Yt=Ct*-P;if(q.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Yt),V.translateZ(Ct),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),gt[10]===-1)V.projectionMatrix.copy(q.projectionMatrix),V.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Et=mt+Ct,A=Ht+Ct,y=Bt-Yt,W=kt+(rt-Yt),K=_t*Ht/A*Et,Y=ot*Ht/A*Et;V.projectionMatrix.makePerspective(y,W,K,Y,Et,A),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function at(V,q){q===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(q.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let q=V.near,Q=V.far;_.texture!==null&&(_.depthNear>0&&(q=_.depthNear),_.depthFar>0&&(Q=_.depthFar)),x.near=L.near=C.near=q,x.far=L.far=C.far=Q,(I!==x.near||B!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),I=x.near,B=x.far),C.layers.mask=V.layers.mask|2,L.layers.mask=V.layers.mask|4,x.layers.mask=C.layers.mask|L.layers.mask;let rt=V.parent,gt=x.cameras;at(x,rt);for(let yt=0;yt<gt.length;yt++)at(gt[yt],rt);gt.length===2?O(x,C,L):x.projectionMatrix.copy(C.projectionMatrix),dt(V,x,rt)};function dt(V,q,Q){Q===null?V.matrix.copy(q.matrixWorld):(V.matrix.copy(Q.matrixWorld),V.matrix.invert(),V.matrix.multiply(q.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(q.projectionMatrix),V.projectionMatrixInverse.copy(q.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=is*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(V){l=V,p!==null&&(p.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let J=null;function st(V,q){if(h=q.getViewerPose(c||a),g=q,h!==null){let Q=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let rt=!1;Q.length!==x.cameras.length&&(x.cameras.length=0,rt=!0);for(let mt=0;mt<Q.length;mt++){let Ht=Q[mt],_t=null;if(f!==null)_t=f.getViewport(Ht);else{let P=m.getViewSubImage(p,Ht);_t=P.viewport,mt===0&&(t.setRenderTargetTextures(b,P.colorTexture,P.depthStencilTexture),t.setRenderTarget(b))}let ot=w[mt];ot===void 0&&(ot=new cn,ot.layers.enable(mt),ot.viewport=new Pe,w[mt]=ot),ot.matrix.fromArray(Ht.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Ht.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(_t.x,_t.y,_t.width,_t.height),mt===0&&(x.matrix.copy(ot.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),rt===!0&&x.cameras.push(ot)}let gt=r.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){let mt=m.getDepthInformation(Q[0]);mt&&mt.isValid&&mt.texture&&_.init(t,mt,r.renderState)}}for(let Q=0;Q<M.length;Q++){let rt=v[Q],gt=M[Q];rt!==null&&gt!==void 0&&gt.update(rt,q,c||a)}J&&J(V,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let ht=new Cd;ht.setAnimationLoop(st),this.setAnimationLoop=function(V){J=V},this.dispose=function(){}}},Ar=new Tn,R1=new pe;function P1(i,t){function e(d,u){d.matrixAutoUpdate===!0&&d.updateMatrix(),u.value.copy(d.matrix)}function n(d,u){u.color.getRGB(d.fogColor.value,Hc(i)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function r(d,u,b,M,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(d,u):u.isMeshToonMaterial?(s(d,u),m(d,u)):u.isMeshPhongMaterial?(s(d,u),h(d,u)):u.isMeshStandardMaterial?(s(d,u),p(d,u),u.isMeshPhysicalMaterial&&f(d,u,v)):u.isMeshMatcapMaterial?(s(d,u),g(d,u)):u.isMeshDepthMaterial?s(d,u):u.isMeshDistanceMaterial?(s(d,u),_(d,u)):u.isMeshNormalMaterial?s(d,u):u.isLineBasicMaterial?(a(d,u),u.isLineDashedMaterial&&o(d,u)):u.isPointsMaterial?l(d,u,b,M):u.isSpriteMaterial?c(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.bumpMap&&(d.bumpMap.value=u.bumpMap,e(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===un&&(d.bumpScale.value*=-1)),u.normalMap&&(d.normalMap.value=u.normalMap,e(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===un&&d.normalScale.value.negate()),u.displacementMap&&(d.displacementMap.value=u.displacementMap,e(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,d.emissiveMapTransform)),u.specularMap&&(d.specularMap.value=u.specularMap,e(u.specularMap,d.specularMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);let b=t.get(u),M=b.envMap,v=b.envMapRotation;M&&(d.envMap.value=M,Ar.copy(v),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),d.envMapRotation.value.setFromMatrix4(R1.makeRotationFromEuler(Ar)),d.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap&&(d.lightMap.value=u.lightMap,d.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,d.lightMapTransform)),u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,d.aoMapTransform))}function a(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform))}function o(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function l(d,u,b,M){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*b,d.scale.value=M*.5,u.map&&(d.map.value=u.map,e(u.map,d.uvTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function c(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function h(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function m(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function p(d,u){d.metalness.value=u.metalness,u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,d.metalnessMapTransform)),d.roughness.value=u.roughness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,d.roughnessMapTransform)),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function f(d,u,b){d.ior.value=u.ior,u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,d.sheenColorMapTransform)),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,d.sheenRoughnessMapTransform))),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,d.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(d.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===un&&d.clearcoatNormalScale.value.negate())),u.dispersion>0&&(d.dispersion.value=u.dispersion),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,d.iridescenceMapTransform)),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=b.texture,d.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,d.transmissionMapTransform)),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(d.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,d.specularColorMapTransform)),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,u){u.matcap&&(d.matcap.value=u.matcap)}function _(d,u){let b=t.get(u).light;d.referencePosition.value.setFromMatrixPosition(b.matrixWorld),d.nearDistance.value=b.shadow.camera.near,d.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function I1(i,t,e,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let v=M.program;n.uniformBlockBinding(b,v)}function c(b,M){let v=r[b.id];v===void 0&&(g(b),v=h(b),r[b.id]=v,b.addEventListener("dispose",d));let T=M.program;n.updateUBOMapping(b,T);let E=t.render.frame;s[b.id]!==E&&(p(b),s[b.id]=E)}function h(b){let M=m();b.__bindingPointIndex=M;let v=i.createBuffer(),T=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function m(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let M=r[b.id],v=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,C=v.length;E<C;E++){let L=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,x=L.length;w<x;w++){let I=L[w];if(f(I,E,w,T)===!0){let B=I.__offset,D=Array.isArray(I.value)?I.value:[I.value],N=0;for(let Z=0;Z<D.length;Z++){let U=D[Z],z=_(U);typeof U=="number"||typeof U=="boolean"?(I.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,B+N,I.__data)):U.isMatrix3?(I.__data[0]=U.elements[0],I.__data[1]=U.elements[1],I.__data[2]=U.elements[2],I.__data[3]=0,I.__data[4]=U.elements[3],I.__data[5]=U.elements[4],I.__data[6]=U.elements[5],I.__data[7]=0,I.__data[8]=U.elements[6],I.__data[9]=U.elements[7],I.__data[10]=U.elements[8],I.__data[11]=0):(U.toArray(I.__data,N),N+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,M,v,T){let E=b.value,C=M+"_"+v;if(T[C]===void 0)return typeof E=="number"||typeof E=="boolean"?T[C]=E:T[C]=E.clone(),!0;{let L=T[C];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return T[C]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(b){let M=b.uniforms,v=0,T=16;for(let C=0,L=M.length;C<L;C++){let w=Array.isArray(M[C])?M[C]:[M[C]];for(let x=0,I=w.length;x<I;x++){let B=w[x],D=Array.isArray(B.value)?B.value:[B.value];for(let N=0,Z=D.length;N<Z;N++){let U=D[N],z=_(U),O=v%T,at=O%z.boundary,dt=O+at;v+=at,dt!==0&&T-dt<z.storage&&(v+=T-dt),B.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=z.storage}}}let E=v%T;return E>0&&(v+=T-E),b.__size=v,b.__cache={},this}function _(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function d(b){let M=b.target;M.removeEventListener("dispose",d);let v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function u(){for(let b in r)i.deleteBuffer(r[b]);a=[],r={},s={}}return{bind:l,update:c,dispose:u}}var wl=class{constructor(t={}){let{canvas:e=Qu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),_=new Int32Array(4),d=null,u=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=_n;let E=0,C=0,L=null,w=-1,x=null,I=new Pe,B=new Pe,D=null,N=new ce(0),Z=0,U=e.width,z=e.height,O=1,at=null,dt=null,J=new Pe(0,0,U,z),st=new Pe(0,0,U,z),ht=!1,V=new ls,q=!1,Q=!1,rt=new pe,gt=new pe,yt=new G,mt=new Pe,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function ot(){return L===null?O:1}let P=n;function ne(S,k){return e.getContext(S,k)}try{let S={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Pa}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),P===null){let k="webgl2";if(P=ne(k,S),P===null)throw ne(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Bt,kt,Ct,Yt,Et,A,y,W,K,Y,nt,lt,vt,Mt,oe,xt,Lt,Wt,Zt,Ut,ae,Ft,ue,F;function wt(){Bt=new J0(P),Bt.init(),Ft=new E1(P,Bt),kt=new H0(P,Bt,t,Ft),Ct=new w1(P,Bt),kt.reverseDepthBuffer&&p&&Ct.buffers.depth.setReversed(!0),Yt=new Q0(P),Et=new u1,A=new T1(P,Bt,Ct,Et,kt,Ft,Yt),y=new W0(v),W=new Z0(v),K=new rp(P),ue=new z0(P,K),Y=new $0(P,K,Yt,ue),nt=new tg(P,Y,K,Yt),Zt=new j0(P,kt,A),xt=new G0(Et),lt=new h1(v,y,W,Bt,kt,ue,xt),vt=new P1(v,Et),Mt=new f1,oe=new v1(Bt),Wt=new k0(v,y,W,Ct,nt,f,l),Lt=new b1(v,nt,kt),F=new I1(P,Yt,kt,Ct),Ut=new V0(P,Bt,Yt),ae=new K0(P,Bt,Yt),Yt.programs=lt.programs,v.capabilities=kt,v.extensions=Bt,v.properties=Et,v.renderLists=Mt,v.shadowMap=Lt,v.state=Ct,v.info=Yt}wt();let X=new sh(v,P);this.xr=X,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let S=Bt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Bt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(S){S!==void 0&&(O=S,this.setSize(U,z,!1))},this.getSize=function(S){return S.set(U,z)},this.setSize=function(S,k,j=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=S,z=k,e.width=Math.floor(S*O),e.height=Math.floor(k*O),j===!0&&(e.style.width=S+"px",e.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(U*O,z*O).floor()},this.setDrawingBufferSize=function(S,k,j){U=S,z=k,O=j,e.width=Math.floor(S*j),e.height=Math.floor(k*j),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(J)},this.setViewport=function(S,k,j,et){S.isVector4?J.set(S.x,S.y,S.z,S.w):J.set(S,k,j,et),Ct.viewport(I.copy(J).multiplyScalar(O).round())},this.getScissor=function(S){return S.copy(st)},this.setScissor=function(S,k,j,et){S.isVector4?st.set(S.x,S.y,S.z,S.w):st.set(S,k,j,et),Ct.scissor(B.copy(st).multiplyScalar(O).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(S){Ct.setScissorTest(ht=S)},this.setOpaqueSort=function(S){at=S},this.setTransparentSort=function(S){dt=S},this.getClearColor=function(S){return S.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,j=!0){let et=0;if(S){let H=!1;if(L!==null){let bt=L.texture.format;H=bt===Ya||bt===qa||bt===Xa}if(H){let bt=L.texture.type,It=bt===ci||bt===lr||bt===ps||bt===gs||bt===Ha||bt===Ga,zt=Wt.getClearColor(),Vt=Wt.getClearAlpha(),te=zt.r,Qt=zt.g,Jt=zt.b;It?(g[0]=te,g[1]=Qt,g[2]=Jt,g[3]=Vt,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=te,_[1]=Qt,_[2]=Jt,_[3]=Vt,P.clearBufferiv(P.COLOR,0,_))}else et|=P.COLOR_BUFFER_BIT}k&&(et|=P.DEPTH_BUFFER_BIT),j&&(et|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Wt.dispose(),Mt.dispose(),oe.dispose(),Et.dispose(),y.dispose(),W.dispose(),nt.dispose(),ue.dispose(),F.dispose(),lt.dispose(),X.dispose(),X.removeEventListener("sessionstart",ve),X.removeEventListener("sessionend",mn),tn.stop()};function ut(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=Yt.autoReset,k=Lt.enabled,j=Lt.autoUpdate,et=Lt.needsUpdate,H=Lt.type;wt(),Yt.autoReset=S,Lt.enabled=k,Lt.autoUpdate=j,Lt.needsUpdate=et,Lt.type=H}function Rt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Kt(S){let k=S.target;k.removeEventListener("dispose",Kt),Ee(k)}function Ee(S){Je(S),Et.remove(S)}function Je(S){let k=Et.get(S).programs;k!==void 0&&(k.forEach(function(j){lt.releaseProgram(j)}),S.isShaderMaterial&&lt.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,j,et,H,bt){k===null&&(k=Ht);let It=H.isMesh&&H.matrixWorld.determinant()<0,zt=Is(S,k,j,et,H);Ct.setMaterial(et,It);let Vt=j.index,te=1;if(et.wireframe===!0){if(Vt=Y.getWireframeAttribute(j),Vt===void 0)return;te=2}let Qt=j.drawRange,Jt=j.attributes.position,ge=Qt.start*te,we=(Qt.start+Qt.count)*te;bt!==null&&(ge=Math.max(ge,bt.start*te),we=Math.min(we,(bt.start+bt.count)*te)),Vt!==null?(ge=Math.max(ge,0),we=Math.min(we,Vt.count)):Jt!=null&&(ge=Math.max(ge,0),we=Math.min(we,Jt.count));let Xe=we-ge;if(Xe<0||Xe===1/0)return;ue.setup(H,et,zt,j,Vt);let ke,ye=Ut;if(Vt!==null&&(ke=K.get(Vt),ye=ae,ye.setIndex(ke)),H.isMesh)et.wireframe===!0?(Ct.setLineWidth(et.wireframeLinewidth*ot()),ye.setMode(P.LINES)):ye.setMode(P.TRIANGLES);else if(H.isLine){let $t=et.linewidth;$t===void 0&&($t=1),Ct.setLineWidth($t*ot()),H.isLineSegments?ye.setMode(P.LINES):H.isLineLoop?ye.setMode(P.LINE_LOOP):ye.setMode(P.LINE_STRIP)}else H.isPoints?ye.setMode(P.POINTS):H.isSprite&&ye.setMode(P.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)So("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))ye.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let $t=H._multiDrawStarts,Ve=H._multiDrawCounts,be=H._multiDrawCount,Mn=Vt?K.get(Vt).bytesPerElement:1,Zi=Et.get(et).currentProgram.getUniforms();for(let R=0;R<be;R++)Zi.setValue(P,"_gl_DrawID",R),ye.render($t[R]/Mn,Ve[R])}else if(H.isInstancedMesh)ye.renderInstances(ge,Xe,H.count);else if(j.isInstancedBufferGeometry){let $t=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ve=Math.min(j.instanceCount,$t);ye.renderInstances(ge,Xe,Ve)}else ye.render(ge,Xe)};function fe(S,k,j){S.transparent===!0&&S.side===li&&S.forceSinglePass===!1?(S.side=un,S.needsUpdate=!0,ti(S,k,j),S.side=Di,S.needsUpdate=!0,ti(S,k,j),S.side=li):ti(S,k,j)}this.compile=function(S,k,j=null){j===null&&(j=S),u=oe.get(j),u.init(k),M.push(u),j.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(u.pushLight(H),H.castShadow&&u.pushShadow(H))}),S!==j&&S.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(u.pushLight(H),H.castShadow&&u.pushShadow(H))}),u.setupLights();let et=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let bt=H.material;if(bt)if(Array.isArray(bt))for(let It=0;It<bt.length;It++){let zt=bt[It];fe(zt,j,H),et.add(zt)}else fe(bt,j,H),et.add(bt)}),u=M.pop(),et},this.compileAsync=function(S,k,j=null){let et=this.compile(S,k,j);return new Promise(H=>{function bt(){if(et.forEach(function(It){Et.get(It).currentProgram.isReady()&&et.delete(It)}),et.size===0){H(S);return}setTimeout(bt,10)}Bt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let qt=null;function We(S){qt&&qt(S)}function ve(){tn.stop()}function mn(){tn.start()}let tn=new Cd;tn.setAnimationLoop(We),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(S){qt=S,X.setAnimationLoop(S),S===null?tn.stop():tn.start()},X.addEventListener("sessionstart",ve),X.addEventListener("sessionend",mn),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(k),k=X.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,k,L),u=oe.get(S,M.length),u.init(k),M.push(u),gt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),V.setFromProjectionMatrix(gt),Q=this.localClippingEnabled,q=xt.init(this.clippingPlanes,Q),d=Mt.get(S,b.length),d.init(),b.push(d),X.enabled===!0&&X.isPresenting===!0){let bt=v.xr.getDepthSensingMesh();bt!==null&&le(bt,k,-1/0,v.sortObjects)}le(S,k,0,v.sortObjects),d.finish(),v.sortObjects===!0&&d.sort(at,dt),_t=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,_t&&Wt.addToRenderList(d,S),this.info.render.frame++,q===!0&&xt.beginShadows();let j=u.state.shadowsArray;Lt.render(j,S,k),q===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=d.opaque,H=d.transmissive;if(u.setupLights(),k.isArrayCamera){let bt=k.cameras;if(H.length>0)for(let It=0,zt=bt.length;It<zt;It++){let Vt=bt[It];gn(et,H,S,Vt)}_t&&Wt.render(S);for(let It=0,zt=bt.length;It<zt;It++){let Vt=bt[It];jt(d,S,Vt,Vt.viewport)}}else H.length>0&&gn(et,H,S,k),_t&&Wt.render(S),jt(d,S,k);L!==null&&C===0&&(A.updateMultisampleRenderTarget(L),A.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(v,S,k),ue.resetDefaultState(),w=-1,x=null,M.pop(),M.length>0?(u=M[M.length-1],q===!0&&xt.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,b.pop(),b.length>0?d=b[b.length-1]:d=null};function le(S,k,j,et){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)j=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)u.pushLight(S),S.castShadow&&u.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||V.intersectsSprite(S)){et&&mt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(gt);let It=nt.update(S),zt=S.material;zt.visible&&d.push(S,It,zt,j,mt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||V.intersectsObject(S))){let It=nt.update(S),zt=S.material;if(et&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),mt.copy(S.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),mt.copy(It.boundingSphere.center)),mt.applyMatrix4(S.matrixWorld).applyMatrix4(gt)),Array.isArray(zt)){let Vt=It.groups;for(let te=0,Qt=Vt.length;te<Qt;te++){let Jt=Vt[te],ge=zt[Jt.materialIndex];ge&&ge.visible&&d.push(S,It,ge,j,mt.z,Jt)}}else zt.visible&&d.push(S,It,zt,j,mt.z,null)}}let bt=S.children;for(let It=0,zt=bt.length;It<zt;It++)le(bt[It],k,j,et)}function jt(S,k,j,et){let H=S.opaque,bt=S.transmissive,It=S.transparent;u.setupLightsView(j),q===!0&&xt.setGlobalState(v.clippingPlanes,j),et&&Ct.viewport(I.copy(et)),H.length>0&&zn(H,k,j),bt.length>0&&zn(bt,k,j),It.length>0&&zn(It,k,j),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function gn(S,k,j,et){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[et.id]===void 0&&(u.state.transmissionRenderTarget[et.id]=new ri(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?ms:ci,minFilter:ar,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Se.workingColorSpace}));let bt=u.state.transmissionRenderTarget[et.id],It=et.viewport||I;bt.setSize(It.z*v.transmissionResolutionScale,It.w*v.transmissionResolutionScale);let zt=v.getRenderTarget();v.setRenderTarget(bt),v.getClearColor(N),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),_t&&Wt.render(j);let Vt=v.toneMapping;v.toneMapping=ki;let te=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),u.setupLightsView(et),q===!0&&xt.setGlobalState(v.clippingPlanes,et),zn(S,j,et),A.updateMultisampleRenderTarget(bt),A.updateRenderTargetMipmap(bt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Jt=0,ge=k.length;Jt<ge;Jt++){let we=k[Jt],Xe=we.object,ke=we.geometry,ye=we.material,$t=we.group;if(ye.side===li&&Xe.layers.test(et.layers)){let Ve=ye.side;ye.side=un,ye.needsUpdate=!0,bi(Xe,j,et,ke,ye,$t),ye.side=Ve,ye.needsUpdate=!0,Qt=!0}}Qt===!0&&(A.updateMultisampleRenderTarget(bt),A.updateRenderTargetMipmap(bt))}v.setRenderTarget(zt),v.setClearColor(N,Z),te!==void 0&&(et.viewport=te),v.toneMapping=Vt}function zn(S,k,j){let et=k.isScene===!0?k.overrideMaterial:null;for(let H=0,bt=S.length;H<bt;H++){let It=S[H],zt=It.object,Vt=It.geometry,te=It.group,Qt=It.material;Qt.allowOverride===!0&&et!==null&&(Qt=et),zt.layers.test(j.layers)&&bi(zt,k,j,Vt,Qt,te)}}function bi(S,k,j,et,H,bt){S.onBeforeRender(v,k,j,et,H,bt),S.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(v,k,j,et,S,bt),H.transparent===!0&&H.side===li&&H.forceSinglePass===!1?(H.side=un,H.needsUpdate=!0,v.renderBufferDirect(j,k,et,H,S,bt),H.side=Di,H.needsUpdate=!0,v.renderBufferDirect(j,k,et,H,S,bt),H.side=li):v.renderBufferDirect(j,k,et,H,S,bt),S.onAfterRender(v,k,j,et,H,bt)}function ti(S,k,j){k.isScene!==!0&&(k=Ht);let et=Et.get(S),H=u.state.lights,bt=u.state.shadowsArray,It=H.state.version,zt=lt.getParameters(S,H.state,bt,k,j),Vt=lt.getProgramCacheKey(zt),te=et.programs;et.environment=S.isMeshStandardMaterial?k.environment:null,et.fog=k.fog,et.envMap=(S.isMeshStandardMaterial?W:y).get(S.envMap||et.environment),et.envMapRotation=et.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,te===void 0&&(S.addEventListener("dispose",Kt),te=new Map,et.programs=te);let Qt=te.get(Vt);if(Qt!==void 0){if(et.currentProgram===Qt&&et.lightsStateVersion===It)return Si(S,zt),Qt}else zt.uniforms=lt.getUniforms(S),S.onBeforeCompile(zt,v),Qt=lt.acquireProgram(zt,Vt),te.set(Vt,Qt),et.uniforms=zt.uniforms;let Jt=et.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Jt.clippingPlanes=xt.uniform),Si(S,zt),et.needsLights=Do(S),et.lightsStateVersion=It,et.needsLights&&(Jt.ambientLightColor.value=H.state.ambient,Jt.lightProbe.value=H.state.probe,Jt.directionalLights.value=H.state.directional,Jt.directionalLightShadows.value=H.state.directionalShadow,Jt.spotLights.value=H.state.spot,Jt.spotLightShadows.value=H.state.spotShadow,Jt.rectAreaLights.value=H.state.rectArea,Jt.ltc_1.value=H.state.rectAreaLTC1,Jt.ltc_2.value=H.state.rectAreaLTC2,Jt.pointLights.value=H.state.point,Jt.pointLightShadows.value=H.state.pointShadow,Jt.hemisphereLights.value=H.state.hemi,Jt.directionalShadowMap.value=H.state.directionalShadowMap,Jt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Jt.spotShadowMap.value=H.state.spotShadowMap,Jt.spotLightMatrix.value=H.state.spotLightMatrix,Jt.spotLightMap.value=H.state.spotLightMap,Jt.pointShadowMap.value=H.state.pointShadowMap,Jt.pointShadowMatrix.value=H.state.pointShadowMatrix),et.currentProgram=Qt,et.uniformsList=null,Qt}function ur(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=Ms.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Si(S,k){let j=Et.get(S);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function Is(S,k,j,et,H){k.isScene!==!0&&(k=Ht),A.resetTextureUnits();let bt=k.fog,It=et.isMeshStandardMaterial?k.environment:null,zt=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:yr,Vt=(et.isMeshStandardMaterial?W:y).get(et.envMap||It),te=et.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Qt=!!j.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Jt=!!j.morphAttributes.position,ge=!!j.morphAttributes.normal,we=!!j.morphAttributes.color,Xe=ki;et.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Xe=v.toneMapping);let ke=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ye=ke!==void 0?ke.length:0,$t=Et.get(et),Ve=u.state.lights;if(q===!0&&(Q===!0||S!==x)){let it=S===x&&et.id===w;xt.setState(et,S,it)}let be=!1;et.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Ve.state.version||$t.outputColorSpace!==zt||H.isBatchedMesh&&$t.batching===!1||!H.isBatchedMesh&&$t.batching===!0||H.isBatchedMesh&&$t.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&$t.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&$t.instancing===!1||!H.isInstancedMesh&&$t.instancing===!0||H.isSkinnedMesh&&$t.skinning===!1||!H.isSkinnedMesh&&$t.skinning===!0||H.isInstancedMesh&&$t.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&$t.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&$t.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&$t.instancingMorph===!1&&H.morphTexture!==null||$t.envMap!==Vt||et.fog===!0&&$t.fog!==bt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==xt.numPlanes||$t.numIntersection!==xt.numIntersection)||$t.vertexAlphas!==te||$t.vertexTangents!==Qt||$t.morphTargets!==Jt||$t.morphNormals!==ge||$t.morphColors!==we||$t.toneMapping!==Xe||$t.morphTargetsCount!==ye)&&(be=!0):(be=!0,$t.__version=et.version);let Mn=$t.currentProgram;be===!0&&(Mn=ti(et,k,H));let Zi=!1,R=!1,tt=!1,$=Mn.getUniforms(),ct=$t.uniforms;if(Ct.useProgram(Mn.program)&&(Zi=!0,R=!0,tt=!0),et.id!==w&&(w=et.id,R=!0),Zi||x!==S){Ct.buffers.depth.getReversed()?(rt.copy(S.projectionMatrix),td(rt),ed(rt),$.setValue(P,"projectionMatrix",rt)):$.setValue(P,"projectionMatrix",S.projectionMatrix),$.setValue(P,"viewMatrix",S.matrixWorldInverse);let pt=$.map.cameraPosition;pt!==void 0&&pt.setValue(P,yt.setFromMatrixPosition(S.matrixWorld)),kt.logarithmicDepthBuffer&&$.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&$.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),x!==S&&(x=S,R=!0,tt=!0)}if(H.isSkinnedMesh){$.setOptional(P,H,"bindMatrix"),$.setOptional(P,H,"bindMatrixInverse");let it=H.skeleton;it&&(it.boneTexture===null&&it.computeBoneTexture(),$.setValue(P,"boneTexture",it.boneTexture,A))}H.isBatchedMesh&&($.setOptional(P,H,"batchingTexture"),$.setValue(P,"batchingTexture",H._matricesTexture,A),$.setOptional(P,H,"batchingIdTexture"),$.setValue(P,"batchingIdTexture",H._indirectTexture,A),$.setOptional(P,H,"batchingColorTexture"),H._colorsTexture!==null&&$.setValue(P,"batchingColorTexture",H._colorsTexture,A));let ft=j.morphAttributes;if((ft.position!==void 0||ft.normal!==void 0||ft.color!==void 0)&&Zt.update(H,j,Mn),(R||$t.receiveShadow!==H.receiveShadow)&&($t.receiveShadow=H.receiveShadow,$.setValue(P,"receiveShadow",H.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(ct.envMap.value=Vt,ct.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&k.environment!==null&&(ct.envMapIntensity.value=k.environmentIntensity),R&&($.setValue(P,"toneMappingExposure",v.toneMappingExposure),$t.needsLights&&Lo(ct,tt),bt&&et.fog===!0&&vt.refreshFogUniforms(ct,bt),vt.refreshMaterialUniforms(ct,et,O,z,u.state.transmissionRenderTarget[S.id]),Ms.upload(P,ur($t),ct,A)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Ms.upload(P,ur($t),ct,A),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&$.setValue(P,"center",H.center),$.setValue(P,"modelViewMatrix",H.modelViewMatrix),$.setValue(P,"normalMatrix",H.normalMatrix),$.setValue(P,"modelMatrix",H.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let it=et.uniformsGroups;for(let pt=0,Tt=it.length;pt<Tt;pt++){let St=it[pt];F.update(St,Mn),F.bind(St,Mn)}}return Mn}function Lo(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function Do(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,k,j){let et=Et.get(S);et.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),Et.get(S.texture).__webglTexture=k,Et.get(S.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:j,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,k){let j=Et.get(S);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0};let Ls=P.createFramebuffer();this.setRenderTarget=function(S,k=0,j=0){L=S,E=k,C=j;let et=!0,H=null,bt=!1,It=!1;if(S){let Vt=Et.get(S);if(Vt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(P.FRAMEBUFFER,null),et=!1;else if(Vt.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(Vt.__hasExternalTextures)A.rebindTextures(S,Et.get(S.texture).__webglTexture,Et.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Jt=S.depthTexture;if(Vt.__boundDepthTexture!==Jt){if(Jt!==null&&Et.has(Jt)&&(S.width!==Jt.image.width||S.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}let te=S.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(It=!0);let Qt=Et.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Qt[k])?H=Qt[k][j]:H=Qt[k],bt=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?H=Et.get(S).__webglMultisampledFramebuffer:Array.isArray(Qt)?H=Qt[j]:H=Qt,I.copy(S.viewport),B.copy(S.scissor),D=S.scissorTest}else I.copy(J).multiplyScalar(O).floor(),B.copy(st).multiplyScalar(O).floor(),D=ht;if(j!==0&&(H=Ls),Ct.bindFramebuffer(P.FRAMEBUFFER,H)&&et&&Ct.drawBuffers(S,H),Ct.viewport(I),Ct.scissor(B),Ct.setScissorTest(D),bt){let Vt=Et.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+k,Vt.__webglTexture,j)}else if(It){let Vt=Et.get(S.texture),te=k;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Vt.__webglTexture,j,te)}else if(S!==null&&j!==0){let Vt=Et.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Vt.__webglTexture,j)}w=-1},this.readRenderTargetPixels=function(S,k,j,et,H,bt,It){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&It!==void 0&&(zt=zt[It]),zt){Ct.bindFramebuffer(P.FRAMEBUFFER,zt);try{let Vt=S.texture,te=Vt.format,Qt=Vt.type;if(!kt.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-et&&j>=0&&j<=S.height-H&&P.readPixels(k,j,et,H,Ft.convert(te),Ft.convert(Qt),bt)}finally{let Vt=L!==null?Et.get(L).__webglFramebuffer:null;Ct.bindFramebuffer(P.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(S,k,j,et,H,bt,It){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&It!==void 0&&(zt=zt[It]),zt)if(k>=0&&k<=S.width-et&&j>=0&&j<=S.height-H){Ct.bindFramebuffer(P.FRAMEBUFFER,zt);let Vt=S.texture,te=Vt.format,Qt=Vt.type;if(!kt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Jt),P.bufferData(P.PIXEL_PACK_BUFFER,bt.byteLength,P.STREAM_READ),P.readPixels(k,j,et,H,Ft.convert(te),Ft.convert(Qt),0);let ge=L!==null?Et.get(L).__webglFramebuffer:null;Ct.bindFramebuffer(P.FRAMEBUFFER,ge);let we=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ju(P,we,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Jt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,bt),P.deleteBuffer(Jt),P.deleteSync(we),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,k=null,j=0){let et=Math.pow(2,-j),H=Math.floor(S.image.width*et),bt=Math.floor(S.image.height*et),It=k!==null?k.x:0,zt=k!==null?k.y:0;A.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,j,0,0,It,zt,H,bt),Ct.unbindTexture()};let Yi=P.createFramebuffer(),Ds=P.createFramebuffer();this.copyTextureToTexture=function(S,k,j=null,et=null,H=0,bt=null){bt===null&&(H!==0?(So("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=H,H=0):bt=0);let It,zt,Vt,te,Qt,Jt,ge,we,Xe,ke=S.isCompressedTexture?S.mipmaps[bt]:S.image;if(j!==null)It=j.max.x-j.min.x,zt=j.max.y-j.min.y,Vt=j.isBox3?j.max.z-j.min.z:1,te=j.min.x,Qt=j.min.y,Jt=j.isBox3?j.min.z:0;else{let ft=Math.pow(2,-H);It=Math.floor(ke.width*ft),zt=Math.floor(ke.height*ft),S.isDataArrayTexture?Vt=ke.depth:S.isData3DTexture?Vt=Math.floor(ke.depth*ft):Vt=1,te=0,Qt=0,Jt=0}et!==null?(ge=et.x,we=et.y,Xe=et.z):(ge=0,we=0,Xe=0);let ye=Ft.convert(k.format),$t=Ft.convert(k.type),Ve;k.isData3DTexture?(A.setTexture3D(k,0),Ve=P.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(A.setTexture2DArray(k,0),Ve=P.TEXTURE_2D_ARRAY):(A.setTexture2D(k,0),Ve=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,k.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,k.unpackAlignment);let be=P.getParameter(P.UNPACK_ROW_LENGTH),Mn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Zi=P.getParameter(P.UNPACK_SKIP_PIXELS),R=P.getParameter(P.UNPACK_SKIP_ROWS),tt=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ke.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ke.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,te),P.pixelStorei(P.UNPACK_SKIP_ROWS,Qt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Jt);let $=S.isDataArrayTexture||S.isData3DTexture,ct=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){let ft=Et.get(S),it=Et.get(k),pt=Et.get(ft.__renderTarget),Tt=Et.get(it.__renderTarget);Ct.bindFramebuffer(P.READ_FRAMEBUFFER,pt.__webglFramebuffer),Ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let St=0;St<Vt;St++)$&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Et.get(S).__webglTexture,H,Jt+St),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Et.get(k).__webglTexture,bt,Xe+St)),P.blitFramebuffer(te,Qt,It,zt,ge,we,It,zt,P.DEPTH_BUFFER_BIT,P.NEAREST);Ct.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||Et.has(S)){let ft=Et.get(S),it=Et.get(k);Ct.bindFramebuffer(P.READ_FRAMEBUFFER,Yi),Ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ds);for(let pt=0;pt<Vt;pt++)$?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ft.__webglTexture,H,Jt+pt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ft.__webglTexture,H),ct?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,it.__webglTexture,bt,Xe+pt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,it.__webglTexture,bt),H!==0?P.blitFramebuffer(te,Qt,It,zt,ge,we,It,zt,P.COLOR_BUFFER_BIT,P.NEAREST):ct?P.copyTexSubImage3D(Ve,bt,ge,we,Xe+pt,te,Qt,It,zt):P.copyTexSubImage2D(Ve,bt,ge,we,te,Qt,It,zt);Ct.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ct?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(Ve,bt,ge,we,Xe,It,zt,Vt,ye,$t,ke.data):k.isCompressedArrayTexture?P.compressedTexSubImage3D(Ve,bt,ge,we,Xe,It,zt,Vt,ye,ke.data):P.texSubImage3D(Ve,bt,ge,we,Xe,It,zt,Vt,ye,$t,ke):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,bt,ge,we,It,zt,ye,$t,ke.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,bt,ge,we,ke.width,ke.height,ye,ke.data):P.texSubImage2D(P.TEXTURE_2D,bt,ge,we,It,zt,ye,$t,ke);P.pixelStorei(P.UNPACK_ROW_LENGTH,be),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Mn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Zi),P.pixelStorei(P.UNPACK_SKIP_ROWS,R),P.pixelStorei(P.UNPACK_SKIP_IMAGES,tt),bt===0&&k.generateMipmaps&&P.generateMipmap(Ve),Ct.unbindTexture()},this.copyTextureToTexture3D=function(S,k,j=null,et=null,H=0){return So('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,k,j,et,H)},this.initRenderTarget=function(S){Et.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Ct.unbindTexture()},this.resetState=function(){E=0,C=0,L=null,Ct.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var{sin:Qe,cos:sn,PI:ui}=Math,To=ui*2,Al=(...i)=>new G(...i),Eo=(i,t,e)=>Yn.smoothstep(i,t,e);function Dd({scene:i,group:t,box:e,ball:n,cyl:r,beam:s,ring:a,heart:o,bake:l,actors:c,people:h,animateActors:m,cam:p}){let f=t(i,xe.x,0,xe.z),g=t(f),_="#211946",d="#493a87",u="!#ffdc90",b="!#ff85c7",M="!#75f6ff",v=["#ff82ac","#ffd17e","#54e1da","#85adff","#ca8bf6","#ff88cd"].map(J=>new ce(J));r(g,"#41306a",0,-.38,0,5.18,5.41,.7,56),r(g,"#29255c",0,-.077,0,5.14,5.14,.14,56),a(g,b,0,0,0,5.05,.037).rotation.x=ui/2,e(g,_,0,.002,0,7.12,.04,5.75);let T=new Mr(new oi(.848,.036,.885),new Fn,48),E=new pe;for(let J=0;J<48;J++)T.setMatrixAt(J,E.makeTranslation((J%8-3.5)*.873,.032,(Math.floor(J/8)-2.5)*.91));f.add(T);for(let J of[-1,1]){e(g,M,3.545*J,.027,0,.037,.044,5.73),e(g,b,0,.025,2.86*J,7.1,.035,.04);for(let ht=0;ht<8;ht++){let V=.49+ht*.245,q=4.84*J*Qe(V),Q=4.84*sn(V);r(g,_,q,.25,Q,.068,.098,.48),n(g,ht%2?b:u,q,.54,Q,.112)}for(let ht=0;ht<8;ht++){let V=(ht+.5)/8,q=J*(.75+2.35*V),Q=-3.72+V*V*.79,rt=.56+1.17*Math.pow(Qe(V*ui*1.1),2);r(g,d,q,rt*.5,Q,.082,.093,rt),r(g,[M,b,u][ht%3],q,rt*.5+.2,Q+.049,.051,.051,rt-.28)}let st=t(g,3.18*J,0,-2.54);st.rotation.y=-J*.38,e(st,_,0,.88,0,.92,1.76,.68);for(let[ht,V]of[[.54,.34],[1.31,.217]])a(st,V>.3?M:b,0,ht,.36,V,.033),n(st,d,0,ht,.348,V*.82,V*.82,.068),n(st,_,0,ht,.4,V*.47,V*.47,.062);for(let ht=0;ht<9;ht++){let V=ht*ui*.32,q=J*(4.26+.27*sn(V)),Q=-1.22+ht*.31;n(g,"#355974",q,.215,Q,.33,.34,.39),n(g,ht%2?b:u,q,.5,Q,.074)}}for(let J=0;J<2;J++){let st;for(let ht=0;ht<=42;ht++){let V=ui*ht/42,q=[(3.84-.32*J)*sn(V),.21+(4.12-.36*J)*Qe(V),-2.57-.92*Qe(V)];st&&s(g,J?b:d,st,q,J?.043:.108),J===0&&ht%2===0&&n(g,u,q[0],q[1],q[2]+.105,.061),st=q}}let C;for(let J=0;J<=48;J++){let st=To*J/48,ht=[.72*Qe(st)**3,2.81+.046*(13*sn(st)-5*sn(2*st)-2*sn(3*st)-sn(4*st)),-3.32];C&&s(g,"!#ffa8cc",C,ht,.061),C=ht}l(g);let L=o(f,0,2.8,-3.29,.74),w=Array.from({length:12},()=>o(f,0,1,0,.15)),x=[-1,1].map(J=>n(h,"#5d396a",J*.56,.005,0,.36,.009,.219)),I=new ce;function B(J,st){let ht=J/.75,V=(1+sn(To*ht))*.5;L.scale.setScalar(.67+.12*V);for(let q=0;q<48;q++){let Q=q%8,rt=Math.floor(q/8),gt=(Q*.4+rt*.78+ht*.5+.44*Qe(Q*1.13+rt*.41+ht*ui/4))%6,yt=Math.floor(gt),mt=(yt+1)%6;I.copy(v[yt]).lerp(v[mt],Eo(gt-yt,.2,.8)).multiplyScalar(.73+.17*V+.09*Qe(Q+rt+ht*ui/2)),T.setColorAt(q,I)}T.instanceColor.needsUpdate=!0,w.forEach((q,Q)=>{if(q.visible=st,!st)return;let rt=(ht/5+Q*.387)%1;q.position.set((Q%2?-1:1)*(1.05+.81*rt+.18*sn(Q+rt*To)),.6+2.38*rt,-.45+.55*Qe(Q*4)),q.rotation.z=.32*Qe(Q+rt*5),q.scale.setScalar((.12+.12*(Q%3)/2)*Qe(rt*ui))})}let D=Al(0,-1,0),N=new Map;for(let{arms:J}of c)for(let{arm:st,forearm:ht}of J)N.set(st,[...st.children,...ht.children].map(V=>[V,V.position.y,V.scale.y]));function Z(J,st){for(let[ht,V,q]of N.get(J))ht.position.y=V*st,ht.isMesh&&ht.scale.x>.08&&(ht.scale.y=q*st)}function U(J,st,ht,V){let{arm:q,forearm:Q}=st,rt=J.top.worldToLocal(ht).sub(q.position),gt=rt.clone().normalize(),yt=D.clone().addScaledVector(gt,-D.dot(gt)).normalize(),mt=rt.clone().multiplyScalar(.48).addScaledVector(yt,.082),Ht=(mt.length()+rt.distanceTo(mt))/.398,_t=new yn().setFromUnitVectors(D,mt.normalize()),ot=new yn().setFromUnitVectors(D,rt.normalize()).premultiply(_t.clone().invert());Z(q,1+(Ht-1)*V),q.quaternion.slerp(_t,V),Q.quaternion.slerp(ot,V)}let z=-20;function O(J){let st=J/.75%32;J-z>=3&&!(st>=19&&st<23)&&(z=J)}function at(){z=-20,x.forEach(J=>J.visible=!1);for(let J of c){J.body.position.z=0,J.body.rotation.set(0,0,0);for(let{arm:st,forearm:ht}of J.arms)Z(st,1),st.rotation.set(0,0,0),ht.rotation.set(0,0,0);for(let{hip:st,knee:ht}of J.legs)st.rotation.set(0,0,0),ht.rotation.set(0,0,0)}}at();function dt(J,st){let ht=J/.75,V=ht%32,q=ht*ui,Q=V-19,rt=(J-z)/.75,gt=rt<4?rt:rt-Q<4&&Q>=0?-1:Q,yt=Eo(gt,0,.7)*(1-Eo(gt,3.35,4)),mt=Eo(gt,.75,3.25),Ht=Eo(V,6,14);h.position.set(xe.x+.185*Qe(q*.5),.055,xe.z+.138*Qe(q)),h.rotation.y=.27*Qe(q*.25)-Ht*To,m(0,0,0);let _t=.542+.016*sn(q)+.157*yt;c.forEach((kt,Ct)=>{let{sign:Yt,body:Et,top:A,head:y,legs:W,arms:K}=kt,Y=.5-.5*sn(q*2);Et.position.set(Yt*_t,-.009+.009*Y,0),Et.rotation.y=Yt*(ui/2+.08)+(Yt>0?mt*To:0),x[Ct].visible=!0,x[Ct].position.x=Yt*_t,A.rotation.z=.061*Qe(q)*Yt,A.rotation.x=.014+.04*sn(q),y.rotation.y=.32*Yt+.09*Qe(q*.5+Yt),y.rotation.z=.079*Yt+.044*sn(q*.5),y.rotation.x=.02+.048*sn(q*.5);for(let{hip:nt,knee:lt,s:vt}of W){let Mt=Math.max(0,vt*Yt*Qe(q));nt.rotation.z=.125*vt+.19*Yt*sn(q),nt.rotation.x=.085+.41*Mt,lt.rotation.x=-.17-.54*Mt}for(let{arm:nt,forearm:lt,s:vt}of K)nt.scale.setScalar(1),nt.rotation.set(.14+.08*sn(q),0,vt*(.29+.11*Qe(q)+yt*(Yt>0?1.25:vt===Yt?1.04:.35))),lt.rotation.set(.38+.17*sn(q),0,vt*.18);Et.updateWorldMatrix(!0,!0);for(let nt of K){let lt=nt.s*Yt,vt=h.localToWorld(Al(Yt*.037,.805+.062*Qe(q*.5)+.047*lt,-lt*.266));U(kt,nt,vt,1-yt)}});let ot=Math.max(st?6.6:4.42,(st?3.23:2.51)/p.aspect),P=(st?.3:.14)*Qe(q/8),ne=Al(xe.x+ot*Qe(P),st?3.47:1.81+.115*sn(q/4),xe.z+ot*sn(P)),Bt=Al(xe.x,st?1.02:1.13,xe.z);return{eye:ne,aim:Bt}}return{lights:B,pose:dt,reset:at,twirl:O}}function L1(){let i=document.createElement("canvas");i.width=1440,i.height=510;let t=i.getContext("2d"),e=new oo(i);e.colorSpace=_n,e.anisotropy=4;let n=new Path2D("M0 -228 C154 -228 244 -168 396 -164 C525 -161 654 -164 674 -53 C706 117 604 184 438 184 C286 184 154 186 68 214 Q0 240 -68 214 C-154 186 -286 184 -438 184 C-604 184 -706 117 -674 -53 C-654 -164 -525 -161 -396 -164 C-244 -168 -154 -228 0 -228Z");function r(){t.setTransform(1,0,0,1,720,255),t.clearRect(-720,-255,1440,510);let s=(a,o,l)=>{let c=t.createLinearGradient(0,a,0,o);return l.forEach((h,m)=>c.addColorStop(m/(l.length-1),h)),c};t.save(),t.lineJoin="round",t.lineWidth=29,t.shadowBlur=24,t.shadowColor="#ffc153",t.strokeStyle="#99511e",t.stroke(n),t.shadowBlur=0,t.fillStyle=s(-230,230,["#813b32","#592831","#39162a","#542326","#421725"]),t.fill(n),t.save(),t.clip(n);for(let a=0;a<125;a++){let o=a*4-240;t.strokeStyle=a%3?"#ffa05512":"#17081738",t.lineWidth=1+a%3,t.beginPath(),t.moveTo(-700,o),t.bezierCurveTo(-250,o+19*Math.sin(a*.31),240,o-23*Math.cos(a*.17),700,o),t.stroke()}t.restore(),t.strokeStyle=s(-220,225,["#ffefae","#f49b3c","#ffffcf","#fbb34c","#ffeda0"]),t.lineWidth=19,t.stroke(n),t.strokeStyle="#fff2b4",t.lineWidth=6,t.shadowColor="#ffbf54",t.shadowBlur=15,t.stroke(n),t.save(),t.scale(.96,.88),t.strokeStyle="#ffa661",t.lineWidth=3,t.stroke(n),t.restore(),t.textAlign="center",t.fillStyle="#ffe5ab",t.font="80px Swash, Georgia, serif",t.fillText("Welcome",0,-74);for(let a of[-1,1]){t.save(),t.scale(a,1),t.fillStyle="#ffd480",t.beginPath(),t.moveTo(182,-100),t.lineTo(345,-96),t.lineTo(182,-92),t.fill(),t.beginPath(),t.moveTo(191,141),t.lineTo(66,137),t.lineTo(66,145),t.fill();for(let[o,l,c]of[[383,-96,14],[47,141,6],[532,26,18]])t.beginPath(),t.moveTo(o,l-c*1.5),t.quadraticCurveTo(o+2,l-2,o+c,l),t.quadraticCurveTo(o+2,l+2,o,l+c*1.5),t.quadraticCurveTo(o-2,l+2,o-c,l),t.quadraticCurveTo(o-2,l-2,o,l-c*1.5),t.fill();t.restore()}t.fillStyle="#ff90ad",t.shadowColor="#ff568c",t.fill(new Path2D("M0 164 C-64 126 -15 107 0 132 C15 107 64 126 0 164")),t.font="183px Swash, Georgia, serif",t.shadowColor="#16071c",t.shadowBlur=4,t.shadowOffsetY=8,t.fillStyle="#fff4d3",t.fillText("cutie poooo",0,71,964),t.restore(),e.needsUpdate=!0}return r(),document.fonts?.load("183px Swash").then(r).catch(()=>{}),e}function Ud({scene:i,group:t,ball:e,cyl:n,beam:r,bake:s,lights:a}){let{z:o,y:l,width:c,height:h,postX:m}=Or,p=t(i,0,0,o),f="#f7b951",g="!#ffe797",_="#763c32";for(let T of[-1,1]){let E=T*m;n(p,"#a75537",E,1.92,0,.133,.175,5.32,12),n(p,_,E,.16,0,.217,.265,1.32);for(let C of[.74,.92,3.65,4.06,4.64])n(p,f,E,C,0,.199,.204,.088),n(p,g,E,C+.045,0,.201,.201,.016);r(p,_,[E,3.44,0],[E-.66*T,4.2,0],.09),n(p,f,E,4.83,0,.082,.153,.4),e(p,g,E,5.06,0,.095);for(let C of[-1,1]){for(let L=0;L<11;L++){let w=L/10,x=L%2?1:-1,I=e(p,L%3?"#3e996f":"#226958",T*(m-.4+w*.72+x*.082),5.38-w*1.15,C*.119,.086,.215,.063);I.rotation.z=T*(.33+x*.66)}for(let[L,w,x,I]of[[.17,.025,.108,"#ff7296"],[-.094,.313,.125,"#ff96bb"],[-.327,.5,.077,"#ffca85"]]){for(let B=0;B<5;B++){let D=B*Math.PI*.4,N=e(p,I,E+T*L+x*Math.cos(D),l+w+x*Math.sin(D),C*.2,x*.98,x*.75,.057);N.rotation.z=D}e(p,g,E+T*L,l+w,C*.246,x*.55)}}a(p,[E,4.07,0],[T*2.23,1.58,Br[3]-o],.67,12)}s(p);let d=L1(),u=new Oi(c,h),b=new Fn({map:d,alphaTest:.34,fog:!1,toneMapped:!1});for(let T of[1,-1]){let E=new Ke(u,b);E.position.set(0,l,o+T*.079),T<0&&(E.rotation.y=Math.PI),E.userData.welcome=!0,i.add(E)}let M=new G;function v(T){let E=T.position.z>o?1:-1;if(Math.abs(T.position.z-o)<.1)return null;let C=1/0,L=-1/0,w=1/0,x=-1/0;for(let I of[-1,1])for(let B of[-1,1]){if(M.set(I*c/2,l+B*h/2,o+E*.079).project(T),M.z<0||M.z>1)return null;let D=(M.x+1)*innerWidth/2,N=(1-M.y)*innerHeight/2;C=Math.min(C,D),L=Math.max(L,D),w=Math.min(w,N),x=Math.max(x,N)}return{left:C,right:L,top:w,bottom:x}}return v}var{sin:He,cos:Cl,PI:Cn}=Math,{smoothstep:Ge,lerp:Pr}=Yn,Ir=(...i)=>new G(...i),Ss=8.15;function Nd({scene:i,group:t,ball:e,beam:n,cyl:r,bake:s,actors:a,people:o,shadow:l,cam:c}){let h="#b38be5",m="#8966c1",p="#fff1da",f="#ff98b2",g="#351c35",_=t(i),d=t(_),u=t(d,0,1.075,0),b=[],M=[],v=[],T=[],E=e(_,"#494156",0,.01,0,.44,.012,.29);e(d,p,0,.44,-.315,.155),e(d,h,0,.505,0,.31,.365,.278),e(d,m,0,.718,-.06,.34,.15,.32),e(d,h,0,.737,-.04,.34,.127,.318),r(d,m,0,.279,0,.265,.249,.065),n(d,"#b36547",[-.19,.673,.218],[.205,.354,.226],.032),e(d,"#dc8250",.153,.38,.22,.169,.123,.08),e(d,"#ffa954",.153,.427,.25,.173,.083,.07),e(d,"!#fff2b9",.153,.384,.322,.028);let C=t(u);e(C,p,0,0,0,.455,.388,.386);for(let z of[-1,1]){let O=t(u,z*.161,.268,-.038);e(O,p,0,.249,0,.114,.321,.101),e(O,f,0,.271,.066,.069,.234,.036),b.push(O);let at=t(u,z*.174,-.025,.353);e(at,g,0,0,0,.052,.07,.033),e(at,"!#ffffff",-.013,.024,.031,.017),e(at,"!#ffe3f2",.018,-.026,.032,.007),T.push(at),e(C,"#ff8fa0",.264*z,-.103,.303,.064,.034,.034),n(C,g,[0,-.119,.373],[z*.036,-.14,.355],.009),n(C,g,[z*.036,-.14,.355],[z*.067,-.119,.36],.009);let dt=t(d,z*.258,.607,.015);e(dt,h,0,-.111,0,.101,.184,.096),e(dt,m,0,-.218,0,.1,.04,.099),M.push({arm:dt,hand:e(dt,p,0,-.293,0,.096,.109,.1)});let J=t(_,z*.145,0,0);e(J,p,0,.14,0,.105,.145,.103),e(J,p,0,.086,.059,.124,.084,.165),e(J,"#ef85a1",0,.033,.059,.124,.036,.159),v.push(J)}e(C,"#ae555b",0,-.093,.378,.041,.026,.021);let L=t(C,.276,.197,.222);for(let z=0;z<5;z++){let O=z*2*Cn/5;e(L,"!#ffdd76",.046*He(O),.046*Cl(O),0,.033,.069,.04).rotation.z=-O}s(C);let w=t(i),x=t(w);e(x,"#ff3887",0,0,0,.325,.388,.321),e(x,"!#ffe5f1",-.128,.183,.25,.052,.095,.025).rotation.z=-.55,e(x,"!#ffffff",-.183,.072,.264,.022);for(let z of[-1,1])e(x,"!#fff0e6",.036*z,-.026,.319,.043,.076,.014).rotation.z=-z*.66,e(x,"#ff91c2",z*.078,-.408,0,.089,.059,.046).rotation.z=z*.23;e(x,"!#fff0aa",0,-.402,.04,.04),r(x,"#eb266e",0,-.425,0,.025,.063,.093);let I=Array.from({length:9},()=>r(w,"!#fff5cc",0,0,0,.008,.008,1,6)),B=Ir(0,1,0),D=t(w);for(let z=0;z<6;z++){let O=z*Cn/3;e(D,"!#fff4b5",.17*He(O),.17*Cl(O),.05,.016,.049,.016).rotation.z=-O}function N(z,O,at){let dt=z;I.forEach((J,st)=>{let ht=(st+1)/I.length,V=z.clone().lerp(O,ht);V.x+=He(Cn*ht)*(.043+.033*He(at*3+ht)),J.position.copy(dt).lerp(V,.5),J.scale.y=dt.distanceTo(V)+.002,J.quaternion.setFromUnitVectors(B,V.clone().sub(dt).normalize()),dt=V})}function Z(){for(let z of a)z.body.rotation.y=0}function U(z,O,at,dt){let J=O!==null,st=J?O:0,ht=Ge(st,.25,3.62),V=Ge(st,9.2,12.02),q=ht-V,Q=q*Cn*10,rt=Math.max(0,He(Cn*q))**.48,gt=Ge(st,2.64,3.74)*(1-Ge(st,4.36,5.12)),yt=Ge(st,3.04,3.96)*(1-Ge(st,5.92,6.97)),mt=Ge(st,5.24,7.55)*(1-Ge(st,9,10.34)),Ht=Ge(st,5.56,Ss),_t=Ge(st,4.52,5.72)*(1-Ge(st,5.97,7.24)),ot=Ge(st,3.82,4.26),P=Ge(st,5.11,5.7)*(1-Ge(st,8.08,8.9)),ne=Pr(wi[0],Vn[0]+1.465,q)+.26*He(Cn*q),Bt=Pr(wi[1],Vn[1]-.01,q);_.position.set(ne,.047,Bt),_.rotation.y=-.25-.33*Ge(st,2.5,3.58)+Cn*Ge(st,8.67,9.74)-Cn*Ge(st,11.54,12.7),d.position.y=.012*He(3.1*z)+.064*rt*Math.abs(He(Q)),u.rotation.y=-.15+.12*He(1.83*z),u.rotation.x=-.39*mt+.08*He(3.1*z),u.rotation.z=.054*He(2.9*z)+.086*gt,E.scale.x=.44-.04*rt;for(let K=0;K<2;K++){let Y=K*2-1;v[K].position.z=.171*Y*rt*He(Q),v[K].position.y=.106*rt*Math.max(0,Y*Cl(Q)),b[K].rotation.z=-Y*.245+.064*He(z*3.6+K)+.14*rt*He(Q),T[K].scale.y=1-.91*Math.exp(-Math.pow((z%3.61-1.34)/.073,2))}if(M[0].arm.rotation.set(-.28,-.02,-1.15-gt+.86*Ge(st,4.32,4.85)),M[1].arm.rotation.set(.76*rt*He(Q),0,.29+P*(1.97+.43*He(11*z))),J){let K=Ge(st,0,1.06);o.position.set(Pr(at.x,Vn[0],K),.05+.044*Math.abs(He(K*Cn*4)),Pr(at.z,Vn[1],K)),o.rotation.y=dt*(1-K),l.position.copy(o.position),l.position.y=.056;for(let Y of a){let nt=Ge(st,.35,1.59);if(Y.body.rotation.y=(-2.52-.3*mt)*nt,Y.head.rotation.y=(.34+.12*gt-.38*mt)*nt,Y.head.rotation.x=.39*mt+.035*He(z*2),Y.sign===1){let{arm:lt,forearm:vt}=Y.arms[0];lt.rotation.set(.23*yt,0,-.22-1.12*yt-.48*_t),vt.rotation.set(.12,0,-.42*yt-.24*_t)}}}let kt=M[0].hand.getWorldPosition(Ir()),Ct=a[1].arms[0].forearm.localToWorld(Ir(0,-.208,0)),Yt=kt.clone().lerp(Ct,ot),Et=Math.max(3.46,1.77/(c.aspect*Math.tan(c.fov*Cn/360))),A=1.91+.65*mt,y=1.36+1.21*mt,W=y+.7*Et*Math.tan(c.fov*Cn/360);if(w.visible=st<Ss,w.visible){let K=x.position;K.set(Pr(Yt.x+.018+.074*He(z*2.2),0,Ht)+.23*He(Cn*Ht),Pr(Yt.y+1.595+.05*He(z*2.4)-.17*_t,W,Ht),Pr(Yt.z+.085,Vn[1],Ht)),x.scale.setScalar(1+Ge(st,Ss-.18,Ss)*.17);let Y=Yt.clone().lerp(Ir(K.x+.117*Cl(z*4),K.y-1.4,K.z),Ge(st,5.56,6.44));N(Y,Ir(K.x,K.y-.411,K.z),z),D.position.copy(Yt),D.rotation.z=st*2,D.scale.setScalar(.001+He(ot*Cn)+.92*He(Cn*Ge(st,5.33,5.97)))}if(J)return{eye:Ir(0,A,Vn[1]+Et),aim:Ir(0,y,Vn[1])}}return{update:U,reset:Z,balloon:x,root:_}}var D1=[[xe.x,xe.z-3.25,.38,0,4.52,3.68],...[-1,1].map(i=>[xe.x+i*3.18,xe.z-2.54,.65,0,1.8]),...Array.from({length:11},(i,t)=>[Ne.x,Ne.z+(t-5)*.79,.55,0,5.6]),...[-1,1].map(i=>[i*Or.postX,Or.z,.2,0,5.12]),[...wi,.46,0,1.95],...Us.flatMap(([i,t,,e])=>[[i,t,1.89*e,0,2.12*e],[i,t,2.34*e,1.96*e,2.53*e],[i,t,1.89*e,2.5*e,2.86*e],[i,t,1.44*e,2.83*e,3.2*e],[i,t,.99*e,3.18*e,3.54*e],[i,t,.54*e,3.5*e,4.12*e]]),...Ns.map(([i,t])=>[i,t,.48,0,6]),...Fs.map(([i,t])=>[i,t,.38,0,1.52]),[-6,-4.65,.08,1,1.85,3.16],[0,-10.5,.56,0,1.4],[-1.3,-10.5,.1,0,2.74],[1.3,-10.5,.1,0,2.74],[0,-10.5,.11,2.69,4.05,1.29],[8.5,-1.29,.83,0,9.81,3.76],[8.5,-2.6,.59,0,8.9,3.72]],di=i=>Math.max(0,Math.min(1,i)),fi=i=>i*i*(3-2*i);function U1(i,t,e,n,r,s){let a=s;for(let[o,l,c,h,m,p=0]of D1){let f=l-t,g=o-i;if(!(Math.abs(f)>s+c+1||Math.abs(g)>s+c+p+1))for(let _=1;_<=32;_++){let d=_/32;if(.48+(r-.48)*d>m+.14)break;if(1.78+(r-1.78)*d<h-.14)continue;let u=c+.69-.49*d,b=g-Math.max(-p,Math.min(p,g-e*d*s)),M=b*e+f*n;if(M<=0||M>d*s+u+.8)continue;let v=Math.abs(b*n-f*e);if(v>=u+.8)continue;let T=fi(di((u+.8-v)/.8))*fi(di(M/1.24)),E=M-(u+.07)*fi(di(1-v/(u+.74))),C=Math.max(m<1.9?2.1:.88,E/d);a=Math.min(a,s+(C-s)*T)}}return a}function Fd(i,t,e,n,r){let s=1-Math.exp(-r*8);i.angle+=Math.atan2(Math.sin(e-i.angle),Math.cos(e-i.angle))*s;let a=Math.sin(i.angle),o=Math.cos(i.angle),l=fi(di((19.75+3.55-t.z)/7)),c=fi(di((4.35-Math.hypot(t.x-4.45,t.z-5.15))/2.05)),h=2.54+1.88*l+.46*c,m=(n<1?5.75:4.9)-.59*c,p=U1(t.x,t.z,a,o,h,m);i.arm=Math.min(p,i.arm+(p-i.arm)*(1-Math.exp(-r*4.5)));let f=1-i.arm/m,g=Math.min(4.94-h,f*.89),_=1.8*i.arm/m-.32*f,d=t.z+o*i.arm,u=t.x+a*i.arm,b=fi(di((4.6-Math.abs(u))/1.35))*fi(di((3.6-Math.abs(d-Or.z))/2.9)),M=h+g-b*Math.max(0,h+g-3.02),v=fi(di((t.z-19.75-1.17)/2.65))*fi(di((o-.67)/.29));return{dx:a*i.arm,dz:o*i.arm,height:M,leadX:-a*_,leadZ:-o*_,aimY:1.18+v*(1.03+.26*fi(di((19.75+7.05-t.z)/3)))}}function Od(i){let t=i.getContext("2d",{alpha:!1}),e=new pe,n=new pe,r=new ie,s=new pe,a=new ce,o,l,c,h,m,p,f,g=0,_=new Map;function d(x,I){let B=Math.min(1,900/x,790/I);o=i.width=Math.round(x*B),l=i.height=Math.round(I*B),c=new Float32Array(o*l),h=t.createImageData(o,l),m=new Uint32Array(h.data.buffer)}function u(x,I,B){let D=x.x,N=x.y,Z=I.x,U=I.y,z=B.x,O=B.y,at=Z-D,dt=U-N,J=z-D,st=O-N,ht=at*st-J*dt;if(ht>=-.015)return;let V=Math.max(0,Math.ceil(Math.min(D,Z,z))),q=Math.min(o-1,Math.max(D,Z,z)|0),Q=Math.max(0,Math.ceil(Math.min(N,U,O))),rt=Math.min(l-1,Math.max(N,U,O)|0);if(V>q||Q>rt)return;let gt=st/ht,yt=-J/ht,mt=-dt/ht,Ht=at/ht,_t=I.iz-x.iz,ot=B.iz-x.iz,P=I.r-x.r,ne=B.r-x.r,Bt=I.g-x.g,kt=B.g-x.g,Ct=I.b-x.b,Yt=B.b-x.b;for(let Et=Q;Et<=rt;Et++){let A=(V-D)*gt+(Et-N)*yt,y=(V-D)*mt+(Et-N)*Ht,W=Et*o+V;for(let K=V;K<=q;K++,A+=gt,y+=mt,W++){if(A<-5e-5||y<-5e-5||A+y>1.00005)continue;let Y=x.iz+A*_t+y*ot;Y<=c[W]||(c[W]=Y,m[W]=4278190080|x.b+A*Ct+y*Yt<<16|x.g+A*Bt+y*kt<<8|x.r+A*P+y*ne)}}}function b(x){return x.iz=1/x.z,x.x=o/2+x.px*p*x.iz,x.y=f-x.py*p*x.iz,x}function M(x,I,B){let D=[],N=[x,I,B];for(let Z=0;Z<3;Z++){let U=N[Z],z=N[(Z+1)%3];if(U.z>=.16&&D.push(U),U.z>=.16!=z.z>=.16){let O=(.16-U.z)/(z.z-U.z);D.push(b({px:U.px+O*(z.px-U.px),py:U.py+O*(z.py-U.py),z:.16,r:U.r,g:U.g,b:U.b}))}}D.length>2&&u(D[0],D[1],D[2]),D.length===4&&u(D[0],D[2],D[3])}let v=new pe,T,E=-1;function C(x){let I=x.material.map,{width:B,height:D}=x.geometry.parameters,N=e.elements,Z=v.copy(e).invert().elements;if(Z[14]<=0)return;let U=o,z=0,O=l,at=0;for(let q of[-B/2,B/2])for(let Q of[-D/2,D/2]){let rt=-(N[2]*q+N[6]*Q+N[14]);if(rt<.16){U=0,z=o,O=0,at=l;break}let gt=o/2+p*(N[0]*q+N[4]*Q+N[12])/rt,yt=f-p*(N[1]*q+N[5]*Q+N[13])/rt;U=Math.min(U,gt),z=Math.max(z,gt),O=Math.min(O,yt),at=Math.max(at,yt)}if(at<=0||O>=l||z<=0||U>=o)return;let dt=I.image,J=dt.width,st=dt.height;E!==I.version&&(E=I.version,T=new Uint32Array(dt.getContext("2d").getImageData(0,0,J,st).data.buffer));let ht=Math.min(o,Math.ceil(z)),V=Math.min(l,Math.ceil(at));for(let q=Math.max(0,Math.floor(O));q<V;q++){let Q=(f-q)/p;for(let rt=Math.max(0,Math.floor(U));rt<ht;rt++){let gt=(rt-o*.5)/p,yt=(Z[10]-Z[2]*gt-Z[6]*Q)/Z[14],mt=q*o+rt;if(yt<=c[mt]||yt>6.25)continue;let Ht=.5+((Z[0]*gt+Z[4]*Q-Z[8])/yt+Z[12])/B,_t=.5-((Z[1]*gt+Z[5]*Q-Z[9])/yt+Z[13])/D;if(Ht<0||Ht>=1||_t<0||_t>=1)continue;let ot=T[(Ht*J|0)+(_t*st|0)*J];ot>>>24<87||(c[mt]=yt,m[mt]=ot|4278190080)}}}function L(x,I,B){if(x.userData.welcome)return C(x);let D=x.geometry;if(!D.index||x.material.isShaderMaterial)return;let N=e.elements,Z=I.elements,U=x.material.isMeshBasicMaterial,z=_.get(D);z||(D.boundingSphere||D.computeBoundingSphere(),z={radius:D.boundingSphere.radius,vs:Array.from({length:D.attributes.position.count},()=>({px:0,py:0,z:0,x:0,y:0,iz:0,r:0,g:0,b:0}))},_.set(D,z));let O=-N[14],at=z.radius*I.getMaxScaleOnAxis();if(O+at<.16||Math.abs(N[12])>o*.5/p*(O+at)+at||Math.abs(N[13])>Math.max(f,l-f)/p*(O+at)+at)return;if(O>.16){let mt=at*p/O;if(mt<.52)return;if(mt<3.05&&D.type==="SphereGeometry"){let Ht=o*.5+N[12]*p/O,_t=f-N[13]*p/O,ot=4278190080|B.b*255<<16|B.g*255<<8|B.r*255,P=1/O;for(let ne=Math.max(0,Math.round(_t-mt));ne<Math.min(l,_t+mt+.5);ne++)for(let Bt=Math.max(0,Math.round(Ht-mt));Bt<Math.min(o,Ht+mt+.5);Bt++){let kt=Bt+ne*o;c[kt]<P&&(ne-_t)**2+(Bt-Ht)**2<=mt*mt+.19&&(m[kt]=ot,c[kt]=P)}return}}let dt=z.vs,J=D.attributes.position.array,st=D.attributes.normal.array,ht=r.getNormalMatrix(I).elements,V=B.r*255,q=B.g*255,Q=B.b*255,rt=Math.min(.55,Math.max(0,(O-8)*.011)),gt=0;for(let mt=0;mt<dt.length;mt++){let Ht=mt*3,_t=dt[mt],ot=J[Ht],P=J[Ht+1],ne=J[Ht+2];if(_t.z=-(N[2]*ot+N[6]*P+N[10]*ne+N[14]),_t.px=N[0]*ot+N[4]*P+N[8]*ne+N[12],_t.py=N[1]*ot+N[5]*P+N[9]*ne+N[13],_t.z>=.16&&(b(_t),gt++),U){_t.r=V,_t.g=q,_t.b=Q;continue}ot=st[Ht],P=st[Ht+1],ne=st[Ht+2];let Bt=ht[0]*ot+ht[3]*P+ht[6]*ne,kt=ht[1]*ot+ht[4]*P+ht[7]*ne,Ct=ht[2]*ot+ht[5]*P+ht[8]*ne,Et=(.76+.41*((Bt*.43+kt*.78+Ct*.45)/Math.sqrt(Bt*Bt+kt*kt+Ct*Ct+1e-5)))*(1-rt);_t.r=Math.min(255,V*Et+rt*187+9),_t.g=Math.min(255,q*Et+rt*131),_t.b=Math.min(255,Q*(Et*.8+.19)+rt*199+12)}if(!gt)return;let yt=D.index.array;for(let mt=0;mt<yt.length;mt+=3){let Ht=dt[yt[mt]],_t=dt[yt[mt+1]],ot=dt[yt[mt+2]];gt===dt.length||Ht.z>=.16&&_t.z>=.16&&ot.z>=.16?u(Ht,_t,ot):(Ht.z>=.16||_t.z>=.16||ot.z>=.16)&&M(Ht,_t,ot)}}function w(x,I){I.updateMatrixWorld(),x.updateMatrixWorld(),p=I.projectionMatrix.elements[5]*l*.5,f=l*.5*(1+I.projectionMatrix.elements[9]);let B=l-f+p*I.matrixWorld.elements[9]/Math.sqrt(1-I.matrixWorld.elements[9]**2),D=l-B;c.fill(0);for(let U=0;U<l;U++){let z=(D-U)/l,O=z>0,at=O?Math.min(1,Math.sqrt(z*2.74)):Math.min(1,-z*1.9),dt=O?247-221*at:27-15*at,J=O?124-102*at:69+128*at,st=O?177-87*at:135+84*at;m.fill(4278190080|st<<16|J<<8|dt,U*o,(U+1)*o)}g+=.017;for(let U=0;U<1250;U++){let z=(U*237.3+Math.sin(U)*37+o)%o|0,O=(U*87.19+Math.cos(U)*46+l)%l|0;if(O<D)U%3===0&&(m[O*o+z]=4294368767);else{let at=O*o+z+Math.sin(U+g)*5|0;m.fill(U%9===0?4294699170:4291799605,at,at+2+U%9)}}let N=o*.2,Z=D-l*.18;for(let U=-27;U<=27;U++)for(let z=-27;z<=27;z++)z*z+U*U<625&&(z-11)**2+(U+9)**2>505&&N+z>=0&&Z+U>=0&&(m[(Z+U|0)*o+(N+z|0)]=4290178047);x.traverseVisible(U=>{if(!(!U.isMesh||U.material.isShaderMaterial))if(U.isInstancedMesh)for(let z=0;z<U.count;z++)U.getMatrixAt(z,s),n.multiplyMatrices(U.matrixWorld,s),e.multiplyMatrices(I.matrixWorldInverse,n),U.getColorAt(z,a),L(U,n,a.convertLinearToSRGB());else e.multiplyMatrices(I.matrixWorldInverse,U.matrixWorld),L(U,U.matrixWorld,a.copy(U.material.color).convertLinearToSRGB())}),t.putImageData(h,0,0)}return{domElement:i,setSize:d,setPixelRatio(){},render:w,cpu:!0}}var Bn=Math.PI*2,{sin:Ot,cos:he}=Math,Oe=(...i)=>new G(...i);function kd(i,t,e,n){let r=document.createElement("canvas"),s=r.getContext("webgl2",{antialias:!0}),a=s?new wl({canvas:r,context:s,antialias:!0}):Od(r);r.setAttribute("aria-label","Island bridge with a welcome sign reading cutie poooo"),i.append(a.domElement);let o=new io,l=new cn(52,1,.07,180);function c(){l.aspect=innerWidth/innerHeight,l.fov=l.aspect<1?66:57,l.updateProjectionMatrix(),a.setPixelRatio(Math.min(devicePixelRatio,1.55,1700/innerWidth)),a.setSize(innerWidth,innerHeight)}c();let h=1213;function m(){return h=h*16807%2147483647,h/2147483647}let p=R=>R[Math.floor(m()*R.length)];function f(R,tt=0,$=0,ct=0){let ft=new Ii;return ft.position.set(tt,$,ct),R.add(ft),ft}let g=f(o),_={},d={};function u(R,tt,$,ct,ft,it,pt=1,Tt=1,St=1){let At=$[0]==="!",Ae=At?$.slice(1):$,Ce=d[$]||(d[$]=At?new Fn({color:Ae}):new co({color:Ae,roughness:.78})),ee=new Ke(tt,Ce);return ee.scale.set(pt,Tt,St),ee.position.set(ct,ft,it),R.add(ee),ee}let b=(R,tt,$,ct,ft,it,pt=it,Tt=it)=>u(R,_.s||(_.s=new hs(1,a.cpu?8:12,a.cpu?6:9)),tt,$,ct,ft,it,pt,Tt),M=(R,tt,$,ct,ft,it,pt,Tt)=>u(R,_.b||(_.b=new oi),tt,$,ct,ft,it,pt,Tt),v=(R,tt,$,ct,ft,it,pt,Tt,St=12)=>{var At;return u(R,_[At="c"+St+"-"+it/pt]||(_[At]=new lo(it/pt,1,1,St)),tt,$,ct,ft,pt,Tt,pt)};function T(R,tt,$,ct,ft){let it=Oe(...$),pt=Oe(...ct),Tt=v(R,tt,...it.clone().lerp(pt,.5).toArray(),ft,ft,it.distanceTo(pt),7);return Tt.quaternion.setFromUnitVectors(Oe(0,1,0),pt.sub(it).normalize()),Tt}function E(R,tt,$,ct,ft,it,pt){var Tt;return u(R,_[Tt="r"+it+"-"+pt]||(_[Tt]=new us(it,pt,6,64)),tt,$,ct,ft)}function C(R){R.updateWorldMatrix(!0,!0);let tt=R.matrixWorld.clone().invert(),$={};R.traverse(ct=>{var ft;ct.isMesh&&($[ft=ct.geometry.id+"-"+ct.material.type]||($[ft]=[])).push(ct)}),R.clear();for(let ct of Object.values($)){let{geometry:ft,material:it}=ct[0],pt=it.clone();pt.color.set(16777215);let Tt=new Mr(ft,pt,ct.length);ct.forEach((St,At)=>{Tt.setMatrixAt(At,new pe().multiplyMatrices(tt,St.matrixWorld)),Tt.setColorAt(At,St.material.color)}),R.add(Tt)}}let L="!#ffe7a0",w="!#ff79ad",x="#fff5ea",I="#864559",B="#e39b50",D="#272044";function N(R,tt,$,ct,ft,it=1){let pt=tt;for(let Tt=1;Tt<=ft;Tt++){let St=Tt/ft,At=tt.map((Ae,Ce)=>Ae+($[Ce]-Ae)*St-(Ce===1?4*ct*St*(1-St):0));T(R,D,pt,At,.017*it),b(R,Tt%4===0?"!#ffb48b":L,At[0],At[1]-.06*it,At[2],.066*it,.09*it,.066*it),pt=At}}o.add(new uo(16769279,9589677,1.65));let Z=new fs(16762528,2.05);Z.position.set(6,11,5),o.add(Z);let U=new fs(9546495,1.85);U.position.set(-3,4,-9),o.add(U),o.fog=new no(11633098,.017);let z=new Ke(new hs(110,32,24),new An({side:un,uniforms:{moonDrop:{value:0}},depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
uniform float moonDrop;varying vec3 dir;void main(){vec3 d=normalize(dir);float y=max(d.y,0.);
vec3 c=mix(vec3(.98,.49,.61),vec3(.30,.14,.54),smoothstep(-.05,.22,y));c=mix(c,vec3(.055,.033,.205),smoothstep(.14,.52,y));
float r=distance(d,normalize(vec3(-.47,.28-moonDrop,-1.)));float r2=distance(d,normalize(vec3(-.448,.298-moonDrop,-1.)));
c+=vec3(1.,.71,.34)*(.2*exp(-r*11.)+(1.-smoothstep(.058,.061,r))*smoothstep(.048,.051,r2));
gl_FragColor=vec4(c,1.);}`}));o.add(z);let O=new En,at=[];for(let R=0;R<3200;R++){let tt=m()*Bn,$=m()*1.45;at.push(80*he(tt)*he($),80*Ot($),80*Ot(tt)*he($))}O.setAttribute("position",new Ze(at,3)),z.add(new so(O,new cs({color:16772827,size:.16,fog:!1})));let dt=new Ke(new Oi(250,250),new An({uniforms:{time:{value:0}},vertexShader:"varying vec3 pos; void main(){pos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}",fragmentShader:`
varying vec3 pos; uniform float time;
void main(){vec2 p=pos.xz;float t=time;float d=length(p);float a=sin(3.*p.x+sin(p.y*13.+t)+t)*sin(p.y*14.+sin(2.*p.x+t)+t)+.3*cos(p.x*3.+p.y*11.-t);
vec3 col=mix(vec3(.028,.75,.85),vec3(.035,.15,.41),smoothstep(20.,43.,d+a));col+=.035*a;
col+=vec3(.7,.49,.38)*smoothstep(.94,1.29,a)*(1.-smoothstep(24.,58.,d));col+=.18*exp(-abs(p.x)*.3);col=mix(col,vec3(.56,.35,.64),smoothstep(33.,100.,d));gl_FragColor=vec4(col,1.);}`}));dt.rotation.x=-Math.PI/2,dt.position.y=-.38,o.add(dt),v(g,"#edb691",0,-.4,0,20.5,20.5+.5,.77,72),v(g,"#609b82",0,-.25,0,20.5-.83,20.5-.53,.48,72);function J(R,tt,$,ct,ft=2.36,it=.002){let pt=Math.hypot($-R,ct-tt),Tt=Math.ceil(pt/.51),St=f(g,R,0,tt);St.rotation.y=Math.atan2($-R,ct-tt);for(let At=0;At<Tt;At++)M(St,p(["#efba94","#f3c3a5","#eab18e"]),0,it,(At+.5)*pt/Tt,ft,.037,pt/Tt-.013)}J(0,0,0,19.75+.1,3.92),J(0,0,8.5,1.62,3.2,.004),J(0,0,-19.35-.25,2,3.55,.006),J(0,0,-6,-4.65,2.96,.008),J(0,0,0,-10.5,3.15,.01),J(8.5,1.62,Ne.entry+.35,Ne.z,3.18,.006),J(20.5-.3,1.86,20.5-.3,-2.36,3.08,.022),J(20.5-.3,-2.36,xe.x,-4.58,3.08,.022),J(0,10.17,-8.5,9.6,2.45,.012),J(0,10.17,8.5,9.6,2.45,.014),J(0,7.6,4.45,5.15,2.4,.016),J(-11.96,1.25,-12.9,-2.48,2.2,.01),J(-12,1.24,-8.5,9.6,2.22,.009),J(8.5,9.6,12.8,1.85,2.22,.009),J(-9.65,-8.26,-3.05,-8.27,2.3,.006),J(-3.05,-8.27,0,-8.4,2.3,.007),J(0,-8.4,4.52,-12.61,2.3,.007),J(-3.05,-8.27,-5.12,-12.93,2.3,.009),v(g,"#edb397",0,.013,0,1.98,2,.043,32),v(g,"#f6ca9c",0,.036,0,1.7,1.7,.018,32);function st(R,tt,$=1){v(g,I,R,$*.45,tt,.108,.134,$*1.3),v(g,B,R,$,tt,.16,.15,.08),M(g,L,R,$+.21,tt,.23,.34,.23),v(g,D,R,$+.46,tt,.04,.27,.19,4),b(g,L,R,$+.58,tt,.052)}for(let R=0;R<31;R++)M(g,p(["#a46457","#ae7059","#c68465","#b37058"]),0,-.045,19.75-.18+R*.43,2*2.31,.17,.417);for(let R of[-1,1]){Br.forEach((tt,$)=>{st(2.23*R,tt),$>0&&N(g,[2.23*R,.88,Br[$-1]],[2.23*R,.88,tt],.27,6)});for(let tt=0;tt<=4;tt++){let $=-19.35+(-25.91- -19.35)*tt/4;st($,R*2.23+2,.69),tt&&N(g,[$+(-19.35- -25.91)/4,.65,R*2.23+2],[$,.65,R*2.23+2],.19,5)}}for(let R=0;R<17;R++)M(g,R%2?"#a66760":"#975357",-19.35-R*.41,.012,2,.399,.14,2*2.31);for(let[R,tt]of zl)st(R,tt,.55);let ht=f(o);function V(R,tt,$){let ct=f(o,R,0,tt);ct.rotation.y=m()*6,$+=2.31;for(let ft=0;ft<9;ft++){let it=ft/9;v(ct,ft%2?"#875055":"#9d5b50",it*it*.36,it*$,0,.165-.05*it,.212-.06*it,$/8,8).rotation.z=-it*.22}for(let ft=0;ft<10;ft++){let it=f(ct,.31,$*.92,0);it.rotation.y=ft*2.4;let pt=p(["#22756f","#297760","#4c9574","#55a971"]);for(let Tt=0;Tt<5;Tt++){let St=Tt*.2,At=ft%2?.87:1.3,Ae=b(it,pt,0,At*St-1.36*St*St,.22+St*1.85,.24+.15*Ot(St*4)-St*.12,.077,.42);Ae.rotation.x=Math.atan((2.72*St-At)/1.85)}}for(let ft=0;ft<3;ft++)b(ct,"#663338",.31+he(ft*2)*.21,$*.92-.19,Ot(ft*2)*.21,.21);C(ct)}for(let[R,tt,$]of Ns)V(R,tt,$);for(let R of[-1,1])N(ht,[4.52*R,6,15.22],[15.58*R,5.7,6.18],.95,29);N(ht,[-4.52,6,15.22],[4.52,6,15.22],.72,28),C(ht);for(let R=0;R<172;R++){let tt=m()*Bn,$=20.5-.39+m()*.32,ct=$*Ot(tt),ft=$*he(tt);if(kl(ct,ft))continue;let it=.2+m()*.32;b(g,p(["#307069","#1a5156","#2f8e78"]),ct,.18,ft,it,.9*it,it);for(let pt=0;pt<3;pt++)b(g,p(["#fb4c7b","#ff906c","#ff95ae"]),ct+m()*.45-.22,.84*it+.12,ft+m()*.42-.2,.09)}function q(R,tt,$,ct,ft,it,pt){let Tt=f(o,R,0,tt);Tt.rotation.y=$,Tt.scale.setScalar(ct),v(Tt,pt,0,1.06,0,1.68,1.75,2.1,8);for(let St=0;St<8;St++){let At=f(Tt);if(At.rotation.y=Bn*St/8+Math.PI/8,St===0){M(At,"#5f3553",0,.91,1.68,1.06,1.82,.14),M(At,"#b46a4f",0,.86,1.78,.87,1.69,.1),M(At,L,0,1.28,1.854,.61,.44,.054),b(At,B,.294,.76,1.86,.059),M(At,I,0,.087,2,1.31,.16,.46);continue}M(At,L,0,1.26,1.58,.94,1.17,.14),M(At,I,0,1.26,1.68,.07,1.23,.1),M(At,I,0,1.3,1.68,.99,.08,.1),v(At,I,.69,1,1.68,.09,.09,2.25)}for(let St=0;St<5;St++)v(Tt,St%2?it:ft,0,2.23+St*.33,0,1.98-St*.46,2.34-St*.46,.53,12);b(Tt,L,0,3.99,0,.13);for(let St=0;St<32;St++)b(Tt,L,2.2*Ot(St*Bn/32),1.99,2.2*he(St*Bn/32),.068);C(Tt)}Us.forEach(R=>q(...R));let Q=f(g,-6,0,-4.65);for(let R=0;R<8;R++){let tt=f(Q,-2.73+R*.78,1.43,0);tt.rotation.z=.18*Ot(R*3),M(tt,x,0,0,0,.57,.66,.06),M(tt,p(["#fba993","#e971ac","#a989d4"]),0,.05,.05,.48,.44,.02)}T(Q,I,[-3.15,1.8,0],[3.15,1.8,0],.025);for(let R of[-3.15,3.15])v(Q,I,R,.89,0,.05,.05,1.8);for(let R of[-1.3,1.3])v(g,x,R,1.34,-10.5,.09,.09,2.7);u(g,new us(1.3,.09,6,36,Math.PI),w,0,2.65,-10.5),M(g,"#dc4d78",0,1,-10.5,1.12,.7,.6),M(g,x,0,1,-10.5+.32,.73,.43,.02),v(g,I,0,.38,-10.5,.08,.08,.78);for(let R=0;R<9;R++){let tt=4.45+he(R*Bn/9)*1.15,$=5.15+Ot(R*Bn/9)*1.15;v(g,L,tt,.18,$,.07,.07,.35)}M(g,"#ed5272",4.45,.4,5.15,1,.74,1),M(g,B,4.45,.4,5.15,.17,.8,1.02),M(g,B,4.45,.4,5.15,1.02,.8,.17);for(let R of[-1,1])E(g,L,4.45+R*.17,.9,5.15,.17,.042);for(let R=0;R<92;R++){let tt=m()*Bn,$=20.5+.7+m()*11.8,ct=$*he(tt),ft=$*Ot(tt);if(!(Math.abs(ct)<2.3||ct<-11&&Math.abs(ft-2)<4.9)){for(let it=0;it<5;it++){let pt=Bn*it/5;b(g,w,ct+.14*he(pt),-.32,ft+.14*Ot(pt),.116,.11,.116)}b(g,L,ct,-.2,ft,.09)}}C(g);let rt=Ud({scene:o,group:f,ball:b,cyl:v,beam:T,bake:C,lights:N}),gt=f(o,8.5,4.72,-2.6),yt=f(gt),mt=[],Ht=[],_t=[],ot=8,P=Bn/ot,ne="#ec4e8b",Bt="#ffbc59",kt="!#fff5c9",Ct=f(o,8.5,0,-.12);for(let R=0;R<3;R++)M(Ct,I,0,.045+R*.09,.36-R*.25,2.7-R*.17,.09,1.41-R*.18),M(Ct,L,0,.078+R*.09,1.061-R*.34,2.72-R*.17,.026,.028);for(let R of[-1,1]){for(let tt of[-1,1])T(gt,x,[0,0,R*.42],[tt*2,-4.68,R*.42],.12);E(yt,w,0,0,R*.36,3.66,.055),E(yt,L,0,0,R*.36,3.31,.03),Yt(R)}function Yt(R){v(Ct,Bt,1.15*R,.205,.36,.046,.068,.41),b(Ct,kt,1.15*R,.45,.36,.08)}C(Ct);for(let R=0;R<ot;R++){let tt=R*P,$=3.62*Ot(tt),ct=-3.62*he(tt);for(let St of[-1,1])T(yt,x,[0,0,St*.36],[$,ct,St*.36],.035);T(yt,Bt,[$,ct,-.42],[$,ct,.76],.075);let ft=f(gt,$,ct,1.29),it=f(ft),pt=R%2?"#9450bf":ne;mt.push(ft),M(it,pt,0,-.822,0,1.83,.143,1.34),M(it,Bt,0,-.766,0,1.86,.046,1.37),M(it,"#61385e",0,-.725,0,1.77,.045,1.22),M(it,pt,0,-.565,-.29,1.65,.29,.64),M(it,"#ffb1a3",0,-.41,-.28,1.62,.12,.69),M(it,pt,0,-.225,-.58,1.75,.87,.163);for(let St of[-1,1]){M(it,pt,St*.86,-.44,0,.116,.65,1.22),M(it,Bt,St*.86,-.102,0,.13,.04,1.25);for(let At of[-.54,.43])v(it,Bt,St*.851,.433,At,.03,.035,1.16),b(it,kt,St*.851,-.074,At,.061)}v(it,pt,0,1.067,0,.51,1.075,.23,16).scale.z*=.81,v(it,L,0,.954,0,1.08,1.08,.04,16).scale.z*=.81,b(it,Bt,0,1.189,0,.129,.09,.129);for(let St=0;St<13;St++)b(it,kt,1.005*he(St*Math.PI/12),.913,.819*Ot(St*Math.PI/12),.041);for(let St=-4;St<=4;St++)b(it,L,St*.197,-.832,.682,.026);C(it);let Tt=f(ft,0,-.685,.58);for(let St of[-1,1])v(Tt,Bt,.79*St,.235,0,.024,.024,.47);T(Tt,Bt,[-.79,.468,0],[.79,.468,0],.024);for(let St of[-1,1])b(Tt,w,St*.04,.468,0,.061,.099,.045).rotation.z=-.62*St;Ht.push(Tt)}for(let R=0;R<72;R++){let tt=R*Bn/72;b(yt,L,3.66*Ot(tt),3.66*he(tt),.44,.056),R%3===0&&_t.push(b(yt,kt,3.66*Ot(tt),3.66*he(tt),.48,.079))}_t.forEach(R=>yt.remove(R)),C(yt),yt.add(..._t);function Et(R,tt,$,ct,ft){let it=f(R,tt,$,ct);for(let pt of[-1,1])b(it,w,.18*pt,0,0,.25,.43,.21).rotation.z=-pt*.65;return it.scale.setScalar(ft),it}let A=Rh({scene:o,group:f,box:M,ball:b,cyl:v,beam:T,ring:E,bake:C,lights:N,heart:Et}),y=Et(gt,0,0,.76,1.7),W=Et(o,0,0,0,.1);W.visible=!1;let K=Array.from({length:6},()=>Et(o,0,0,0,.1)),Y=f(o,-29.8535,0,3.386);Y.scale.setScalar(1.65);let nt=Math.asin((.439-.085/1.65)/1.17),lt=f(Y);v(lt,x,0,-.12,0,1.65,1.13,.97,24).scale.z*=2.2,v(lt,"#224880",0,-.115,0,1.453,1.405,.093,24).scale.z*=2.2,M(lt,x,0,.31,0,2.78,.18,4.1);for(let R=0;R<16;R++)M(lt,R%2?"#b77755":"#bb825c",0,.416,-1.93+R*.258,2.7,.04,.247);M(lt,x,0,.824,1.21,2.08,.75,1.29),M(lt,"#345080",0,1.32,1.21,1.97,.45,1.254),M(lt,x,0,1.599,1.21,2.24,.16,1.55),v(lt,x,0,2,1.46,.026,.042,.84),b(lt,L,0,2.45,1.46,.094);for(let R of[-1,1]){for(let tt of[-2,.28,1.14,2])v(lt,B,R*1.31,.777,tt,.029,.032,.7);if(T(lt,L,[1.31*R,1.12,.28],[1.31*R,1.12,2],.032),R<0)for(let tt of[-1,1]){let $=-.84+tt*.79;T(lt,L,[-1.31,1.12,$],[-1.31,1.12,tt<0?-2:.28],.032),v(lt,B,-1.31,.777,$,.029,.032,.7),b(lt,L,-1.31,1.14,$,.055)}for(let tt of[.83,1.62])M(lt,x,R*1.019,1.34,tt,.065,.43,.049);E(lt,"#ff6554",R*1.048,.862,1.22,.229,.055).rotation.y=Math.PI/2}for(let R of[-1,0,1])M(lt,x,R*.88,1.31,.578,.066,.53,.055);T(lt,L,[-1.31,1.12,-2],[1.31,1.12,-2],.032),N(lt,[-1.06,1.704,.48],[1.06,1.704,.48],.172,9);for(let R of[-1,1]){for(let tt of[-1.35,-.74,-.13]){let $=R*1.57*Math.sqrt(1-(tt/3.51)**2),ct=f(lt,$,.242,tt);ct.rotation.y=R*Math.PI/2-Math.atan2(tt*.21,Math.abs($))*R,ct.rotation.x=-.06,b(ct,"#203961",0,0,.028,.105,.09,.054),E(ct,Bt,0,0,.056,.095,.014)}T(lt,Bt,[R*1.29,.455,-1.92],[R*1.29,.455,.38],.017)}M(lt,I,0,.49,2.39,1.65,.23,.49),M(lt,"#f3c3a5",0,.65,2.39,1.71,.11,.52),M(lt,"#fff1d5",0,.77,2.62,1.76,.39,.122);for(let R=-2;R<=2;R++)M(lt,"#de9e7c",R*.311,.655,2.38,.021,.113,.503);let vt=-.948,Mt=-.84,oe=.439+.36/1.65;M(lt,I,-1.09,.52,Mt,.43,.18,1.55),M(lt,"#cd4978",-1.28,.645,Mt,.105,.427,1.59),M(lt,L,-1.336,.853,Mt,.023,.027,1.58);for(let R of[-1,1])M(lt,"#ffb5bf",-1.073,oe-.052,Mt+R*.353,.403,.104,.697),M(lt,"#f984a0",-1.2,.747,Mt+R*.353,.09,.219,.697),M(lt,"#cb5375",-1.052,.647,Mt+R*.747,.493,.408,.104),M(lt,"#ffbdc3",-1.052,.854,Mt+R*.747,.503,.065,.117);N(lt,[-1.35,.838,Mt-.74],[-1.35,.838,Mt+.74],.103,11,.54),C(lt);let xt=f(Y,1.32,.439,-.84);M(xt,I,.55,-.04,0,1.21,.077,1.99);for(let R=0;R<7;R++)M(xt,B,.11+R*.153,.005,0,.038,.018,1.97);let Lt=f(Y,1.31,1.12,-2);T(Lt,L,[0,0,0],[0,0,2.28],.033);let Wt=Array.from({length:24},(R,tt)=>b(Y,tt%2?"!#90ffff":"!#c8faff",0,0,0,.12)),Zt=f(Y,0,2.31,1.46);M(Zt,"#f25888",0,0,.253,.024,.27,.506);function Ut(){let R=Math.max(1,.64/l.aspect);return Oe(-29.8535+2.65-6.15*R,6.1,2-5.56*R)}function ae(){let R=X(jt,.08,2.25),tt=X(jt,2.12,3.04),$=X(jt,2.92,3.72),ct=X(jt,2.35,4.9),ft=Math.max(0,jt-2.42),it=.114*ft*X(ft,0,2.6),pt=29.8535+(20.5+17+6*(.5-.5*he(it))**5+-29.8535)*X(ft,0,5.5);Y.position.set(-pt*he(it),.059*Ot(ve*1.97)*ct,3.386-pt*Ot(it)),Y.rotation.set(.023*Ot(1.8*ve)*ct,-it+.34*Ot(Math.PI*X(ft,0,4.9)),.029*Ot(1.4*ve)*ct,"YXZ"),Zt.rotation.y=.29*Ot(7*ve),xt.rotation.z=-nt-.95*X(jt,1.95,2.44),xt.visible=jt<2.4,Lt.scale.z=.001+.999*X(jt,1.83,2.42);let Tt=(-25.91+1.57- -29.8535)/1.65*(1-R)-.54*R+(vt+.54)*X(jt,2.89,3.68),St=Yn.clamp(.439-(Tt-1.32)*Math.tan(nt),.085/1.65,.439),At=1-X(jt,1.86,2.25)+.29*Ot(tt*Math.PI),Ae=$*(oe-.439-.365/1.65);Ft.position.set(Tt,St+Ae+Math.abs(Ot(mn))*.039*At/1.65,Mt),Ft.rotation.y=Math.PI*(.5-tt),ut($,At,7.6);for(let{head:Nt,sign:se,top:qe}of ue){let De=(.5+.5*he((jt-9)*.67))**7;Nt.rotation.y+=se*.43*$*De,Nt.rotation.x+=$*(.3-.16*De),Nt.rotation.z+=se*$*.056,qe.rotation.x-=$*.076}for(let Nt=0;Nt<Wt.length;Nt++){let se=(ft*.53+(Nt>>1)/12)%1,qe=Nt%2?1:-1,De=ct*Math.sin(se*Math.PI);Wt[Nt].position.set(qe*(1.24+se*.92),(-.308-Y.position.y)/1.65,.46+se*5.3),Wt[Nt].scale.set(.18*De,.042*De,.53*De)}let Ce=(k?7.35:3.24)*Math.max(1,.44/l.aspect),ee=k?2.78:1.79,ze=X(jt,1.55,4.72),Te=Oe(-29.8535+2.65,1.21,2),Xt=Y.localToWorld(Oe(vt,ee+.024*Ce,Mt)),re=Y.localToWorld(Oe(vt-Ce,ee,Mt+.16*Ot(.29*jt)));return re.lerp(Ut(),1-ze),re.z-=Math.sin(Math.PI*ze)*2.1,Xt.lerp(Te,1-ze),{aim:Xt,eye:re}}let Ft=f(o),ue=[];function F(R){let tt=R?1:-1,$=f(Ft,tt*.424,0,0),ct="#f1ac86",ft=R?"#ff7eaf":"#9d9ce6",it=R?"#602e3a":"#321e33",pt=f($,0,.48,0),Tt=f(pt,0,.75,0),St=[],At=[],Ae=[],Ce=f(pt);if(b(Ce,ft,0,.216,0,.282,.355,.224),R)v(Ce,ft,0,.065,0,.21,.347,.295,18);else{b(Ce,"#8581bd",0,.425,.1,.318,.155,.18);for(let Xt of[-1,1])v(Ce,x,Xt*.072,.274,-.21,.009,.009,.146)}C(Ce);for(let Xt of[-1,1]){let re=f(pt,Xt*.232,.332,0),Nt=f(re,0,-.19,0);b(re,ft,0,-.091,0,.1,.156,.098),b(Nt,ft,0,-.076,0,.086,.139,.086),b(Nt,ct,0,-.208,0,.081,.089,.081),St.push({arm:re,forearm:Nt,s:Xt});let se=f($,Xt*.125,.483,0),qe=f(se,0,-.233,0),De=R?ct:"#413454";b(se,R?ft:De,0,-.108,0,.11,.164,.112),b(qe,De,0,-.08,0,.087,.169,.088),b(qe,x,0,-.17,-.039,.109,.083,.16),b(qe,R?"#f18ab0":"#796ccd",0,-.215,-.05,.11,.036,.152),At.push({hip:se,knee:qe,s:Xt})}let ee=f(Tt),ze=f(Tt),Te=f(Tt);Te.visible=!1;for(let Xt of[-1,1]){let re=f(Te,Xt*.151,-.011,-.373);re.rotation.y=-Xt*.39;for(let Nt=0;Nt<6;Nt++){let se=qe=>[(qe-3)*.018,.021*(1-((qe-3)/3)**2),0];T(re,"#391c39",se(Nt),se(Nt+1),.0095)}}C(Te),b(ee,ct,0,.02,0,.402,.413,.395),b(ee,it,0,.145,.082,.44,.448,.423);for(let Xt of[-1,1]){let re=f(Tt,Xt*.151,-.011,-.359);b(re,"#271735",0,0,0,.04,.063,.028),b(re,"!#ffffff",-.012,.021,-.024,.014),Ae.push(re),b(ee,"#f77f87",Xt*.21,-.082,-.318,.064,.03,.02),b(ee,ct,Xt*.395,-.01,0,.072,.091,.065),b(ee,it,Xt*.149,.09,-.348,.06,.014,.013).rotation.z=Xt*.11,T(ze,"#8b3341",[0,-.131,-.371],[Xt*.046,-.108,-.375],.011),R&&b(ee,L,Xt*.403,-.077,-.041,.028)}for(let Xt=0;Xt<11;Xt++){let re=Bn*Xt/11;b(ee,it,.3*he(re),.332+Ot(3*re)*.041,.27*Ot(re),.175,.212,.162).rotation.z=-.46}if(R){for(let re=0;re<9;re++){let Nt=re*.37+.05,se=b(ee,it,.338*he(Nt),-.15,.33*Ot(Nt)+.05,.116,.494+.05*Ot(re),.139);se.rotation.z=.124*he(Nt)}for(let re of[-1,1])b(ee,"#ff6197",re*.14,.19,.49,.175,.145,.077).rotation.z=re*.31;b(ee,"#ffb3cd",0,.19,.546,.075);let Xt=f(ee,.32,.33,-.263);Xt.rotation.z=-.48;for(let re of[-1,1])b(Xt,"#ff508d",re*.081,0,0,.097,.088,.057).rotation.z=re*.24;b(Xt,"#ffc5ca",0,0,-.05,.052)}else for(let Xt=-2;Xt<3;Xt++)b(ee,it,Xt*.107,.264+.03*Xt,-.295,.11,.131,.112).rotation.z=.58;C(ee),ue.push({sign:tt,body:$,head:Tt,top:pt,arms:St,legs:At,eyes:Ae,smile:ze,lids:Te})}F(!1),F(!0);let wt=f(ue[0].head,0,-.113,-.393);b(wt,"#c74a65",0,.014,0,.043,.023,.032),b(wt,"#de6378",0,-.013,0,.039,.018,.029),wt.visible=!1;let X=(R,tt,$)=>Yn.smoothstep(R,tt,$);function ut(R,tt,$,ct=0){let ft=R*X($,2,2.9)*(1-X($,5.4,6.4));for(let{sign:it,body:pt,head:Tt,top:St,arms:At,legs:Ae,eyes:Ce}of ue){let ee=($+(it===1?0:5))%10,ze=(1-ct)*R*X(ee,.05,.5)*(1-X(ee,1.8,2.27));pt.position.x=it*(.424+.011*R),pt.position.y=it===1?.025*R:0,pt.scale.setScalar(it===1?.944:1),St.rotation.x=.028*Ot(ve*2.6+it)+.04*R,St.rotation.z=.017*Ot(2*ve+it)+.027*it*ft,Tt.rotation.y=it*(.06+.46*ft)+.052*Ot(1.53*ve+it),Tt.rotation.z=it*(.02+.095*ft)+.032*Ot(2.3*ve+it),Tt.rotation.x=.04*Ot(2*ve+it)-.072*R;let Te=(ve+it*.86)%3.64;Ce.forEach(Xt=>Xt.scale.y=1-.93*Math.max(0,1-Math.abs(Te-1.1)/.093));for(let{hip:Xt,knee:re,s:Nt}of Ae){let se=Ot(3.2*ve+it*1.8+Nt*.46);Xt.rotation.x=tt*Nt*Ot(mn)*.62*(1-R)+R*(1.43+.045*se),re.rotation.x=R*(-1.33+.27*se)-tt*.25*(1+he(mn)*Nt)*(1-R)}for(let{arm:Xt,forearm:re,s:Nt}of At){let se=Nt===it;Xt.rotation.z=Nt*(se?.18+ze*1.53:.52),re.rotation.z=se?Nt*ze*(1.06+.39*Ot(11*ve)):0,Xt.rotation.x=(se?-.4*tt*Ot(mn)*Nt:0)+R*(se?.35:.32),re.rotation.x=.08+R*(se?.63:.55)}}}let Dt=Fs.map(([R,tt,$,ct,ft],it)=>{let pt=f(o,R,.045,tt),Tt=f(pt),St=f(Tt,0,.977,0),At=f(St),Ae=["#edb48e","#a9674a","#ce8a65"][it%3],Ce=[];b(Tt,$,0,.535,0,.237,.294,.194),v(Tt,$,0,.449,0,.193,.237,.19);for(let Te of[-1,1]){v(pt,D,Te*.1,.208,0,.071,.075,.294),b(pt,x,Te*.1,.073,.024,.094,.068,.129);let Xt=f(Tt,Te*.196,.687,0);b(Xt,$,0,-.129,0,.081,.172,.082),b(Xt,Ae,0,-.291,0,.069,.078,.071),Ce.push(Xt)}b(At,Ae,0,0,0,.327,.315,.322),b(At,ct,0,.094,-.059,.35,.317,.322);for(let Te=0;Te<6;Te++){let Xt=Te*Math.PI/3;b(At,ct,.214*he(Xt),.229+.043*he(Xt+it),.19*Ot(Xt),.145,.153,.142)}for(let Te of[-1,1])b(At,D,Te*.117,-.027,.297,.028,.047,.021),b(At,"!#ffffff",Te*.117-.006,-.013,.317,.008),b(At,"#f47989",Te*.166,-.08,.264,.042,.021,.013),T(At,"#852e40",[0,-.108,.302],[Te*.033,-.09,.309],.01),it%2&&b(At,ct,Te*.289,.218,-.052,.119);it%2===0?(v(At,$,0,.243,0,.264,.354,.113),b(At,$,0,.195,.28,.249,.029,.162)):b(At,L,-.245,.189,.216,.069),C(At);let ee;ft==="balloon"&&(ee=f(Tt,.515,.88,0),T(ee,kt,[0,0,0],[0,.948,0],.008),b(ee,it===1?"#ff4985":"#908bff",0,1.18,0,.239,.307,.244),b(ee,kt,-.096,1.288,.196,.042,.061,.025),v(ee,ne,0,.884,0,.014,.06,.069));let ze=b(pt,"#414358",0,.003,0,.348,.012,.215);return{base:pt,torso:Tt,head:St,sleeves:Ce,balloon:ee,act:ft,x:R,z:tt}});function Rt(){Dt.forEach(({base:R,torso:tt,head:$,sleeves:ct,balloon:ft,act:it,x:pt,z:Tt},St)=>{let At=ve*2.8+St*1.7,Ae=Math.hypot(qt.x-pt,qt.z-Tt),Ce=!le&&Ae<4.35,ee=Ce?Math.atan2(qt.x-pt,qt.z-Tt):Math.atan2(-pt*.39,5-Tt);R.rotation.y+=.1*Math.atan2(Ot(ee-R.rotation.y),he(ee-R.rotation.y)),$.rotation.y=.18*Ot(At*.58),$.rotation.z=.08*he(At*.76),tt.position.y=.013+.016*Ot(At),tt.rotation.z=.026*Ot(At),ct[0].rotation.z=-.31,ct[1].rotation.z=.31,ft&&(ft.rotation.z=Ot(At*.59)*.113,ct[1].rotation.z=1.96),it==="dance"&&(tt.rotation.z=.127*he(At*1.45),tt.position.y=.09*Math.abs(Ot(At*1.45)),ct[1].rotation.z=1.63+.77*he(At*1.45),ct[0].rotation.z=-1.63+.77*he(At*1.45)),(Ce||it==="wave")&&(ct[0].rotation.z=-2.37+.41*he(At*2.35))})}let Kt=b(o,"#20183b",0,.053,0,.96,.009,.38);Kt.material=new Fn({color:3412272,transparent:!0,opacity:.35});let Ee=Th,Je=Ee.map(([R,tt])=>Et(o,R,1,tt,.71)),fe=new fo(16755841,13,7);o.add(fe);let qt=Oe(0,.05,27.5),We=0,ve=0,mn=0,tn=0,le="",jt=0,gn=0,zn=null,bi=Oe(0,1,10),ti={angle:0,arm:6},ur=Dd({scene:o,group:f,box:M,ball:b,cyl:v,beam:T,ring:E,heart:Et,bake:C,actors:ue,people:Ft,animateActors:ut,cam:l}),Si=Nd({scene:o,group:f,ball:b,beam:T,cyl:v,bake:C,actors:ue,people:Ft,shadow:Kt,cam:l}),Is=!1,Lo=Oe(),Do=0,Ls=!1,Yi=0,Ds=0,S=0,k=!1;function j(){r.setAttribute("aria-label","Island bridge with a welcome sign reading cutie poooo"),ur.reset(),l.fov=l.aspect<1?66:57,l.updateProjectionMatrix(),Si.reset(),o.add(Ft),Ft.scale.setScalar(1),Ft.rotation.set(0,0,0),Ft.position.copy(qt),Ht.forEach(R=>R.rotation.x=0),K.forEach(R=>R.visible=!1),ge()}function et(){Is=!1,ti.angle=0,ti.arm=6,qt.set(0,.05,27.5),gn=0,We=0,l.position.set(0,2.61,27.5+4.45),bi.set(0,1.12,19.75+4.05),le="",j()}function H(){ti.angle=gn=We=le==="boat"?-Math.PI/2:0,ti.arm=6,le==="ride"&&qt.set(8.5,.05,1.55),le==="dance"&&qt.set(xe.exitX,.05,xe.exitZ),le==="boat"&&qt.set(-25.91+2.13,.087,2),le="",j(),Y.position.set(-29.8535,0,3.386),Y.rotation.set(0,0,0),Lt.scale.z=.001,xt.visible=!0,xt.rotation.z=-nt,Wt.forEach(R=>R.visible=!1),l.position.copy(qt).add(Oe(5.2*Ot(gn),3,5.2*he(gn))),bi.copy(qt).add(Oe(-Ot(gn),.8,-he(gn)))}function bt(R){R&&(qt.set(0,.05,19.75-.42),H(),l.position.set(0,3.75,19.75+4.52),bi.set(0,1.2,19.75-2.22)),Lo.copy(qt),Do=Math.atan2(Ot(We),he(We)),Is=!0,Ls=!1,le="balloon",jt=0,zn=null,qt.set(Vn[0],.05,Vn[1])}function It(R){le=R,jt=0,k=!1,r.setAttribute("aria-label",R==="boat"?"Moonlight cruise with a seat for two overlooking the island":"Island adventure"),R==="boat"&&(Y.add(Ft),Ft.scale.setScalar(1/1.65),mn=0,Wt.forEach(tt=>tt.visible=!0),l.position.copy(Ut()),bi.set(-29.8535+2.65,1.21,2)),R==="ride"&&(Ds=tn,S=Math.round(tn/P)*P,Yi=(-Math.round(tn/P)%ot+ot)%ot,mt[Yi].add(Ft),mn=0)}function zt(){let R=X(jt,.1,1.08);Ft.rotation.y=-Math.PI/2,Ft.position.set(Ne.x-Ne.depth+.42*(1-R),.05-.041*R,Ne.z),ut(R,0,7.62);for(let{head:it,sign:pt}of ue)it.rotation.y+=pt*.41*R*(.5+.5*he(.73*jt))**6,it.rotation.z+=pt*.087*R,it.rotation.x=.13*R+.024*Ot(ve*1.45);let{distance:tt,fov:$,offset:ct,height:ft}=No(l.aspect);return l.fov=$,l.updateProjectionMatrix(),l.projectionMatrix.elements[9]=ct,l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),{eye:Oe(Ne.x-tt,ft,Ne.z),aim:Oe(Ne.x,ft,Ne.z)}}function Vt(R){let[tt,$]=Eh[R];qt.set(tt,.05,$),H()}function te(){return k=!k,k}let Qt=.266;function Jt(R){let tt=le==="ride";tt?jt<.6?tn=Ds+(S-Ds)*X(jt,0,.6):tn+=R*Qt*X(jt,2.32,3.82):tn+=R*.131,yt.rotation.z=tn,mt.forEach(($,ct)=>{let ft=ct*P+tn;$.position.set(3.62*Ot(ft),-3.62*he(ft),1.29);let it=tt&&ct===Yi?X(jt,2.31,3.91):1;$.rotation.z=it*(.033*Ot(ve*1.92+ct)+.029*Ot(ft)),$.rotation.x=.012*he(ve*1.37+ct)*it,Ht[ct].rotation.x=tt&&ct===Yi?1.48*(1-X(jt,1.9,2.33)):0}),y.scale.setScalar(1.68+.1*Math.sin(3.15*ve)),_t.forEach(($,ct)=>$.scale.setScalar(.061+.042*(.5+.5*he(ve*5-ct*1.0472))))}function ge(){W.visible=wt.visible=!1;for(let{smile:R,lids:tt,eyes:$}of ue){R.visible=!0,tt.visible=!1;for(let ct of $)ct.visible=!0}}function we(){let R=tn+Yi*P;return Math.atan2(-Ot(R),-he(R))/Qt}let Xe=new yn().setFromEuler(new Tn(0,-1.47,.25,"ZXY")),ke=new yn().setFromEuler(new Tn(-.075,.235,.15));function ye(R,tt,$){let ct=X(tt,-1.66,-.58)*(1-X(tt,.67,1.77)),ft=X(tt,-1.09,-.52)*(1-X(tt,.73,1.24)),it=Yn.lerp;for(let{sign:Tt,head:St,top:At,eyes:Ae,lids:Ce}of ue){let ee=Tt<0;At.rotation.x=it(At.rotation.x,ee?-.18:.064,ct),At.rotation.z=it(At.rotation.z,ee?-.226:-.009,ct),St.rotation.y=it(St.rotation.y,ee?-.63:.48,$),St.quaternion.slerp(ee?Xe:ke,ct),Ce.visible=ft>.8;for(let ze of Ae)ze.visible=!Ce.visible,ze.scale.y*=1-ft}wt.visible=ft>.12,wt.scale.setScalar(ft),ue[0].smile.visible=!wt.visible;let pt=(tt+.55)/2.12;W.visible=pt>0&&pt<1,W.visible&&(W.position.copy(R).add(Oe(-.114+.044*Ot(6*pt),.615+.51*pt,.93)),W.rotation.z=.14*Ot(8*pt),W.scale.setScalar(.28*X(pt,0,.19)*(1-X(pt,.64,1))))}function $t(){let R=mt[Yi],tt=gt.position.clone().add(R.position),$=X(jt,.5,1.57),ct=X(jt,1.43,2.13),ft=X(jt,1.06,1.76),it=1-X(jt,1.32,1.61),pt=1-.16*$,Tt=.125*Ot(Math.PI*$),St=(gt.position.x-tt.x)*(1-$),At=(.064-tt.y)*(1-$)+-.7*$+Tt-.048*ct;Ft.scale.setScalar(pt),Ft.position.set(St,At,2.55-2.61*$+.008*Ot(ve*2)*ct),Ft.rotation.y=Math.PI*ft;let Ae=Math.max(0,jt-2)%10,Ce=we(),ee=1-X(Math.abs(Ce),1.52,2.52);ut(ct,it,Ae,ee),ye(tt,Ce,ee);let ze=tt.clone().add(Oe(0,.085+.085*ee,0)),Te=X(jt,.28,2.48);ze.lerp(Oe(8.5,1.03,.28),1-Te);let Xt=.27*Ot(jt*.56)+.28*(1-Te),re=2.82+.23*he(jt*.64),Nt=Math.min(l.aspect,1);re=Yn.lerp(Math.max(re,1.97/Nt),Math.max(2.16,1.57/Nt),ee),Xt=Yn.lerp(Xt,-.23,ee),re=Math.max(4.3,2.7/Nt)*(1-Te)+re*Te;let qe=ze.clone().add(Oe(Ot(Xt)*re,.21+.165*Ot(jt*.53)+1.01*(1-Te),he(Xt)*re));return k&&(ze.copy(gt.position).add(Oe(0,.12,1.29)),qe=ze.clone().add(Oe(-.76+.45*Ot(jt*.32),Math.max(7.95,7.5/Nt-4),Math.max(12.55,8.58/Nt)))),K.forEach((De,ln)=>{let en=(jt-2.17-ln*.55)%3.3/3.3;if(De.visible=jt>2.17+ln*.55&&en>0,!De.visible)return;let Ji=ln%2?1:-1;De.position.copy(tt).add(Oe(Ji*(.72+.48*en+.13*Ot(en*5+ln)),.18+en*1.33,.78)),De.scale.setScalar(.18*Ot(en*Math.PI)),De.rotation.z=.19*Ot(4*en+ln)}),{aim:ze,eye:qe}}let Ve=a.domElement,be,Mn;Ve.onpointerup=R=>{if(le||Math.hypot(R.clientX-be,R.clientY-Mn)>7)return;let tt=new mo;tt.setFromCamera(new _e(2*R.clientX/innerWidth-1,1-2*R.clientY/innerHeight),l),tt.intersectObject(Si.root,!0).length||tt.intersectObject(Si.balloon,!0).length?n():tt.intersectObject(lt,!0).length&&e()},Ve.onpointerdown=R=>{be=R.clientX,Mn=R.clientY,zn=R.clientX,Ve.setPointerCapture(R.pointerId)},Ve.onpointermove=R=>{zn!==null&&!le&&(gn-=(R.clientX-zn)*.006,zn=R.clientX)},Ve.onlostpointercapture=()=>zn=null;function Zi(R,tt,$,ct,ft=0){ur.lights(le==="dance"?ft:ve,le==="dance"),ve+=R,jt+=R,Jt(R),A(ve),le&&(mn+=R*10),Rt(),dt.material.uniforms.time.value=ve,z.material.uniforms.moonDrop.value=le==="boat"?.142*X(jt,1.5,4.25):0;let it=-1,pt,Tt,St=-1,At=-1,Ae=0,Ce=null,ee=qt.z,ze=le==="balloon";if(ze||Si.update(ve,null),le)if(ze){ut(0,jt<1.06?Math.sin(Math.PI*jt/1.06):0,0);let Nt=Si.update(ve,jt,Lo,Do);pt=Nt.aim,Tt=Nt.eye}else if(le==="dance"){let Nt=ur.pose(ft,k);Tt=Nt.eye,pt=Nt.aim}else if(le==="cinema"){let Nt=zt();Tt=Nt.eye,pt=Nt.aim}else if(le==="ride"){let Nt=$t();pt=Nt.aim,Tt=Nt.eye}else{let Nt=ae();pt=Nt.aim,Tt=Nt.eye}else{let Nt=Math.hypot(tt,$);if(Nt>.04){let De=tt*he(gn)+$*Ot(gn),ln=$*he(gn)-tt*Ot(gn);Ae=R*(qt.z>19.75?3.64:4.35)/Math.max(1,Nt),Ah(qt,De*Ae,ln*Ae)||(Ae=0);let en=Math.atan2(-De,-ln);We+=Math.atan2(Ot(en-We),he(en-We))*Math.min(R*13,1),mn+=R*11}it=Ch(qt.x,qt.z),qt.y=qt.x<-19.35?.087:.05,Ft.position.copy(qt),Ft.rotation.y=We;let se=Fd(ti,qt,gn,l.aspect,R);Tt=qt.clone().add(Oe(se.dx,se.height,se.dz)),pt=qt.clone().add(Oe(se.leadX,se.aimY,se.leadZ)),Kt.position.set(qt.x,qt.y+.005,qt.z);let qe=Uo;t.forEach(([,,De,ln],en)=>{if(en===6)return;let Ji=Math.hypot(qt.x-De,qt.z-ln);Ji<qe&&(qe=Ji,St=en)}),Ee.forEach(([De,ln],en)=>{!ct.includes(en)&&Math.hypot(qt.x-De,qt.z-ln)<1.22&&(At=en)})}le||(ut(0,Ae?1:0,0),Ft.position.y+=Ae?Math.abs(Ot(mn))*.042:Ot(ve*2.45)*.009),Kt.rotation.y=Ft.rotation.y,Kt.visible=!le||ze,Je.forEach((Nt,se)=>{Nt.visible=!ct.includes(se),Nt.position.y=1.31+.14*Ot(ve*2+se),Nt.rotation.y=Ot(ve*1.46)}),Ft.getWorldPosition(fe.position),fe.position.add(Oe(1,2.9,1.3));let Te=le==="cinema"?1:le?1-Math.exp(-R*(le==="ride"?10:6.9)):1;if(l.position.lerp(Tt,Te),bi.lerp(pt,Te),l.lookAt(bi),z.position.copy(l.position),a.render(o,l),ze&&!Ls&&jt>=Ss){Ls=!0;let Nt=Si.balloon.position.clone().project(l);Ce={x:(Nt.x+1)/2,y:(1-Nt.y)/2}}let Xt=le?null:rt(l),re=le?[]:[...t.map(([,,Nt,se],qe)=>[Nt,se,[4,2.35,2.42,3.3,1.71,2.27,2.36][qe]]),...Ee.map(([Nt,se])=>[Nt,se,1.92])].map(([Nt,se,qe],De)=>{let ln=Oe(Nt,qe,se).project(l),en=ln.z<1&&ln.z>0&&De!==St&&(De<t.length||Math.hypot(qt.x-Nt,qt.z-se)<6),Ji=(ln.x+1)*innerWidth/2,Fl=(1-ln.y)*innerHeight/2;De===6&&Math.hypot(qt.x-Nt,qt.z-se)<Uo&&(en=!1);let xh=De<t.length?96:25;return Xt&&Ji>Xt.left-xh&&Ji<Xt.right+xh&&Fl>Xt.top-12&&Fl<Xt.bottom+53&&(en=!1),[Ji,Fl,en]});return{near:St,points:re,heart:At,autoBoard:it,popAt:Ce,cruiseTime:le==="boat"?jt:0,approach:!le&&!Is&&wh(ee,qt.z),nearBunny:!le&&Math.hypot(qt.x-wi[0],qt.z-wi[1])<Uo}}return et(),{update:Zi,resize:c,stop:H,home:et,startDelivery:bt,ride:It,visit:Vt,cameraView:te,twirl:ur.twirl}}var Gt=i=>document.querySelector(i),Kn=i=>Os[i]||"",yi=JSON.parse(Gt("#custom").textContent),Lr=yi?.art||{boat:"boat.webp",ride:"ride.webp",beach:"beach.webp",island:"island.webp"},Rn=i=>String(i).replace(/[&<>"']/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&#39;"})[t]),Wd=(i,t)=>{try{return JSON.parse(localStorage.getItem("olu27"+i))??t}catch{return t}},Xd=(i,t)=>{try{return localStorage.setItem("olu27"+i,JSON.stringify(t)),!0}catch{return!1}},ch=`Mera kuchu puchu \u2764\uFE0F
I love you so much, mera pyara baccha.

Thank you so much for making this year so special for me, mera kuchu puchu.
Thank you for coming into my life and brightening it, mera pyara baccha.

Aap aaye toh laga jaise zindagi ko apni muskaan mil gayi \u2728
Meri har subah ka pehla khayal aur har raat ki aakhri dua aap ho.

Aapke saath toh normal sa din bhi festival jaisa lagta hai.
Aapse baat karke saari thakaan gayab ho jaati hai, aur aapki ek smile se mera din ban jaata hai \u{1F970}

Is saal ne mujhe bahut kuch diya, par sabse khoobsurat tohfa aap ho.
Naya saal aa raha hai, aur meri bas ek hi wish hai: Main hamesha aapke saath rahun, poori life \u2764\uFE0F

Happy New Year, mere pyare bacche \u2764\uFE0F\u2728`,Me=yi?.settings||Wd("personal",{from:"",to:"",message:ch,pics:[],pin:""});if(!yi){let i=/^\s*(?:Dear love,\s*)?Of all the places we could be when the clock strikes twelve, my favourite is right beside you\.\s+Here[’']s to more late-night talks, silly photos and little adventures together\. Happy New Year, my love!\s*/;Me.message=Me.message.replace(i,"")||ch,!Me.letterUpdated&&!Me.message.includes("Mera kuchu puchu \u2764\uFE0F")&&(Me.message+=`

`+ch)}var Wi=yi?[]:Wd("hearts",[]),je="intro",Ue,an=!0,dh=!1,Hi=0,fh,ph,hh,Ur,Co,Un={},Dr=[0,0],Il=!!Me.pin,zd=!0,_i=Gt("dialog"),qd=Gt("#panel"),Xi=new Audio(yi?.music||"music.mp3"),jn=new Audio(yi?.dance||"dance.mp3");jn.loop=!0;jn.volume=.72;var Ll=0,xi=!1,uh=0;function mh(){jn.muted=an,jn.play().catch(()=>{je==="dance"&&!xi&&(an=!0,vi(),Ps("Tap the speaker to play the song."))})}function Yd(){xi=!xi,xi?jn.pause():mh();let i=Gt("[data-do=pauseDance]");i.innerHTML=Kn(xi?"Play":"Pause"),i.title=xi?"Resume dance":"Pause dance",i.setAttribute("aria-label",i.title)}function N1(){xi&&Yd(),Ue?.twirl(Ll)}Xi.loop=!0;Xi.volume=.47;var Gi=[["Ferris wheel","FerrisWheel",8.5,.34],["Moonlight cruise","Ship",-25.91+1.02,2],["Photo album","Images",-6,-4.65],["Love letter","Mail",0,-10.5],["New Year\u2019s Eve","PartyPopper",4.45,5.15],["Beach cinema","Film",Ne.entry,Ne.z],["Dance studio","Music2",xe.x,xe.entry]],Dl=["You make even an ordinary walk feel like a date.","I\u2019d choose one more hour with you over another trip around the world.","The little moments with you are the ones I keep replaying."];function Be(i,t,e="",n="",r=""){return'<button type="button" data-do="'+i+'" class="'+n+'" '+(r?'title="'+Rn(r)+'" aria-label="'+Rn(r)+'"':"")+">"+Kn(t)+e+"</button>"}var kn=(i,t,e)=>Be(i,t,"","round",e);function Mi(i,t){qd.innerHTML=kn("close","X","Close")+"<h2>"+Rn(i)+"</h2>"+t,_i.open||_i.showModal(),_i.scrollTop=0,Un={},Io()}function qi(){_i.close(),clearInterval(fh)}_i.addEventListener("close",()=>clearInterval(fh));_i.onclick=i=>{i.target===_i&&i.clientX!==0&&qi()};function Ps(i){Gt("#flash").textContent=i,Gt("#flash").style.opacity=1,clearTimeout(hh),hh=setTimeout(()=>Gt("#flash").style.opacity=0,3e3)}function vi(){Gt("#left").innerHTML=je==="intro"?yi?Be("help","CircleHelp","How to play"):"":kn("home","House","Home")+(je==="play"?Be("hearts","Heart",Wi.length+" / 3","","Hidden hearts"):""),Gt("#right").innerHTML=kn("music",an?"VolumeX":"Volume2",an?"Play music":"Mute music")+(document.fullscreenEnabled?kn("full",document.fullscreenElement?"Minimize":"Maximize",document.fullscreenElement?"Exit fullscreen":"Fullscreen"):""),Gt("#dedication").innerHTML=Me.from||Me.to?Rn(Me.from||"Me")+" "+Kn("Heart")+" "+Rn(Me.to||"You"):Kn("Heart")}async function Zd(){if(dh=!0,je==="dance"){an=!an,jn.muted=an,!an&&!xi&&jn.paused&&mh(),vi();return}if(!Xi.paused)Xi.pause(),an=!0;else try{await Xi.play(),an=!1}catch{an=!0,Ps("Tap the speaker to play music.")}vi()}function F1(){let i=[...Me.pics];Mi("Make it yours",'<form id="editor"><div class="row"><label>Your name<input name="from" maxlength="22" placeholder="Me" value="'+Rn(Me.from)+'"></label><label>Their name<input name="to" maxlength="22" placeholder="You" value="'+Rn(Me.to)+'"></label></div><label>Your love letter<textarea maxlength="2600" name="message" required>'+Rn(Me.message)+'</textarea></label><div class="stack"><div id="previewPics"></div><input hidden type="file" accept="image/*" multiple id="upload"><button type="button" data-do="add">'+Kn("ImagePlus")+'Add photos (up to 6)</button></div><div id="balloonPhoto"></div><label>Surprise PIN (optional)<input name="pin" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" placeholder="4 digits" value="'+Rn(Me.pin)+'"></label><p class="small">The PIN is a playful reveal, not encryption. Edits stay in this browser. A gift copy includes your photos, letter and any song saved at the beach cinema.</p><div class="error" role="status"></div><button class="primary">'+Kn("Check")+'Save changes</button><button type="submit" value="export">'+Kn("Download")+"Save & download gift</button></form>");let t=Gt("#editor"),e=Gt(".error"),n=Gt("#upload"),r=Oh(t,Me.balloonPhoto),s=()=>{Gt("#previewPics").innerHTML=i.map((a,o)=>'<button type="button" aria-label="Remove photo '+(o+1)+'" style="background-image:url('+a+')" data-rm="'+o+'">'+Kn("X")+"</button>").join(""),Gt("[data-do=add]").disabled=i.length>=6};s(),Gt("#previewPics").onclick=a=>{let o=a.target.closest("button");o&&(i.splice(+o.dataset.rm,1),s())},n.onchange=async()=>{let a=t.querySelectorAll("button");a.forEach(o=>o.disabled=!0),e.textContent="Preparing photos\u2026";try{for(let o of Array.from(n.files).slice(0,6-i.length)){let l=await createImageBitmap(o),c=document.createElement("canvas"),h=Math.min(1,960/Math.max(l.width,l.height));c.width=l.width*h,c.height=l.height*h,c.getContext("2d").drawImage(l,0,0,c.width,c.height),i.push(c.toDataURL("image/jpeg",.78)),l.close()}e.textContent=""}catch{e.textContent="Couldn\u2019t read a photo. Try a JPG or PNG."}finally{n.value="",a.forEach(o=>o.disabled=!1),s()}},t.onsubmit=async a=>{a.preventDefault();let o=new FormData(t);Me={pics:i,letterUpdated:!0,balloonPhoto:r(),...Object.fromEntries(["from","to","message","pin"].map(c=>[c,o.get(c).trim()]))};let l=Xd("personal",Me);if(Il=!!Me.pin,Hi=0,vi(),a.submitter?.value==="export"){e.textContent="Preparing your gift\u2026",a.submitter.disabled=!0;try{await O1()}catch{e.textContent="Download failed. Check your connection and try again.";return}finally{a.submitter.disabled=!1}}if(!l){e.textContent="Browser storage is full. Your edits will last until you reload. Download a gift to keep them.";return}qi(),Ps(a.submitter?.value==="export"?"Gift ready \u2022 Open the HTML file in a browser":"Saved on this device")}}async function O1(){let i=async d=>{let u=await fetch(d);if(!u.ok)throw Error();return u},t=async d=>{let u=await(await i(d)).blob();return new Promise((b,M)=>{let v=new FileReader;v.onload=()=>b(v.result),v.onerror=M,v.readAsDataURL(u)})},e=async d=>(await i(d)).text(),[n,r,s,a,o,l]=await Promise.all([e("index.html"),e("style.css"),e("app.js"),t("music.mp3"),Promise.all(["island.webp","portrait.webp","boat.webp","beach.webp","ride.webp","berkshire-swash.woff2","bold.woff2","plus-jakarta-sans.woff2"].map(t)),Promise.all(["icons","three","plus-jakarta-sans","berkshire-swash"].map(d=>e(d+"-LICENSE.txt")))]),[c,h,m,p,f]=o;["island.webp","portrait.webp","berkshire-swash.woff2","bold.woff2","plus-jakarta-sans.woff2"].forEach((d,u)=>r=r.replaceAll(d,o[[0,1,5,6,7][u]]));let g=JSON.stringify({settings:Me,feature:await t(Vl),movie:await Dh(),art:{boat:m,beach:p,ride:f,island:c},music:a,dance:await t("dance.mp3")}).replaceAll("<","\\u003c");n=n.replace('<link rel="stylesheet" href="style.css">',()=>"<style>"+r+"</style>").replace(">null<\/script>",()=>">"+g+"<\/script>").replace('<script src="app.js"><\/script>',()=>"<script>"+s.replace(/<\/script/gi,"<\\/script")+"<\/script><!--"+l.join(`
`).replaceAll("--","- -")+"-->");let _=document.createElement("a");_.href=URL.createObjectURL(new Blob([n],{type:"text/html;charset=utf-8"})),_.download="Our-Little-Universe.html",document.body.append(_),_.click(),_.remove(),setTimeout(()=>URL.revokeObjectURL(_.href),6e4)}function B1(){Mi("How to play",'<div class="stack"><p>Walk together with the joystick, arrow keys or WASD. Drag the scene to turn the camera. Tap a marker or open the map to visit a spot instantly.</p><p>Cross the bridge to meet the bunny with the pink balloon. Tap the bunny or choose A surprise for you on the map to see it again. Walk to the end of the pier to board the yacht or onto the steps for the Ferris wheel. Walk onto the dance floor to start dancing automatically. Tap Twirl for a spin. Tera Ban Jaunga plays on the beach cinema screen. Open Cinema menu for the slideshow, your music or the YouTube link to Mera Humsafar. Use the camera button on rides to switch views. Find three pink hearts to reveal their notes. The New Year celebration is ready whenever you are.</p>'+(yi?"":'<button type="button" data-do="edit">Personalize</button>')+Be("close","Check","Got it","primary")+"</div>")}function k1(){Mi("Hidden hearts",'<div class="stack">'+Dl.map((i,t)=>"<p>"+Kn("Heart")+" "+(Wi.includes(t)?Rn(i):["Look by the bridge.","Try the palms near the yacht.","Check behind the Ferris wheel."][t])+"</p>").join("")+(Wi.length===3?Be("visit3","Mail","Read your letter","primary"):"")+"</div>")}function Jd(i){if(Wi.includes(i)||(Wi.push(i),yi||Xd("hearts",Wi),vi()),i===0&&je==="play"){Ps(Dl[i]);return}Mi("A little note","<p>"+Dl[i]+"</p>"+Be("close","Heart",Wi.length+" of 3 found","primary"))}function $d(){Mi("Island map",'<div class="grid">'+Gi.map(([i,t],e)=>Be("visit"+e,t,i)).join("")+Be("deliver","Gift","A surprise for you")+'</div><p class="small" style="margin-top:15px">Choose a place to visit together.</p>'+(Ue?"":Be("hearts","Heart","Find hidden hearts")))}function Kd(){qi(),Hl(Me.balloonPhoto,Os,!dh||!an)}function Pl(){let i=Me.pics.length?Me.pics:[Lr.island,Lr.beach,Lr.ride,Lr.boat];Hi=(Hi+i.length)%i.length,Mi("Our memories",'<img class="photo" alt="Memory '+(Hi+1)+'" src="'+i[Hi]+'"><div class="row">'+kn("prev","ChevronLeft","Previous photo")+"<span>"+(Hi+1)+" / "+i.length+"</span>"+kn("next","ChevronRight","Next photo")+"</div>"+(Me.balloonPhoto?Be("portrait","Heart","Photo surprise"):"")+(Me.pics.length?"":'<p style="margin-top:16px">'+["Where it all begins","Just us at sunset","On top of the world","Under the same moon"][Hi]+"</p>"))}function Qd(){let i=Rn(Me.message).replace(/^Mera kuchu puchu ❤️$/m,'<span class="petName">$&</span>');Mi("A letter for you",'<div class="message">'+(Me.to?"<h3>Dear "+Rn(Me.to)+",</h3>":"")+i+`

With love,
`+Rn(Me.from||"Me")+" \u2661</div>"+Be("celebrate","Sparkles","New Year surprise","primary"))}function jd(){Mi("New Year 2027",'<div class="stack"><p id="countdown"></p><p class="small">January 1, 2027 \xB7 Midnight in your time zone</p>'+Be("fire","PartyPopper","Celebrate now","primary")+"</div>");let i=()=>{let t=Math.ceil((new Date(2027,0,1)-Date.now())/1e3);if(t<=0){Gt("#countdown").textContent="Happy New Year!";return}Gt("#countdown").textContent=Math.floor(t/86400)+"d  "+Math.floor(t/3600)%24+"h  "+Math.floor(t/60)%60+"m  "+t%60+"s"};i(),fh=setInterval(()=>{Gt("#countdown")&&(i(),new Date(2027,0,1)-Date.now()<=0&&tf())},1e3)}function tf(){qi(),Qn("final");let i=Gt("#finale"),t=3,e=()=>{if(t>0){i.innerHTML='<h1 class="count">'+t--+"</h1>",ph=setTimeout(e,1e3);return}gh=!0,i.innerHTML='<div><div class="eyebrow">2027</div><h1>Happy <span>New Year!</span></h1><h3>'+Rn(Me.to||"My love")+' \u2661</h3></div><div class="row">'+Be("letter","Mail","Read letter","primary")+Be("back","Map","Explore")+"</div>"};e()}var Rl,Ul=0;function Qn(i){Ul=0,Gt("#skyWish").hidden=!0,document.body.classList.toggle("cruising",i==="boat"),je==="dance"&&(jn.pause(),an||Xi.play().catch(()=>{an=!0,vi()})),document.body.classList.toggle("dancing",i==="dance"),Rl&&(Rl(),Rl=null,an||Xi.play().catch(()=>{an=!0,vi()})),je=i,Un={},Dr=[0,0],clearTimeout(ph),gh=!1,Gt("#intro").hidden=i!=="intro",Gt("#hud").hidden=!["play","ride","boat","balloon","dance"].includes(i),Gt("#finale").hidden=i!=="final",Gt("#scene").hidden=!Ue||["final","intro"].includes(i),Gt("#backdrop").style.backgroundImage=i==="final"||!Ue&&["boat","ride"].includes(i)?'linear-gradient(#12043433,transparent 65%),url("'+(i==="ride"?Lr.ride:Lr.boat)+'")':"",Gt("#tags").hidden=Gt("#stick").hidden=i!=="play"||!Ue,Gt("#side").hidden=i!=="play",Gt("#tips").hidden=!0,Gt("#action").innerHTML="",Co=-1,vi(),i==="play"&&(Ue?Ue.stop():Gt("#action").innerHTML=Be("map","Map","Explore the island","primary")),i==="dance"&&(Io(),Ur=-1,Xi.pause(),jn.currentTime=0,Ll=uh=0,xi=!1,Ue?.ride("dance"),mh(),Gt("#action").innerHTML=Be("back","Footprints","Back to island")+(Ue?Be("twirl","Sparkles","Twirl","primary"):"")+kn("pauseDance","Pause","Pause dance")+(Ue?kn("camera","Camera","Wide view"):"")),i==="cinema"&&(Xi.pause(),Ue?.ride("cinema"),Rl=Uh({settings:Me,custom:yi,art:Lr,icons:Os,flash:Ps,world:Ue,mute:an,back:()=>Qn("play")})),(i==="ride"||i==="boat")&&(Gt("#action").innerHTML=Be("back","Footprints",i==="ride"?"Leave ride":"Back to shore","primary")+Be("album","Images","Photos")+(Ue?kn("camera","Camera","Wide view"):""),Ue?.ride(i))}function Nl(i){qi(),je!=="play"&&Qn("play"),Ue?.visit(i),i===6?Qn("dance"):i===5?Qn("cinema"):i<2?Qn(i?"boat":"ride"):[Pl,Qd,jd][i-2]()}function Ro(i=!0){if(qi(),!Ue){Kd();return}clearTimeout(hh),Gt("#flash").style.opacity=0,Io(),Qn("balloon"),Ue.startDelivery(i),Gt("#action").innerHTML=Be("back","Footprints","Keep walking")}function ef(){if(Il){Mi("Our secret PIN",'<form><label>Enter four digits<input type="password" name="pass" required inputmode="numeric" maxlength="4" autofocus></label><div role="alert" class="error"></div><button class="primary">Unlock</button></form>'),qd.querySelector("form").onsubmit=i=>{i.preventDefault(),i.target.elements.pass.value===Me.pin?(Il=!1,qi(),ef()):Gt(".error").textContent="Try that PIN again."};return}if(Oo(),dh||Zd(),!Ue&&zd){zd=!1;try{Ue=kd(Gt("#scene"),Gi,()=>Nl(1),()=>Ro())}catch(i){console.warn(i),Gt("#scene").replaceChildren()}}if(Qn("play"),!Ue){z1();return}Ue.home(),Gt("#tips").textContent=innerWidth<670?"Walk across the bridge for a surprise":"Use WASD or arrows to cross the bridge for a surprise",Gt("#tips").hidden=!1,ph=setTimeout(()=>Gt("#tips").hidden=!0,6200)}function z1(){Mi("Explore the island",'<p style="margin-bottom:20px">3D is unavailable here. Explore the illustrated scenes instead.</p><div class="grid">'+Gi.map(([i,t],e)=>Be("visit"+e,t,i)).join("")+Be("deliver","Gift","A surprise for you")+"</div>")}var Cs={twirl:N1,pauseDance:Yd,deliver:Ro,portrait:Kd,camera:()=>{let i=Ue.cameraView(),t=Gt("[data-do=camera]");t.title=i?"Close-up":"Wide view",t.setAttribute("aria-label",t.title),t.innerHTML=Kn(i?"LocateFixed":"Camera")},close:qi,edit:F1,add:()=>Gt("#upload").click(),help:B1,music:Zd,home:()=>{qi(),Qn("intro"),Il=!!Me.pin},full:async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ps("Fullscreen is unavailable in this window.")}},map:$d,hearts:k1,album:Pl,prev:()=>{Hi--,Pl()},next:()=>{Hi++,Pl()},letter:Qd,celebrate:jd,fire:tf,back:()=>Qn("play"),go:()=>Ur===-2?Ro():Nl(Ur)};document.addEventListener("fullscreenchange",vi);document.addEventListener("click",i=>{let t=i.target.closest("[data-do]")?.dataset.do;t&&(t.startsWith("visit")?Nl(+t.slice(5)):t.startsWith("note")?Jd(+t.slice(4)):Cs[t]?.())});Gt("#start").onclick=()=>ef();Gt("[data-icon]").innerHTML=Kn("Play");Gt("#side").innerHTML=kn("help","CircleHelp","How to play")+kn("map","Map","Island map");Gt("#tags").innerHTML=Gi.map(([i,t],e)=>Be("visit"+e,t,i)).join("")+Dl.map((i,t)=>kn("note"+t,"Heart","Read hidden note")).join("");var V1=Array.from(Gt("#tags").children),Rs=Gt("#stick"),nf=Gt("#stick span");function Io(){Dr=[0,0],nf.style.transform=""}function rf(i){let t=Rs.getBoundingClientRect(),e=t.width*.35,n=(i.clientX-t.left-t.width*.5)/e,r=(i.clientY-t.top-t.height*.5)/e,s=Math.max(1,Math.hypot(n,r));Dr=[n/s,r/s],nf.style.transform="translate("+Dr[0]*e+"px,"+Dr[1]*e+"px)"}Rs.onpointerdown=i=>{Rs.setPointerCapture(i.pointerId),rf(i)};Rs.onpointermove=i=>{Rs.hasPointerCapture(i.pointerId)&&rf(i)};Rs.onlostpointercapture=Io;addEventListener("blur",()=>{Un={},Io()});addEventListener("keydown",i=>{if(!Gt("#romance")){if(_i.open){Gt(".photo")&&i.key.startsWith("Arrow")&&(i.preventDefault(),i.key==="ArrowRight"&&Cs.next(),i.key==="ArrowLeft"&&Cs.prev());return}if(i.key==="Escape"&&je!=="intro"){je==="play"?Cs.home():Cs.back();return}je==="play"&&(Un[i.key.toLowerCase()]=1,!i.repeat&&(i.key==="m"&&$d(),i.key==="e"&&(Ur>=0||Ur===-2)&&Cs.go()))}});addEventListener("keyup",i=>Un[i.key.toLowerCase()]=0);function H1(i){let t=Dr[0]+(Un.d||Un.arrowright||0)-(Un.a||Un.arrowleft||0),e=Dr[1]+(Un.s||Un.arrowdown||0)-(Un.w||Un.arrowup||0);if((t||e)&&(Gt("#tips").hidden=!0),je==="dance"&&!xi){let p=jn.currentTime,f=p-uh;Ll+=jn.paused?i:Math.max(0,f<-.5?f+72:f),uh=p}let{near:n,points:r,heart:s,autoBoard:a,approach:o,nearBunny:l,popAt:c,cruiseTime:h}=Ue.update(i,t,e,Wi,Ll);if(je==="boat"&&(Ul=h),c){Gt("#action").innerHTML="",Hl(Me.balloonPhoto,Os,!an,{...c,done:p=>{p?Ro():Qn("play")}});return}if(o){Ro(!1);return}if(je!=="play")return;if(a>=0){Nl(a);return}if(s>=0){Jd(s);return}let m=[];if(r.forEach(([p,f,g],_)=>{let d=V1[_],u=_<Gi.length?innerWidth<670?70:82:24,b=g&&p>u&&p<innerWidth-u&&f>118&&f<innerHeight-102&&(_<Gi.length||!Wi.includes(_-Gi.length))&&!m.some(([M,v,T])=>Math.abs(p-M)<u+T&&Math.abs(f-v)<46);d.hidden=!b,b&&(m.push([p,f,u]),d.style.left=p+"px",d.style.top=f+"px")}),l&&n===-1){Ur=-2,Co!==-2&&(Co=-2,Gt("#action").innerHTML=Be("deliver","Gift","A surprise for you","primary"));return}Ur=n,n!==Co&&(Co=n,Gt("#action").innerHTML=n===-1?"":Be("go",Gi[n][1],n===0?"Board Ferris wheel":n===1?"Board yacht":n===5?"Sit together":Gi[n][0],"primary"),n>=0&&(Gt("#tips").hidden=!0))}vi();var gh=!1,Vd=performance.now(),Hd=0,Gd=0,Ao=[],Po=Gt("#effects"),Le=Po.getContext("2d"),G1=Array.from({length:65},()=>[Math.random(),Math.random(),Math.random()*7,1+Math.random()*2]);function sf(){Po.width=innerWidth,Po.height=innerHeight,Ue?.resize()}addEventListener("resize",sf);sf();function W1(i,t){let e=Po.width,n=Po.height;if(Le.clearRect(0,0,e,n),je==="intro"||je==="final"){for(let[r,s,a,o]of G1){let l=r*e+Math.sin(i*.65+a)*6,c=(s*n-i*6+n*1e3)%n,h=Math.sin(a+i*1.7)*.47+.48;c>n*.4&&r>.28&&r<.72||(Le.globalAlpha=h,Le.fillStyle="#ffe5aa",Le.shadowBlur=8,Le.shadowColor="#ffc169",Le.beginPath(),Le.moveTo(l-o,c),Le.lineTo(l-o*.2,c-o*.2),Le.lineTo(l,c-o*1.6),Le.lineTo(l+o*.2,c-o*.2),Le.lineTo(l+o,c),Le.lineTo(l+o*.2,c+o*.2),Le.lineTo(l,c+o*1.6),Le.lineTo(l-o*.2,c+o*.2),Le.fill())}Le.shadowBlur=0,Le.globalAlpha=1}if(je==="boat"){!Ue&&!_i.open&&(Ul+=t);let r=Ul-(Ue?4.4:.3);r>=0&&(Gt("#skyWish").hidden&&(Gt("#skyWish").hidden=!1),yh(Le,e,n,r))}if(!gh){Ao.length=0;return}if(i>Gd){Gd=i+.52;let r=(.08+Math.random()*.84)*e,s=(.09+Math.random()*.39)*n,a=["#ffc195","#ffe0f2","#ffc8d8","#ff709e","#9ceaff"][Math.floor(Math.random()*5)];for(let o=0;o<95;o++){let l=o*2.4,c=Math.random()**.39*Math.min(235,e*.34);Ao.push({x:r,y:s,color:a,vx:Math.cos(l)*c,vy:Math.sin(l)*c,life:1+Math.random()*.6})}}Le.globalCompositeOperation="lighter";for(let r of Ao)Le.strokeStyle=r.color,Le.globalAlpha=Math.min(1,r.life),Le.lineWidth=1.9,Le.beginPath(),Le.moveTo(r.x,r.y),r.x+=r.vx*t,r.y+=r.vy*t,r.vy+=78*t,r.vx*=1-t*.88,r.vy*=1-t*.88,Le.lineTo(r.x+r.vx*.036,r.y+r.vy*.036),Le.stroke(),r.life-=t;Ao=Ao.filter(r=>r.life>0),Le.globalAlpha=1,Le.globalCompositeOperation="source-over"}function of(i){requestAnimationFrame(of);let e=Math.min(je==="balloon"?.42:je==="play"?.16:.24,(i-Vd)*.001);Vd=i,Hd+=e,Ue&&!Gt("#scene").hidden&&!_i.open&&(je==="balloon"||!Gt("#romance"))&&H1(e),W1(Hd,e)}requestAnimationFrame(of);})();
