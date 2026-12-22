/* Scroll camera through a flared helical point cloud. All geometry is seeded locally.
   Coordinates are stored as radius, longitude, axial distance, luminosity. */
(() => {
'use strict';
const clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t));
const ramp=(t,a,b)=>ease((t-a)/(b-a));
function radius(z){return z<0 ? .64+z*z*.71:.64+1.58*ramp(z,0,3)+.33*Math.sin(z*.72)}
function field(count){
 let seed=516719;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const fog=()=>rand()+rand()+rand()-1.5;
 const pts=new Float32Array(count*4);
 for(let i=0;i<count;i++){
  const j=i*4,k=rand(),stream=Math.floor(rand()*9);
  const lip=k<.69, haze=rand()<.19;
  const z=lip?-5.1*Math.pow(rand(),.91):.1+rand()*36;
  const r=radius(z)*(1+fog()*(haze ? .29:lip?.021:.056));
  const a=lip?z*71+stream*1.258+fog()*.56:stream*.6981317+.4*Math.log(r)+z*.30+.09*Math.sin(z*.6+stream)+fog()*(haze ? 1.35:.105);
  pts[j]=r;pts[j+1]=a;pts[j+2]=z;pts[j+3]=.10+.90*Math.pow(rand(),3.25);
  if(k>.94){pts[j]=rand()*15;pts[j+1]=rand()*6.28;pts[j+2]=rand()*70-20;pts[j+3]=.3+rand()*.64}
 }
 return pts
}
const vertex=`
 attribute vec4 star;
 attribute float tail;
 uniform vec4 camera;
 uniform vec4 screen;
 uniform vec4 rotation;
 uniform vec4 bend;
 uniform vec4 lighting;
 uniform vec4 timing;
 uniform float flow;
 uniform bool scatter;
 varying vec4 light;
 void main(){
  float r=star.x,z=star.z;
  float a=star.y+camera.w+flow/(.75+r*.26);
  float c=rotation.x,s=rotation.y;
  vec2 xy=vec2(cos(a),sin(a))*r;
  vec2 drift=vec2(.23*sin(.415*z),.18*cos(.44*z));
  xy+=(drift-bend.xy)*bend.z;
  // Stretch the approaching wall in depth. The throat is fixed at z=0.
  float lip=1.-smoothstep(-.1,.1,z);
  float axis=z*(1.+bend.w*lip);
  float d=s*xy.y+c*axis-camera.y;
  vec2 q=vec2(xy.x,c*xy.y-s*axis);
  mat2 roll=mat2(rotation.z,rotation.w,-rotation.w,rotation.z);
  q=roll*q;
  // The near and far fades are exactly zero here. Never discard an
  // individual line endpoint: it can still cross the visible volume.
  if(tail<-.5 && (d<=.12 || d>=mix(25.,39.,lip))){
   gl_Position=vec4(2.,2.,0.,1.);gl_PointSize=1.;light=vec4(0.);return;
  }
  float depth=max(.12,d);
  float hot=star.w;
  float falloff=1.-smoothstep(8.,mix(25.,39.,lip),depth);
  float gain=(.20+hot*1.18)*falloff*smoothstep(.12,1.25,d);
  float size=clamp(screen.z*(.27+hot*1.52)*(1.33+4.2/depth)*.43,.8,3.45);
  vec3 blue=vec3(.12,.36,1.);
  vec3 tint=mix(blue,vec3(.85,.94,1.),smoothstep(.10,.79,hot));
  tint+=vec3(.06,.11,.2)*sin(star.y*4.);
  float wall=1.-smoothstep(.1,5.5,-z);
  float source=lighting.x;
  float crest=.5+.5*cos(a*2.+z*1.1+flow);
  crest=crest*crest*crest;
  float warmth=wall*source;
  float headlight=lighting.y*exp(-.073*r*r);
  gain*=1.+headlight*2.6;
  float mist=clamp(.5+.34*cos(star.y*2.5+z*4.)+.16*cos(star.y*12.7),.0,1.);
  vec3 pearl=mix(vec3(.47,.64,1.),vec3(.98,1.,1.),.28+warmth*.71);
  if(tail>1.5){
    gain=hot*falloff*smoothstep(.2,1.3,d);
    tint=tail>2.5?vec3(.83,.89,.98):pearl;
    if(tail<2.5)gain*=(.41+.75*crest+1.42*warmth)*(.21+1.31*mist)*lighting.z;
    else gain*=lighting.w;
  }else if(tail>-.5){
    float trail=(.007+screen.w*.036)*tail;
    // Tangents follow the inclined disc before the camera rolls onto its axis.
    vec2 tangent=vec2(-xy.y,c*xy.x)-q*s*xy.x/depth;
    vec2 arc=roll*tangent;
    q+=trail*mix(vec2(-q.y,q.x)*.98+q*(camera.z+.2/depth),arc*1.75,lip);
    gain*=.76-tail*.63;
  } else gain*=min(1.,size*.88);
  if(z<0.){
   tint=mix(tint,pearl,.4+.57*warmth);
   if(tail<1.5)gain*=(.78+1.03*crest+2.04*warmth)*timing.x;
  }else{
   gain*=timing.y;
   if(tail<1.5)gain*=timing.z;
  }
  gl_Position=vec4(q.x*screen.x,q.y*screen.y+depth*timing.w,0.,d);
  // A sparse second exposure around bright moving grains gives the rim a halo.
  if(scatter){
   size=clamp(3.+size*3.,4.,13.);
   gain*=mix(.017,.046,lip)*(.35+crest*.85)*camera.x;
  }
  gl_PointSize=size;
  light=vec4(tint*gain,gain);
 }`;
const fragment=`precision mediump float;
 varying vec4 light;
 uniform bool dots;
 void main(){
  float k=1.;
  if(dots){vec2 p=gl_PointCoord*2.-1.;k=max(0.,1.-dot(p,p));k*=k;}
  gl_FragColor=light*k;
 }`;
// Both paths build identical, seeded geometry. Only the scheduling differs.
function buildMesh(small){
 const count=small?24400:79000,lines=Math.floor(count*.26);
 const threads=small?8800:24400;
 // Broken silver ribs on two radii: near layers that sweep past the camera inside the tube.
 const ribs=small?12:22,ribSegments=ribs*3*14*2;
 // Four interwoven helices. Each end vertex is also the start of segment
 // i+4, so store it once and let the GPU reuse its transformed position.
 const data=field(count),trails=new Float32Array((lines*2+threads+4+ribSegments*2)*5);
 let at=(lines*2+threads+4)*5;
 for(let i=0;i<ribs;i++)for(let arc=0;arc<3;arc++)for(let s=0;s<14;s++)for(let strand=0;strand<2;strand++){
  const z=1.4+i*1.7,r=radius(z)*(i%2?.74:1.18)+strand*.014;
  for(let side=0;side<2;side++,at+=5){
   const f=(s+side)/14;
   trails.set([r,i*1.9+arc*2.094+f*1.25,z+f*.35,.72*Math.sin(Math.PI*f),3],at)
  }
 }
 // The lip is tightly wound. Each segment is projected independently, with the far wall foreshortened.
 for(let i=0;i<threads+4;i++){
   // Phase-shifted helices with varying pitch; leave dark gaps between groups.
   const lane=i%4,f=(i-lane)/threads,z=-5.08*Math.pow(f,1.08);
   const a=-f*242+lane*1.531+.32*Math.sin(f*56+lane),at=(i+lines*2)*5;
   const glint=.5+.5*Math.sin(a*5.1+lane)*Math.cos(3.3*a);
   trails[at]=radius(z)*(1+.003*Math.sin(a*2+lane)+.001*lane+.012*Math.sin(81*f+lane*.4));
   trails[at+1]=a;trails[at+2]=z+.013*Math.sin(f*147+lane)+.006*Math.sin(a*13.7);
   trails[at+3]=(.22+.17*Math.sin(57*f)+.11*Math.cos(f*104+lane)+glint*.21)*(1-f*.55);
   trails[at+4]=2
 }
 for(let i=0;i<lines;i++){
  const j=i*10,p=i*4;
  for(let k=0;k<4;k++)trails[j+k]=trails[j+k+5]=data[p+k];
  trails[j+9]=1
 }
 return {count,lines,threads,ribSegments,data,trails,small}
}
function gpu(canvas,small,mesh){
 const gl=canvas.getContext('webgl',{alpha:false,depth:false,antialias:false,powerPreference:'low-power',preserveDrawingBuffer:false});
 if(!gl)return;
 const program=gl.createProgram();
 function compile(type,src){
  const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
  gl.attachShader(program,s);gl.deleteShader(s)
 }
 compile(gl.VERTEX_SHADER,vertex);compile(gl.FRAGMENT_SHADER,fragment);gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Point rendering unavailable');
 gl.useProgram(program);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
 gl.clearColor(.009,.019,.045,1);
 const lookup=k=>gl.getUniformLocation(program,k);
 const camera=lookup('camera'),screen=lookup('screen'),flow=lookup('flow'),dots=lookup('dots');
 const scatter=lookup('scatter');
 const rotation=lookup('rotation'),bend=lookup('bend'),lighting=lookup('lighting'),timing=lookup('timing');
 const star=gl.getAttribLocation(program,'star'),tail=gl.getAttribLocation(program,'tail');
 const {count,lines,threads,ribSegments,data,trails}=mesh||buildMesh(small);
 function upload(bytes){
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);
  gl.bufferData(gl.ARRAY_BUFFER,bytes,gl.STATIC_DRAW);return b
 }
 const points=upload(data),paths=upload(trails);
 const order=new Uint16Array(threads*2);
 for(let i=0;i<threads;i++){order[i*2]=i;order[i*2+1]=i+4}
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,order,gl.STATIC_DRAW);
 gl.enableVertexAttribArray(star);
 return function render(t,cam,tilt,angle,spin,speed,quality){
  const w=canvas.width,h=canvas.height;
  gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT);
  const focal=1.74*Math.min(1,w/h*1.9);
  // Evaluate camera-only curves once per frame, not per particle.
  const roll=-.115-.33*ramp(t,.24,.75)-.078*Math.sin(3.14159*ramp(t,.27,.73));
  gl.uniform4f(rotation,Math.cos(tilt),Math.sin(tilt),Math.cos(roll),Math.sin(roll));
  gl.uniform4f(bend,.23*Math.sin(.415*cam),.18*Math.cos(.44*cam),ramp(t,.52,.76),.41*ramp(t,.16,.51));
  gl.uniform4f(lighting,ramp(t,.36,.6),ramp(t,.5,.71),1-ramp(t,.645,.758),ramp(t,.578,.728));
  gl.uniform4f(timing,1-ramp(t,.658,.76),.008+.462*ramp(t,.63,.754),1+.9*ramp(t,.54,.68),-.142+.235*ramp(t,.315,.699));
  gl.uniform4f(camera,ramp(t,.06,.32),cam,ramp(t,.45,.57)+.16,angle);
  gl.uniform4f(screen,h/w*focal,focal,Math.max(1.12,Math.min(1.6,h/568)),speed);
  gl.uniform1f(flow,spin);
  gl.uniform1i(dots,1);gl.bindBuffer(gl.ARRAY_BUFFER,points);
  gl.disableVertexAttribArray(tail);gl.vertexAttrib1f(tail,-1);
  gl.vertexAttribPointer(star,4,gl.FLOAT,false,0,0);
  gl.drawArrays(gl.POINTS,0,Math.floor(count*quality));
  if(t>.06&&t<.706&&quality>.56){
   gl.uniform1i(scatter,1);
   gl.drawArrays(gl.POINTS,0,Math.floor(count*quality*.18));
   gl.uniform1i(scatter,0)
  }
  gl.uniform1i(dots,0);gl.bindBuffer(gl.ARRAY_BUFFER,paths);
  gl.vertexAttribPointer(star,4,gl.FLOAT,false,20,0);
  gl.enableVertexAttribArray(tail);gl.vertexAttribPointer(tail,1,gl.FLOAT,false,20,16);
  gl.drawArrays(gl.LINES,0,Math.floor(lines*quality)*2);
  if(t>.578)gl.drawArrays(gl.LINES,lines*2+threads+4,ribSegments*2);
  if(t<.758){
   const start=lines*2*20;
   gl.vertexAttribPointer(star,4,gl.FLOAT,false,20,start);
   gl.vertexAttribPointer(tail,1,gl.FLOAT,false,20,start+16);
   gl.drawElements(gl.LINES,threads*2,gl.UNSIGNED_SHORT,0)
  }
 }
}
// Same perspective and axial motion on devices without WebGL. One batched path per colour.
function cpu(canvas){
 const weak=navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4;
 const g=canvas.getContext('2d');
 if(!g)return ()=>{};
 const data=field(weak?1380:3850),segments=weak?780:1790;
 return (t,cam,tilt,angle,spin,speed,quality)=>{
  const w=canvas.width,h=canvas.height,f=.87*Math.min(h,w*1.9);
  const cx=w/2,cy=h*(.571-.1175*ramp(t,.285,.662)),c=Math.cos(tilt),s=Math.sin(tilt);
  const roll=-.115-.33*ramp(t,.24,.75)-.078*Math.sin(Math.PI*ramp(t,.27,.73)),cr=Math.cos(roll),sr=Math.sin(roll);
  g.clearRect(0,0,w,h);
  if(t<.758){
   g.beginPath();g.lineWidth=.9;g.strokeStyle='rgba(195,221,255,'+(.84*(1-ramp(t,.65,.758)))+')';
   for(let j=0;j<segments;j++){
    const z=-4.5*j/segments,r=radius(z),a=z*(weak?26:39)+angle+spin/(.75+r*.26);
    const x=Math.cos(a)*r,y=Math.sin(a)*r,axis=z*(1+.41*ramp(t,.16,.51)),d=s*y+c*axis-cam,b=c*y-s*axis;
    if(d<.3)continue;
    const X=(cr*x-sr*b)*f/d,Y=(sr*x+cr*b)*f/d;
    if(Math.abs(X)>cx+8||Math.abs(Y)>h*.61)g.moveTo(cx+X,cy-Y);else g.lineTo(cx+X,cy-Y)
   }
   g.stroke()
  }
  for(let k=0;k<3;k++){
   g.beginPath();g.lineWidth=k===2?1.35:.95;
   g.strokeStyle=['#215dd9aa','#6499efaa','#f6faffed'][k];
   for(let i=k*4;i<data.length*quality;i+=12){
    const r=data[i],a=data[i+1]+angle+spin/(.75+r*.26),z=data[i+2];
    const x=Math.cos(a)*r,y=Math.sin(a)*r,axis=z<0?z*(1+.41*ramp(t,.16,.51)):z,d=s*y+c*axis-cam;
    if(d<=.2||d>22)continue;
    if(t<.42&&z>1.25)continue;
    const b=c*y-s*axis,X=(cr*x-sr*b)*f/d,Y=(sr*x+cr*b)*f/d;
    if(Math.abs(X)>cx+6||Math.abs(Y)>h*.6)continue;
    const v=.007+speed*.056;
    g.moveTo(cx+X,cy-Y);g.lineTo(cx+X+v*(X-Y*.66),cy-Y-v*(Y+X*.66))
   }
   g.stroke()
  }
 }
}
window.NcodeDepth=(holder)=>{
 const phone=window.NcodePhone;
 let node=holder.querySelector('canvas'),draw=null,quality=1,slow=0,last=0;
 const weak=navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4;
 let task=null,ready=null;
 // A fast jump or a host without workers can still build on demand.
 function stopTask(){task?.terminate();task=null}
 function precompute(texture){
  if(draw||task||ready||!window.Worker)return;
  const small=weak||node.clientWidth<700;
  let url;
  try{
   const source=['const clamp='+clamp+',ease='+ease+',ramp='+ramp+';',
    radius,field,buildMesh,'const m=buildMesh('+small+');postMessage(m,[m.data.buffer,m.trails.buffer]);'];
   // Return the mesh first. The same worker can then prepare the transparent
   // light ribbons without blocking the very first touch or the logo.
   const bake=texture&&window.OffscreenCanvas;
   if(bake)source.push('const size='+texture.size+', surface=new OffscreenCanvas(size,size);',
    'if(('+texture.draw+')(surface,size)){const bitmap=surface.transferToImageBitmap();postMessage({bitmap},[bitmap])}else postMessage({bitmap:null})');
   url=URL.createObjectURL(new Blob([source.join('\n')],{type:'text/javascript'}));
   task=new Worker(url);
   task.onmessage=({data})=>{
    if('bitmap' in data){
     stopTask();
     if(data.bitmap)texture.accept(data.bitmap);
     return
    }
    if(!draw)ready=data;
    if(!bake)stopTask()
   };
   task.onerror=e=>{e.preventDefault();stopTask()}
  }catch{stopTask()}finally{if(url)URL.revokeObjectURL(url)}
 }
 const resize=()=>{
  const w=holder.clientWidth,h=holder.clientHeight;
  if(!w||!h)return;
  if(!last&&weak)quality=.73;
  // Keep the same projection and aspect ratio. Canvas allocation changes
  // only on preparation / resize; adjust particle work during the flight.
  const cap=Math.min(devicePixelRatio,weak?1:1.6,Math.sqrt((weak?282000:1180000)/(w*h)));
  const scale=phone?cap*Math.max(weak?.91:0,phone.budget.depth):cap;
  const x=Math.round(w*scale),y=Math.round(h*scale);
  if(node.width!==x||node.height!==y){node.width=x;node.height=y}
 };
 function fallback(){
  const next=document.createElement('canvas');node.replaceWith(next);node=next;resize();draw=cpu(node);
  holder.dataset.engine='canvas'
 }
 function prepare(){
  if(draw)return;
  resize();
  if(!ready)stopTask();
  const small=weak||node.clientWidth<700;
  try{draw=gpu(node,small,ready?.small===small?ready:null)}catch{}
  ready=null;
  if(!draw)fallback();
  else{
   holder.dataset.engine='webgl';
   node.addEventListener('webglcontextlost',fallback,{once:true})
  }
 }
 function paint(t,spin,velocity,now){
  prepare();
  const dt=now-last;last=now;
  if(dt>=70&&dt<180&&Math.abs(velocity)>.003)slow+=2;
  // Idle draws are intentionally spaced; don't count those as missed frames.
  if(Math.abs(velocity)>.0002&&dt>36&&dt<150)slow++;else if(dt<25)slow=Math.max(0,slow-1);
  if(slow>=5){quality=Math.max(.51,quality*.76);slow=0}
  else if(quality<(weak?.79:1)&&dt<21&&slow===0)quality=Math.min(1,quality+.006);
  const cam=-18.9+7.6*ramp(t,.018,.363)+5.91*ramp(t,.302,.66)+8.1*ramp(t,.623,.81);
  const tilt=1.296-.216*ramp(t,.035,.354)-.274*ramp(t,.318,.668)-.806*ramp(t,.601,.771);
  const angle=-.45+1.4*ramp(t,.15,.47)+2.2*ramp(t,.48,.92);
  // Leave the four continuous helices intact. Only the independent dust
  // and trails use the adaptive budget, with no hard cut in density.
  const target=phone?Math.max(.51,quality*phone.budget.particles):quality;
  if(phone)density+=Math.max(-.018,Math.min(.018,target-density));
  draw(t,cam,tilt,angle,spin,Math.min(1,Math.abs(velocity)*17+.19*ramp(t,.25,.61)),phone?density:quality)
 }
 let density=phone?(weak?.73:1)*phone.budget.particles:1;
 // Release the drawing surface while the browser is in the background.
 // Keep geometry and shaders so returning doesn't require recompiling them.
 function suspend(){
  if(draw)node.width=node.height=1;
  last=0;slow=0
 }
 return {paint,resize,precompute,suspend}
};
})();
