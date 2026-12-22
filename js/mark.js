/* A two-part chamfered extrusion of the studio's N. Coordinates match the master artwork. */
(function(){
'use strict';
const doc=document, root=doc.documentElement, get=id=>doc.getElementById(id);
const phone=window.NcodePhone;
const frame=get('object'), canvas=get('logo'), fallback=get('fallback');
let field=get('field');
const modes=Array.from(doc.querySelectorAll('.display-modes button'));
const reduce=()=>root.classList.contains('still');
const dial={x:0,y:0,spin:0,pitch:0,split:0,grid:0,lightX:0,lightY:0};
let approach=0,glow=0,activity=0,slow=0,quality=1;
let target={...dial}, dragging=null,visible=false,started=performance.now(),last=0,contourAt=0,time=0,raf=0;
let worker=null,ctx=null,transferred=false,painting=false,pending=null,density=1,fw=0,fh=0;
let width,height,coarse=matchMedia('(pointer:coarse)').matches;
const polys=[
 [[0,21],[37,0],[100,39],[100,78],[34,36],[34,114],[0,137]],
 [[144,0],[144,115],[106,141],[48,104],[48,67],[110,105],[110,21]]
];
const caps=[[0,1,4,0,4,5,0,5,6,1,2,3,1,3,4],[0,1,6,1,6,5,1,5,2,2,5,3,5,4,3]];
function geometry(){
 const data=[];
 polys.forEach((p,part)=>{
  const normals=p.map(([x,y],i)=>{const [a,b]=p[(i+1)%7],l=Math.hypot(a-x,b-y);return [(b-y)/l,(x-a)/l]});
  const point=(i,depth)=>{const [x,y]=p[i],a=normals[(i+6)%7],b=normals[i],d=depth/(1+a[0]*b[0]+a[1]*b[1]);return [(x-72-(a[0]+b[0])*d)/72,(70-y+(a[1]+b[1])*d)/72]};
  const bevel=2.6,thick=15.5;
  function tri(a,b,c){data.push(...a,part,1,0,0,...b,part,0,1,0,...c,part,0,0,1)}
  function quad(a,b,c,d){tri(a,b,c);tri(a,c,d)}
  for(const side of [1,-1]){
   const face=i=>[...point(i,bevel),thick*side/72,0,0,side];
   for(let i=0;i<15;i+=3)tri(...caps[part].slice(i,i+3).map(face));
   normals.forEach(([nx,ny],i)=>{
    const j=(i+1)%7;
    function ring(v,k){
     const theta=Math.PI*.5*k/6,s=Math.sin(theta),c=Math.cos(theta);
     return [...point(v,bevel*(1-s)),(thick-bevel*(1-c))*side/72,nx*s,-ny*s,c*side]
    }
    for(let k=0;k<6;k++)quad(ring(i,k),ring(j,k),ring(j,k+1),ring(i,k+1));
    if(side===1){const a=ring(i,6),b=ring(j,6);const back=t=>t.map((v,k)=>k===2?-v:v);quad(a,b,back(b),back(a))}
   })
  }
 });
 return new Float32Array(data)
}
const vertex='attribute vec3 pos,norm,bary; attribute float part; uniform vec4 pose; uniform float separate; varying vec3 normal,local,v,b; varying float blue,face; void main(){'+
'float a=pose.x,c=cos(a),s=sin(a); mat3 ry=mat3(c,0.,-s,0.,1.,0.,s,0.,c);'+
'a=pose.y;c=cos(a);s=sin(a);mat3 rx=mat3(1.,0.,0.,0.,c,s,0.,-s,c);'+
'a=pose.z;c=cos(a);s=sin(a);mat3 rz=mat3(c,s,0.,-s,c,0.,0.,0.,1.); mat3 r=rz*rx*ry;'+
'face=abs(norm.z);normal=r*norm; local=pos;blue=part; b=bary; v=r*(pos+vec3(.29,-.19,.38)*(2.*part-1.)*separate);'+
'float w=1.-v.z*.157; gl_Position=vec4(v.xy*pose.w,-v.z*.32,w); }';
const fragment=[
 '#extension GL_OES_standard_derivatives : enable',
 'precision highp float;',
 'varying vec3 normal,local,v,b;varying float blue,face;',
 'uniform vec4 light;uniform float grid;',
 'float box(float d,float center,float size,float softness){return 1.-smoothstep(size,size+softness,abs(d-center));}',
 'float hash(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*4623.27);}',
 'void main(){',
 'vec3 n=normalize(normal);vec3 eye=normalize(vec3(0.,0.,6.38)-v);',
 'if(dot(n,eye)<0.) n=-n;',
 'vec3 r=reflect(-eye,n);float x=local.x,y=local.y;',
 'float fres=pow(1.-abs(dot(n,eye)),2.2);',
 'float brushed=hash(floor(vec2((x+.16*y)*90.,(y-.16*x)*1900.)))-.5;',
 'float k=y-.57*x+.23*sin(x*2.4)+.37*r.x+.4*r.y+.12*light.x+.035*light.z;',
 'float gleam=box(k,.24,.018,.22)+box(k,-.62,.022,.28)*.68;',
 'float f=clamp(.67+.27*sin(k*3.8)+.15*sin(k*7.4+1.6)+gleam*.38,0.,1.);',
 'vec3 silver=mix(vec3(.36,.419,.52),vec3(1.,1.,1.),f)+.018*brushed;',
 'silver+=.15*box(k,1.21,.03,.38)+.1*box(k,.35,.013,.14);',
 'float k2=.75*y-.61*x+.34*r.x+.6*r.y+.19*light.x+.07*light.z;',
 'float t=clamp(.47+.45*sin(k2*4.2+1.2)+.13*cos(k2*8.),0.,1.);',
 'vec3 cobalt=mix(vec3(.005,.06,.57),vec3(.025,.425,1.05),t);',
 'cobalt+=box(k2,.12,.02,.21)*vec3(.06,.23,.22)+box(k2,-.86,.025,.18)*vec3(.02,.13,.18);',
 'cobalt+=.016*brushed;vec3 col=mix(silver,cobalt,blue);',
 'float strip=r.y*.68+r.x*.52+.22*v.y+.11*v.x;',
 'float edge=.12+.28*(r.y*.5+.5)+.55*box(strip,.26,.14,.16)+.53*box(strip,-.65,.09,.13);',
 'edge+=.16*sin(r.x*12.+v.y*3.);',
 'vec3 rim=mix(mix(vec3(.075,.092,.15),vec3(.93,.975,1.),edge),mix(vec3(.0,.008,.18),vec3(.028,.47,1.),edge*.9),blue);',
 'float chrome=box(strip,.44,.03,.16)+.75*box(strip,-.23,.03,.12)+.48*box(r.y,.77,.04,.18);',
 'rim+=vec3(.81,.9,1.)*chrome*(1.-.45*blue);',
 'float bevel=smoothstep(.76,.998,face);rim=mix(rim,col,.18*face);col=mix(rim,col,bevel);',
 'col+=vec3(.42,.58,.8)*fres;',
 'float dl=length(v.xy-vec2(light.x,light.y));col+=vec3(.07,.095,.125)*exp(-dl*dl*3.);',
 // This branch is uniform across the draw. Only calculate derivatives for
 // the wire mode or a visible interaction highlight.
 'float reflection=exp(-pow(abs(k2-.08*light.z-.41*light.x)*13.,2.));',
 'col+=mix(vec3(.13,.24,.38),vec3(.07,.19,.32),blue)*reflection*(.35+light.w);',
 'if(grid>0. || light.w>0.){',
 'vec3 g=local*9.;vec3 w=max(fwidth(g),vec3(.001));vec3 lines=1.-smoothstep(.0*w,1.05*w,abs(fract(g-.5)-.5));',
 'vec3 wire=1.-smoothstep(vec3(.0),fwidth(b)*1.35,b);',
 'float str=max(max(lines.x,lines.y),max(wire.x,max(wire.y,wire.z)));',
 'vec3 under=mix(vec3(.13,.26,.55),vec3(.018,.09,.44),blue);',
 'float mask=light.w*(1.-smoothstep(.09,.48,dl));',
 'col=mix(col,mix(under,vec3(.58,.92,1.),str),max(grid,mask*.81));}',
 'gl_FragColor=vec4(col,1.);}'
].join('\n');
function setup(){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,depth:true,preserveDrawingBuffer:false,powerPreference:'low-power'});
 if(!gl||!gl.getExtension('OES_standard_derivatives'))return null;
 const pr=gl.createProgram();
 function compile(type,code){
  const shader=gl.createShader(type);gl.shaderSource(shader,code);gl.compileShader(shader);
  gl.attachShader(pr,shader);gl.deleteShader(shader)
 }
 compile(gl.VERTEX_SHADER,vertex);
 compile(gl.FRAGMENT_SHADER,fragment);
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));
 gl.useProgram(pr);gl.enable(gl.DEPTH_TEST);
 const data=geometry(), buf=gl.createBuffer();
 gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
 for(const [key,size,offset] of [['pos',3,0],['norm',3,3],['part',1,6],['bary',3,7]]){
  const i=gl.getAttribLocation(pr,key);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,size,gl.FLOAT,false,40,offset*4)
 }
 const loc=k=>gl.getUniformLocation(pr,k),pose=loc('pose'),light=loc('light'),sep=loc('separate'),grid=loc('grid');
 return (yaw,pitch,roll,split,wire)=>{
  gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  const scale=(.746-.127*split)*(1-.075*Math.abs(Math.sin(yaw)));
  gl.uniform4f(pose,yaw,pitch,roll,scale);
  gl.uniform4f(light,dial.lightX,dial.lightY,Math.sin(time*.77),glow<.0001?0:glow);
  gl.uniform1f(sep,split);gl.uniform1f(grid,wire<.0001?0:wire);
  gl.drawArrays(gl.TRIANGLES,0,data.length/10);
  if(!frame.classList.contains('live'))frame.classList.add('live')
 }
}
let draw,initialized=false;
function init(){try{draw=setup()}catch(e){console.warn('Using the vector mark.',e.message)}}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();draw=null;frame.classList.remove('live')});
canvas.addEventListener('webglcontextrestored',()=>{init();wake()});
/* The Kimi contour field is rendered independently of the logo, at a lower cadence. */
function drawField(ctx,{width,height,time,glow,coarse,approach,dial,steps}){
 if(!ctx||!width||!height)return;
 ctx.clearRect(0,0,width,height);
 const t=time*.33,ratio=height/width;
 ctx.lineWidth=.92;ctx.strokeStyle='rgba(111,131,162,.32)';
 if(approach<=.01&&glow>.1&&!coarse){
  const gx=width*(dial.x+1)/2,gy=height*(dial.y+1)/2;
  const hot=ctx.createRadialGradient(gx,gy,0,gx,gy,width*.22);
  hot.addColorStop(0,'rgba(25,84,247,'+(.28+.48*glow)+')');hot.addColorStop(1,'rgba(111,131,162,.32)');
  ctx.strokeStyle=hot
 }
 if(approach>.01)ctx.strokeStyle="rgba(73,135,238,"+(.3+.39*approach)+")";
 ctx.beginPath();
 for(let i=-26;i<37;i++){
  const l=i/25;
  for(let j=0;j<=steps;j++){
   const s=j/steps,u=s*1.18-.09;
   const wobble=.023*Math.sin(u*8+t+l*1.7)+.015*dial.x;
   const bend=.24*Math.cos(u*4.4+.8+l*.85+t*.32)+.113*Math.cos(u*8.9+l*1.13+t*.42);
   const h=.5+l*.79+bend+wobble;
   const x=(u+.06*Math.sin(h*5-t*.38+u*2)*Math.min(1,ratio*1.6))*width;
   // Use the same warped harmonic field as the supplied Kimi background.
   const offset=u-.54;
   const fan=(.61+l*(.115+offset*offset*1.04)-.17*offset+.17*offset*offset)*height;
   // Once the curves have converged, only their x coordinates still oscillate.
   if(approach===1){
    if(j===0)ctx.moveTo(x,fan);else ctx.lineTo(x,fan);
    continue
   }
   const px=(x-width*.5)/height*7.6,py=(.5-h)*7.6;
   const qx=px+.37*Math.sin(py*.8+t*.7),qy=py+.37*Math.cos(px*.7-t*.6);
   const f=.5*Math.sin(qx+t*.6)+.45*Math.sin(qy*.85-t*.45)+.35*Math.sin((qx+qy)*.65+t*.35)+.25*Math.sin((qx-qy)*.95-t*.55);
   let y=(h+.096*Math.sin(l*3+u*3.75+t*.48)+.014*dial.y+.053*f)*height;
   if(approach)y+=(fan-y)*approach;
   if(j===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)
  }
 }
 ctx.stroke()
}
// The decorative line field is independent of the WebGL logo. Keep its
// original cadence, path and pixel density without queuing stale scroll states.
function contour(){
 const state={width,height,density,time,glow,coarse,approach,steps:phone?.budget.contour||110,dial:{x:dial.x,y:dial.y}};
 if(!worker){drawField(ctx,state);return}
 if(painting){pending=state;return}
 painting=true;worker.postMessage(state)
}
function fieldThread(){
 let surface,pen;
 self.onmessage=({data})=>{
  if(data.surface){
   surface=data.surface;
   pen=surface.getContext('2d',{willReadFrequently:true});
   if(!pen)throw Error('Canvas unavailable');
   return
  }
  if(data.park){surface.width=surface.height=1;return}
  const {width,height,density}=data,w=Math.round(width*density),h=Math.round(height*density);
  if(surface.width!==w||surface.height!==h){surface.width=w;surface.height=h}
  pen.setTransform(density,0,0,density,0,0);
  drawField(pen,data);self.postMessage(0)
 }
}
function localField(){
 worker?.terminate();worker=null;pending=null;painting=false;
 if(transferred){
  const replacement=field.cloneNode(false);
  sizes.unobserve(field);field.replaceWith(replacement);field=replacement;
  sizes.observe(field);transferred=false
 }
 ctx=field.getContext('2d');
 if(width&&height){
  field.width=fw;field.height=fh;
  ctx?.setTransform(density,0,0,density,0,0);contour()
 }
}
function startField(){
 if(reduce()||!field.transferControlToOffscreen||!window.Worker||!window.OffscreenCanvas)return localField();
 let url;
 try{
  // A self-contained worker also runs when index.html is opened from disk.
  url=URL.createObjectURL(new Blob([drawField.toString(),'\n(',fieldThread.toString(),')()'],{type:'text/javascript'}));
  worker=new Worker(url);
  worker.onerror=e=>{e.preventDefault();localField()};
  worker.onmessage=()=>{
   if(!pending){painting=false;return}
   worker.postMessage(pending);pending=null
  };
  const surface=field.transferControlToOffscreen();transferred=true;
  worker.postMessage({surface},[surface])
 }catch{localField()}finally{if(url)URL.revokeObjectURL(url)}
}
function size(){
 if(phone)quality=reduce()?1:phone.budget.logo;
 const dpr=Math.max(.9,quality*Math.min(Math.max(coarse?1:1.28,devicePixelRatio||1),coarse?1.5:1.85)),w=frame.offsetWidth;
 const side=Math.min(1470,Math.round(w*dpr));
 density=Math.min(dpr,phone&&!reduce()?1.25*quality:1.25);
 width=field.clientWidth;height=field.clientHeight;
 const w2=Math.round(width*density),h2=Math.round(height*density);
 if(canvas.width===side&&canvas.height===side&&fw===w2&&fh===h2)return;
 // The field can change height when browser chrome moves. Keep the logo's
 // drawing buffer and its current contents if its dimensions still match.
 if(canvas.width!==side||canvas.height!==side)canvas.width=canvas.height=side;
 fw=w2;fh=h2;
 if(ctx){field.width=fw;field.height=fh;ctx.setTransform(density,0,0,density,0,0)}
 contour();wake()
}
function tick(stamp){
 raf=0;
 if(!visible||doc.hidden||modal)return;
 // Leave the SVG in place for first paint. Deep links need no logo GL context.
 if(!initialized){initialized=true;init()}
 const paused=reduce();
 // A native touch scroll cancels pointer capture. Keep the mark in its
 // interactive cadence while the page is still moving under that gesture.
 const ambient=stamp-Math.max(started,activity)>2100;
 if(!paused&&stamp-last<(ambient&&!dragging?30:14)){wake();return}
 approach=paused?0:Math.min(1,scrollY/Math.max(1,innerHeight*.62));
 if(!phone&&!paused&&last&&stamp-last>46&&stamp-last<160&&quality>.68){
  if(++slow>22){quality*=.8;slow=0;size()}
 }else slow=Math.max(0,slow-.3);
 const dt=Math.min(.054,Math.max(0,(stamp-last)/1000));last=stamp;
 const smooth=paused?1:1-Math.exp(-dt*(dragging?21:7.8));
 for(const k in dial)dial[k]+=(target[k]-dial[k])*smooth;
 if(!paused)time+=dt;
 glow=paused?0:glow*Math.exp(-dt*2.3);
 const start=paused?0:Math.max(0,1-(stamp-started)/1220)**3;
 const yaw=-.4+dial.spin+dial.x*.32+.078*Math.sin(time*.65)+start*1.45;
 const pitch=.23+dial.pitch+dial.y*.23+.046*Math.sin(time*.76+.45);
 const roll=.145+.035*Math.sin(time*.77)+dial.x*.065;
 const split=Math.max(dial.split,start);
 if(approach>0&&approach<1)glow=Math.max(glow,.52*Math.sin(approach*Math.PI));
 if(draw)draw(yaw,pitch,roll,split,dial.grid);
 else fallback.style.transform='perspective(900px) rotateX('+pitch+'rad) rotateY('+yaw+'rad) rotate(-.145rad)';
 if(stamp-contourAt>(phone?.light?82:65)||paused){contourAt=stamp;contour()}
 if(!paused)wake();
}
// Pause the GPU when a dialog covers the logo, including nested film players.
let modal=false;
const checkDialogs=()=>{modal=!!doc.querySelector('dialog[open]');if(!modal)wake()};
const observer=new MutationObserver(checkDialogs);
for(const dialog of doc.querySelectorAll('dialog'))observer.observe(dialog,{attributes:true,attributeFilter:['open']});
function wake(){if(visible&&!doc.hidden&&!modal&&!raf)raf=requestAnimationFrame(tick)}
const home=()=>{target.spin=target.pitch=0;wake()};
const center=()=>{target.x=target.y=target.lightX=target.lightY=0;wake()};
doc.addEventListener('nc-motion',center);
doc.addEventListener('visibilitychange',()=>{
 if(!coarse){wake();return}
 if(doc.hidden){
  cancelAnimationFrame(raf);raf=0;pending=null;
  if(worker)worker.postMessage({park:true});
  else if(ctx)field.width=field.height=1;
  canvas.width=canvas.height=1;
  fw=fh=0
 }else{size();wake()}
});
const sizes=new ResizeObserver(size);
sizes.observe(frame);sizes.observe(field);startField();
new IntersectionObserver(entries=>{
 visible=entries[entries.length-1].isIntersecting;
 // Update the drawing buffer on entry, never midway through a drag.
 if(phone&&visible&&!doc.hidden)size();
 wake()
}).observe(frame);
const opening=frame.closest('.opening');
if(coarse&&opening)new IntersectionObserver(entries=>{
 opening.classList.toggle('away',!entries[entries.length-1].isIntersecting)
},{rootMargin:'160px 0px'}).observe(opening);
if(coarse)addEventListener('scroll',()=>{if(visible&&!modal)activity=performance.now()},{passive:true});
doc.addEventListener('pointermove',e=>{
 if(modal||dragging||!visible||e.pointerType==='touch'||reduce())return;
 activity=performance.now();
 if(e.target.closest("#object"))glow=Math.min(1,glow+.165);
 target.x=2*e.clientX/innerWidth-1;target.y=2*e.clientY/innerHeight-1;
 const rect=frame.getBoundingClientRect();
 target.lightX=2.6*((e.clientX-rect.left)/rect.width-.5);
 target.lightY=2.6*(.5-(e.clientY-rect.top)/rect.height);
},{passive:true});
doc.documentElement.addEventListener('pointerleave',center);
frame.addEventListener('pointerdown',e=>{
 if(e.button!==0||!e.isPrimary)return;
 activity=performance.now();dragging={id:e.pointerId,x:e.clientX,y:e.clientY,s:target.spin,p:target.pitch};
 frame.setPointerCapture(e.pointerId);
});
frame.addEventListener('pointermove',e=>{
 if(!dragging||e.pointerId!==dragging.id)return;
 target.lightX=(e.clientX-dragging.x)*3/frame.clientWidth;
 target.lightY=(dragging.y-e.clientY)*3/frame.clientHeight;
 glow=.54;
 target.spin=dragging.s+(e.clientX-dragging.x)*6/frame.clientWidth;
 target.pitch=Math.max(-1.25,Math.min(1,dragging.p+(e.clientY-dragging.y)*3/frame.clientWidth));
 wake()
});
frame.addEventListener('lostpointercapture',e=>{
 if(!dragging)return;
 if(Math.abs(e.clientX-dragging.x)<5&&Math.abs(e.clientY-dragging.y)<5)home();
 dragging=null;center();wake()
});
frame.addEventListener('dblclick',home);
frame.addEventListener('keydown',e=>{
 const dir={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1}[e.key];
 if(e.key==='Home'||e.key==='Enter')home();
 else if(dir){if(/Up|Down/.test(e.key))target.pitch+=dir*.23;else target.spin+=dir*.35;wake()}
 else return;
 e.preventDefault()
});
modes.forEach((el,i)=>el.addEventListener('click',()=>{
 activity=performance.now();modes.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 target.grid=+(i===1);target.split=+(i===2);frame.dataset.mode=String(i);home()
}));
// The initial ResizeObserver notification runs after translated content is
// laid out. Avoid forcing a second synchronous page layout during script load.
})();
