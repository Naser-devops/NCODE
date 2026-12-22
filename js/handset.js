/* Shared phone rendering budget. Never infer a phone from a narrow window alone. */
(() => {
 'use strict';
 const side=Math.min(screen.width||innerWidth,screen.height||innerHeight);
 if(side>=600||!matchMedia('(pointer:coarse)').matches)return;

 const root=document.documentElement;
 const limited=navigator.deviceMemory<=2||navigator.hardwareConcurrency<=2;
 const ceiling=limited?1:2;
 let level=limited?0:1,frame=0,last=0,elapsed=0,samples=0,late=0,good=0;
 let moved=0,changed=0;
 const tiers=[
  {logo:.78,depth:.84,particles:.68,contour:74},
  {logo:.86,depth:.91,particles:.81,contour:90},
  {logo:1,depth:1,particles:1,contour:110}
 ];
 window.NcodePhone={
  get budget(){return tiers[level]},
  get light(){return level===0},
  get full(){return level===2}
 };
 root.classList.add('handset');
 function reset(){
  last=elapsed=samples=late=0;
  cancelAnimationFrame(frame);frame=0
 }
 // Only sample real scrolling. Idle logo animation, hidden tabs and clicks
 // are not a measure of the frame budget available to the next scene.
 function tick(now){
  frame=0;
  if(document.hidden||root.classList.contains('still')||now-moved>105){reset();return}
  const dt=now-last;
  if(last&&dt>0&&dt<400){
   elapsed+=dt;samples++;
   if(dt>25)late++;
   if(elapsed>=520){
    const cost=elapsed/samples;
    const busy=cost>23||late>samples*.24;
    good=!busy&&cost<18.6&&late<=samples*.06?good+1:0;
    // Downgrade promptly; require four smooth windows to move back up.
    if(busy&&level>0&&now-changed>700){level--;changed=now}
    else if(good>=4&&level<ceiling&&now-changed>2300){level++;changed=now;good=0}
    elapsed=samples=late=0
   }
  }
  last=now;frame=requestAnimationFrame(tick)
 }
 addEventListener('scroll',()=>{
  if(document.hidden||root.classList.contains('still'))return;
  moved=performance.now();
  if(!frame)frame=requestAnimationFrame(tick)
 },{passive:true});
 document.addEventListener('visibilitychange',reset);
 document.addEventListener('nc-motion',reset)
})();
