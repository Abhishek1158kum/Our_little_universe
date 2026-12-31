import {build} from 'esbuild'
import * as icons from 'lucide'
import fs from 'node:fs'
let names='Film Heart Map Camera Sparkles WandSparkles Settings2 PencilLine Volume2 VolumeX Maximize Minimize Play X Mail FerrisWheel Ship Images House Star Gift Check Download Plus Trash2 Moon HelpCircle CircleHelp Footprints BookHeart LocateFixed PartyPopper LockKeyhole RotateCcw ChevronLeft ChevronRight Music2 Aperture MapPin Compass ImagePlus Pause'.split(' ')
const draw=([name,attrs,ch=[]])=>'<'+name+' '+Object.entries(attrs).map(([a,v])=>a+'="'+v+'"').join(' ')+'>'+ch.map(draw).join('')+'</'+name+'>'
let pack=Object.fromEntries(names.filter(n=>icons[n]).map(n=>[n,draw(icons[n])]))
fs.writeFileSync('icons.js','export default '+JSON.stringify(pack))
await build({entryPoints:['main.js'],outfile:'app.js',bundle:true,minify:true,legalComments:'inline',target:'es2020'})

