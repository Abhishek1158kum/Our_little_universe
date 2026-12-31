import {Matrix4,Matrix3,Color} from 'three'
// A small depth-buffered triangle renderer for devices without WebGL 2.
export function softRenderer(canvas){
const ctx=canvas.getContext('2d',{alpha:false}),cm=new Matrix4(),wm=new Matrix4(),nm=new Matrix3(),inst=new Matrix4(),color=new Color()
let w,h,zbuf,frame,data,focal,axisY,ticks=0
const shapes=new Map()
function setSize(x,y){let scale=Math.min(1,900/x,790/y);w=canvas.width=Math.round(x*scale);h=canvas.height=Math.round(y*scale);zbuf=new Float32Array(w*h);frame=ctx.createImageData(w,h);data=new Uint32Array(frame.data.buffer)}
function tri(a,b,c){
let x1=a.x,y1=a.y,x2=b.x,y2=b.y,x3=c.x,y3=c.y
let dx1=x2-x1,dy1=y2-y1,dx2=x3-x1,dy2=y3-y1,area=dx1*dy2-dx2*dy1
if(area>=-.015)return
let l=Math.max(0,Math.ceil(Math.min(x1,x2,x3))),r=Math.min(w-1,Math.max(x1,x2,x3)|0),top=Math.max(0,Math.ceil(Math.min(y1,y2,y3))),bottom=Math.min(h-1,Math.max(y1,y2,y3)|0)
if(l>r||top>bottom)return
let ux=dy2/area,uy=-dx2/area,vx=-dy1/area,vy=dx1/area
let dz1=b.iz-a.iz,dz2=c.iz-a.iz
let dr1=b.r-a.r,dr2=c.r-a.r,dg1=b.g-a.g,dg2=c.g-a.g,db1=b.b-a.b,db2=c.b-a.b
for(let y=top;y<=bottom;y++){
let u=(l-x1)*ux+(y-y1)*uy,v=(l-x1)*vx+(y-y1)*vy,j=y*w+l
for(let x=l;x<=r;x++,u+=ux,v+=vx,j++){
if(u<-.00005||v<-.00005||u+v>1.00005)continue
let z=a.iz+u*dz1+v*dz2;if(z<=zbuf[j])continue
zbuf[j]=z;data[j]=0xff000000|((a.b+u*db1+v*db2)<<16)|((a.g+u*dg1+v*dg2)<<8)|(a.r+u*dr1+v*dr2)
}
}}
function project(v){v.iz=1/v.z;v.x=w/2+v.px*focal*v.iz;v.y=axisY-v.py*focal*v.iz;return v}
function clip(a,b,c){
const poly=[],curr=[a,b,c]
for(let i=0;i<3;i++){
let s=curr[i],e=curr[(i+1)%3]
if(s.z>=.16)poly.push(s)
if((s.z>=.16)!==(e.z>=.16)){
let f=(.16-s.z)/(e.z-s.z)
poly.push(project({px:s.px+f*(e.px-s.px),py:s.py+f*(e.py-s.py),z:.16,r:s.r,g:s.g,b:s.b}))
}}
if(poly.length>2)tri(poly[0],poly[1],poly[2]);if(poly.length===4)tri(poly[0],poly[2],poly[3])
}
// Inverse-project the two-sided sign onto its plane with a depth test,
// including devices without WebGL. Cache the source between font updates.
const inverse=new Matrix4()
let surface,version=-1
function drawSign(o){
 const map=o.material.map,{width,height}=o.geometry.parameters
 const m=cm.elements,n=inverse.copy(cm).invert().elements
 if(n[14]<=0)return
 let l=w,r=0,top=h,bottom=0
 for(const x of [-width/2,width/2])for(const y of [-height/2,height/2]){
  const depth=-(m[2]*x+m[6]*y+m[14])
  if(depth<.16){l=0;r=w;top=0;bottom=h;break}
  const u=w/2+focal*(m[0]*x+m[4]*y+m[12])/depth
  const v=axisY-focal*(m[1]*x+m[5]*y+m[13])/depth
  l=Math.min(l,u);r=Math.max(r,u);top=Math.min(top,v);bottom=Math.max(bottom,v)
 }
 if(bottom<=0||top>=h||r<=0||l>=w)return
 const img=map.image,tw=img.width,th=img.height
 if(version!==map.version){
  version=map.version
  surface=new Uint32Array(img.getContext('2d').getImageData(0,0,tw,th).data.buffer)
 }
 const right=Math.min(w,Math.ceil(r)),end=Math.min(h,Math.ceil(bottom))
 for(let y=Math.max(0,Math.floor(top));y<end;y++){
  const b=(axisY-y)/focal
  for(let x=Math.max(0,Math.floor(l));x<right;x++){
   const a=(x-w*.5)/focal,iz=(n[10]-n[2]*a-n[6]*b)/n[14],j=y*w+x
   if(iz<=zbuf[j]||iz>6.25)continue
   const u=.5+((n[0]*a+n[4]*b-n[8])/iz+n[12])/width
   const v=.5-((n[1]*a+n[5]*b-n[9])/iz+n[13])/height
   if(u<0||u>=1||v<0||v>=1)continue
   const pixel=surface[(u*tw|0)+(v*th|0)*tw]
   if(pixel>>>24<87)continue
   zbuf[j]=iz;data[j]=pixel|0xff000000
  }
 }
}
function draw(o,m,base){
if(o.userData.welcome)return drawSign(o)
let g=o.geometry
if(!g.index||o.material.isShaderMaterial)return
let mat=cm.elements,me=m.elements
const glow=o.material.isMeshBasicMaterial
let shape=shapes.get(g)
if(!shape){if(!g.boundingSphere)g.computeBoundingSphere();shape={radius:g.boundingSphere.radius,vs:Array.from({length:g.attributes.position.count},()=>({px:0,py:0,z:0,x:0,y:0,iz:0,r:0,g:0,b:0}))};shapes.set(g,shape)}
let z=-mat[14],rad=shape.radius*m.getMaxScaleOnAxis()
if(z+rad<.16||Math.abs(mat[12])>w*.5/focal*(z+rad)+rad||Math.abs(mat[13])>Math.max(axisY,h-axisY)/focal*(z+rad)+rad)return
// Skip details below half a pixel and shade distant round lights as points.
if(z>.16){
 const r=rad*focal/z
 if(r<.52)return
 if(r<3.05&&g.type==='SphereGeometry'){
  const cx=w*.5+mat[12]*focal/z,cy=axisY-mat[13]*focal/z
  const rgb=0xff000000|((base.b*255)<<16)|((base.g*255)<<8)|(base.r*255)
  const iz=1/z
  for(let a=Math.max(0,Math.round(cy-r));a<Math.min(h,cy+r+.5);a++)for(let b=Math.max(0,Math.round(cx-r));b<Math.min(w,cx+r+.5);b++){
   let j=b+a*w
   if(zbuf[j]<iz&&(a-cy)**2+(b-cx)**2<=r*r+.19){data[j]=rgb;zbuf[j]=iz}
  }
  return
 }
}
const vs=shape.vs,p=g.attributes.position.array,n=g.attributes.normal.array,N=nm.getNormalMatrix(m).elements
let R=base.r*255,G=base.g*255,B=base.b*255
const fog=Math.min(.55,Math.max(0,(z-8)*.011))
let d=0
for(let i=0;i<vs.length;i++){
let k=i*3,v=vs[i],x=p[k],y=p[k+1],a=p[k+2]
v.z=-(mat[2]*x+mat[6]*y+mat[10]*a+mat[14]);v.px=mat[0]*x+mat[4]*y+mat[8]*a+mat[12];v.py=mat[1]*x+mat[5]*y+mat[9]*a+mat[13];if(v.z>=.16){project(v);d++}
if(glow){v.r=R;v.g=G;v.b=B;continue}
x=n[k];y=n[k+1];a=n[k+2]
let nx=N[0]*x+N[3]*y+N[6]*a,ny=N[1]*x+N[4]*y+N[7]*a,nz=N[2]*x+N[5]*y+N[8]*a
let light=(nx*.43+ny*.78+nz*.45)/Math.sqrt(nx*nx+ny*ny+nz*nz+.00001)
let lit=(.76+.41*light)*(1-fog)
v.r=Math.min(255,R*lit+fog*187+9);v.g=Math.min(255,G*lit+fog*131);v.b=Math.min(255,B*(lit*.8+.19)+fog*199+12)
}
if(!d)return
let indices=g.index.array
for(let i=0;i<indices.length;i+=3){let a=vs[indices[i]],b=vs[indices[i+1]],c=vs[indices[i+2]];if(d===vs.length||a.z>=.16&&b.z>=.16&&c.z>=.16)tri(a,b,c);else if(a.z>=.16||b.z>=.16||c.z>=.16)clip(a,b,c)}
}
function render(scene,camera){
camera.updateMatrixWorld();scene.updateMatrixWorld();focal=camera.projectionMatrix.elements[5]*h*.5
axisY=h*.5*(1+camera.projectionMatrix.elements[9])
const horizon=h-axisY+focal*camera.matrixWorld.elements[9]/Math.sqrt(1-camera.matrixWorld.elements[9]**2)
let edge=h-horizon
zbuf.fill(0)
for(let y=0;y<h;y++){
let delta=(edge-y)/h,sky=delta>0,t=sky?Math.min(1,Math.sqrt(delta*2.74)):Math.min(1,-delta*1.9)
let r=sky?247-221*t:27-15*t,g=sky?124-102*t:69+128*t,b=sky?177-87*t:135+84*t
data.fill(0xff000000|(b<<16)|(g<<8)|r,y*w,(y+1)*w)
}
ticks+=.017
for(let j=0;j<1250;j++){let x=(j*237.3+Math.sin(j)*37+w)%w|0,y=(j*87.19+Math.cos(j)*46+h)%h|0;if(y<edge){if(j%3===0)data[y*w+x]=0xfff6ddff}else {let k=(y*w+x+Math.sin(j+ticks)*5)|0;data.fill(j%9===0?0xfffbe8a2:0xffcfaa35,k,k+2+(j%9))}}
let mx=w*.2,my=edge-h*.18
for(let j=-27;j<=27;j++)for(let i=-27;i<=27;i++)if(i*i+j*j<625&&(i-11)**2+(j+9)**2>505&&mx+i>=0&&my+j>=0)data[(my+j|0)*w+(mx+i|0)]=0xffb6ebff
scene.traverseVisible(o=>{if(!o.isMesh||o.material.isShaderMaterial)return
if(o.isInstancedMesh){
for(let i=0;i<o.count;i++){o.getMatrixAt(i,inst);wm.multiplyMatrices(o.matrixWorld,inst);cm.multiplyMatrices(camera.matrixWorldInverse,wm);o.getColorAt(i,color);draw(o,wm,color.convertLinearToSRGB())}
}else {cm.multiplyMatrices(camera.matrixWorldInverse,o.matrixWorld);draw(o,o.matrixWorld,color.copy(o.material.color).convertLinearToSRGB())}
})
ctx.putImageData(frame,0,0)
}
return {domElement:canvas,setSize,setPixelRatio(){},render,cpu:true}
}
