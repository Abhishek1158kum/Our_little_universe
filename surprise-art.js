// A little star-post bunny and a stand-in portrait. All moving pieces use local pivots.
export const artwork = `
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
</g>`
