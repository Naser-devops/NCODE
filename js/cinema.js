/* NCODE Cinema. Native scroll is the timeline. No wheel listener or scroll lock. */
'use strict';
window.NcodeCinema=function({translate:T,icon,open}){
 const films=[
  {id:'matrix',name:['Matrix','Matrix'],cut:['Matrix','Matrix'],time:33,
   genre:['Product CGI','إعلان ثلاثي الأبعاد'],
   story:['From wireframe to ice-cold watermelon. Five flavours in one concept film.','من المجسّم الأول لعلبة بطيخ مثلّجة. خمس نكهات في إعلان تخيّلي واحد.']},
  {id:'world',name:['A World in Your Hand','عالم بكفّ إيدك'],cut:['A World in Your Hand','عالم بكفّ إيدك'],time:29,
   genre:['3D studio film','فيلم الاستوديو ثلاثي الأبعاد'],
   story:['A city unfolds from a phone. A restaurant, a perfumery and a tower come to life.','مدينة تطلع من شاشة تلفون. مطعم ومتجر عطور وبرج، كل واحد بحكايته.']},
  {id:'blk',name:['BLK','BLK'],cut:['BLK','BLK'],time:22,
   genre:['Rhythmic editing','مونتاج إيقاعي'],
   story:['A different cup on every beat. Can you pause on the matcha?','مع كل ضربة إيقاع، كوب جديد. بتقدر توقّف الفيديو على الماتشا؟']}
 ];
 const root=document.documentElement, section=document.getElementById('films');
 const $=q=>section.querySelector(q);
 const pin=$('.cinema-pin'),set=$('.cinema-set'),aperture=$('.cinema-aperture'),
       screen=$('.cinema-projection'),watch=$('.cinema-watch'),hold=$('.cinema-hold'),
       movie=document.getElementById('movie'),rail=$('#screenings'),info=$('.cinema-copy');
 const connection=navigator.connection;
 const phone=window.NcodePhone;
 const showThumbs=matchMedia('(min-width:981px) and (min-height:640px)');
 const portrait=matchMedia('(max-width:600px) and (min-height:600px) and (max-aspect-ratio:3/5) and (min-resolution:2dppx)');
 const light=()=>connection?.saveData || /(^|-)2g/.test(connection?.effectiveType||'');
 const still=()=>root.classList.contains('still');
 const rtl=()=>root.dir==='rtl';
 const nn=n=>String(n).padStart(2,'0');
 let index=0, current=null, active=false, near=false, paused=false, hidden=false;
 let preview=null, pending=0, raf=0, failed=false, animations=[], restore=null;
 const tabs=films.map((f,i)=>{
  const b=document.createElement('button');
  b.className='film-item';b.type='button';
  b.innerHTML='<span aria-hidden="true" dir="ltr">'+nn(i+1)+ '</span><img alt="" width="46" height="46" loading="lazy" decoding="async" data-thumb="'+f.id+'"><bdi></bdi><time dir="ltr" aria-hidden="true">00:'+nn(f.time)+'</time>';
  b.onclick=()=>choose(i);rail.append(b);return b
 });
 // Each button opens the existing player at its still's source timestamp.
 const timestamps=[[4,14,23],[5,12,22],[3,10,14]];
 const rushes=timestamps[0].map(()=>{
  const b=document.createElement('button');b.type='button';b.setAttribute('aria-haspopup','dialog');
  b.innerHTML='<img alt="" width="72" height="95" decoding="async" loading="lazy"><span dir="ltr"></span>';
  b.onclick=view;$('.rushes').append(b);return b
 });
 let lastCuts='';
 function cuts(){
  const key=[index,rtl(),near||active,light()].join('/');
  if(lastCuts===key)return;
  lastCuts=key;
  rushes.forEach((b,i)=>{
   const t=timestamps[index][i],src='films/cut-'+films[index].id+'-'+t+'.jpg';
   b.dataset.time=String(t);b.lastElementChild.textContent='00:'+nn(t);
   b.setAttribute('aria-label',T('Play from ','شغّل من الثانية ')+t+T(' seconds',''));
   if((near||active)&&!light()&&b.firstElementChild.getAttribute('src')!==src)b.firstElementChild.src=src
  });
  $('.rushes').hidden=light()
 }
 const total=films.length;
 const [prev,next]=section.querySelectorAll('.cinema-nav button');
 prev.onclick=()=>choose(index-1);
 next.onclick=()=>choose(index+1);
 const canMove=()=>active&&!hidden&&!document.hidden&&!movie.open&&!document.querySelector('dialog[open]')&&!paused&&!still()&&!light();
 function controls(){
  hold.hidden=still()||light()||failed;
  const label=paused?T('Resume preview','تابع المعاينة'):T('Pause preview','أوقف المعاينة');
  hold.title=label;hold.setAttribute('aria-label',label);
  hold.innerHTML=icon(paused?'play':'pause')
 }
 // Saturation-weighted samples from our three local loop files. No live pixel reads.
 const lighting={
  matrix:['157 66 22','195 26 24','205 26 26','204 26 26','201 28 28','192 46 50','93 133 142','87 143 151','88 143 152','94 138 146'],
  world:['70 78 117','76 96 132','129 117 113','119 115 115','103 114 125','85 84 106','75 96 147','80 98 136','61 109 174','92 111 146'],
  blk:['173 125 46','175 84 49','168 102 32','176 121 41','185 76 54','185 106 47','163 87 33','177 100 47','167 117 44','168 113 41']
 };
 const spill=$('.cinema-lights');
 function pause(){
  spill.style.removeProperty('--spill');
  clearTimeout(pending);pending=0;
  pin.classList.remove('cinema-live','cinema-frozen');
  if(preview){
   const node=preview;preview=null;
   node.pause();node.remove();node.removeAttribute('src');node.load()
  }
 }
 function sync(){
  // User pause freezes the current frame. Leaving the stage releases the decoder.
  if(paused&&active&&preview&&!document.hidden&&!hidden&&!movie.open&&!still()&&!light()){
   preview.pause();pin.classList.add('cinema-frozen');return
  }
  pin.classList.remove('cinema-frozen');
  if(!canMove()||failed){pause();return}
  pin.classList.add('cinema-live');
  if(preview?.paused){
   const v=preview;
   v.play().catch(()=>{if(v===preview&&!paused){failed=true;pause();controls()}});
   return
  }
  if(preview||pending||!current)return;
  // Let rapid scrolling/selection settle before requesting even the small clip.
  const startPreview=()=>{
   pending=0;
   if(!canMove()||!current)return;
   // During a fling avoid starting a decoder for a shot that's already
   // leaving. Never pause a playing loop, and start promptly once settled.
   const remaining=deferUntil-performance.now();
   if(remaining>0){
    pending=setTimeout(startPreview,Math.max(32,Math.ceil(remaining)));return
   }
   const v=preview=document.createElement('video');
   v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;
   v.setAttribute('aria-hidden','true');v.disablePictureInPicture=true;
   const fallback=()=>{if(preview===v&&!paused){failed=true;pause();controls()}};
   v.onerror=fallback;
   v.onplaying=()=>{if(preview===v)v.classList.add('is-playing')};
   const track=lighting[current];
   let cue=-1;
   v.ontimeupdate=()=>{
    if(v!==preview||!canMove()||!v.duration)return;
    const at=Math.min(9,Math.floor(10*v.currentTime/v.duration));
    if(at!==cue){spill.style.setProperty('--spill','rgb('+track[at]+')');cue=at}
   };
   // Choose once per preview, never restart a playing decoder on a tier change.
   const folder=phone&&!phone.full?'films/handset/':'films/';
   v.src=folder+current+'-loop.mp4';aperture.append(v);
   v.play().catch(fallback)
  };
  pending=setTimeout(startPreview,190)
 }
 hold.onclick=()=>{paused=!paused;controls();sync()};
 function loadThumbs(){
  if(!showThumbs.matches||(!near&&!active))return;
  tabs.forEach(t=>{const film=t.querySelector("img[data-thumb]");if(film&&!film.hasAttribute("src"))film.src="films/"+film.dataset.thumb+".webp"});
 }
 // Use the full-height 78% crop only where its outer edges are offscreen.
 // Restore the landscape source on rotation, without replacing the player.
 function background(plate,id){
  if(!plate||!id)return;
  if(portrait.matches&&!light()){
   plate.removeAttribute('srcset');
   const folder=phone&&!phone.full?'art/handset/':'art/mobile/';
   plate.src=folder+id+'-world.webp'
  }else{
   plate.sizes='100vw';
   if(!light())plate.srcset='art/'+id+'-world-sm.webp 820w, art/'+id+'-world.webp 1672w';
   else plate.removeAttribute('srcset');
   plate.src='art/'+id+'-world-sm.webp'
  }
 }
 showThumbs.addEventListener?.('change',loadThumbs);
 portrait.addEventListener?.('change',()=>background(set.lastElementChild,current));
 let loadId=0;
 function loadArt(direction=0){
  cuts();loadThumbs();
  const id=films[index].id;
  if(current===id)return;
  current=id;
  const request=++loadId;
  const poster=new Image();poster.alt='';poster.draggable=false;
  // Keep the previous plate visible until the incoming poster has decoded.
  poster.decoding='async';
  poster.onload=async()=>{
   if(request!==loadId)return;
   try{await poster.decode?.()}catch{}
   if(request!==loadId||!poster.naturalWidth)return;
   const prior=[...aperture.querySelectorAll('img')];
   aperture.insertBefore(poster,aperture.querySelector('video'));
   const clear=()=>prior.forEach(p=>p.remove());
   if(!prior.length||!direction||!canMove()||!poster.animate){clear();return}
   if(phone?.light){
    const fade=poster.animate([{opacity:.12,transform:'translateX('+(direction*6)+'%)'},{opacity:1,transform:'none'}],
     {duration:250,easing:'ease-out'});
    fade.onfinish=fade.oncancel=clear;animations.push(fade);
    return
   }
   const side=direction>0?'100%':'0%', seam=direction>0?'92%':'8%';
   const reveal=poster.animate([
    {clipPath:'polygon('+seam+' 0,'+side+' 0,'+side+' 100%,'+side+' 100%)',transform:'scale(1.09)'},
    {clipPath:'polygon(0 0,100% 0,100% 100%,0 100%)',transform:'scale(1)'}
   ],{duration:395,easing:'cubic-bezier(.16,.76,.18,1)'});
   reveal.onfinish=reveal.oncancel=clear;animations.push(reveal)
  };
  poster.src='films/'+id+'.webp';
  const plate=new Image();plate.alt='';plate.decoding='async';
  // Keep the old environment only until the active replacement has decoded.
  const old=set.lastElementChild;
  plate.onload=async()=>{
   try{await plate.decode?.()}catch{}
   if(id!==current||plate!==set.lastElementChild)return;
   plate.classList.add('is-lit');
   if(old){
    if(!canMove())old.remove();
    else setTimeout(()=>{if(old!==set.lastElementChild)old.remove()},500)
   }
  };
  plate.onerror=()=>{
   if(id!==current||set.lastElementChild!==plate)return;
   if(plate.src.includes('/mobile/')||plate.src.includes('/handset/'))plate.src='art/'+id+'-world-sm.webp';
   else set.replaceChildren()
  };
  background(plate,id);
  if(old)set.replaceChildren(old,plate);else set.append(plate)
 }
 function write(){
  const f=films[index],name=T(...f.name);
  pin.dataset.scene=f.id;cuts();
  $('.cinema-count b').textContent=nn(index+1);
  const heading=$('#cinema-name');
  heading.textContent=name;heading.lang=f.id==='world'&&rtl()?'ar':'en';heading.dir='auto';
  $('.cinema-meta span').textContent=T(...f.genre);
  const time=$('.cinema-meta time');
  time.dateTime='PT'+f.time+'S';time.textContent='00:'+nn(f.time);
  $('.cinema-story').textContent=T(...f.story);
  screen.setAttribute('aria-label',T('Watch film','شاهد الفيلم')+' · '+name);
  tabs.forEach((button,i)=>{
   const label=T(...films[i].cut),title=button.querySelector('bdi');
   if(title.textContent!==label)title.textContent=label;
   const state=i===index?'true':'false';
   if(button.getAttribute('aria-current')!==state)button.setAttribute('aria-current',state);
   const aria=label+' · '+(i+1)+T(' of ',' من ')+total;
   if(button.getAttribute('aria-label')!==aria)button.setAttribute('aria-label',aria)
  });
  controls()
 }
 function cancelCuts(){animations.forEach(a=>a.cancel());animations=[]}
 function cut(dir){
  cancelCuts();
  if(!canMove()||!pin.animate)return;
  if(phone?.light){
   animations=[info.animate([{opacity:.25,transform:'translateY('+(dir*12)+'px)'},{opacity:1,transform:'none'}],
    {duration:260,easing:'ease-out'})];
   return
  }
  const options={duration:440,easing:'cubic-bezier(.16,.76,.18,1)'};
  animations=[
   info.animate([{opacity:.2,transform:'translateY('+(dir*18)+'px)',clipPath:'inset(0 0 35%)'},
                 {opacity:1,transform:'none',clipPath:'inset(0)'}],{...options,duration:345}),
   set.animate([{transform:'translate3d('+(dir*1.8)+'%,0,0) scale(1.05)'},{transform:'none'}],{...options,duration:560})
  ]
 }
 function select(i,dir){
  if(index===i)return;
  const sign=dir||Math.sign(i-index);
  pause();failed=false;index=i;write();
  if(near||active)loadArt(sign*(rtl()?-1:1));
  cut(sign*(rtl()?-1:1));sync()
 }
 let geometry=null,previousOffset=null,stamp=0,deferUntil=0;
 function timeline(){
  const y=scrollY;
  if(!geometry){
   const r=section.getBoundingClientRect(),top=parseFloat(getComputedStyle(pin).top)||0;
   const distance=Math.max(0,r.height-pin.getBoundingClientRect().height);
   geometry={start:y+r.top-top,stride:distance/total}
  }
  return {offset:y-geometry.start,stride:geometry.stride}
 }
 function remeasure(){geometry=null;previousOffset=null;queue()}
 function readScroll(){
  raf=0;
  if(!near||movie.open)return;
  const {offset,stride}=timeline();
  if(stride<2)return;
  // Track time to traverse a screening, independent of device model or DPR.
  const now=performance.now(),dt=now-stamp;
  if(previousOffset!==null&&offset!==previousOffset&&dt>0){
   const leaving=offset<0||offset>total*stride;
   const rushing=Math.abs(offset-previousOffset)*(phone?1750:1050)>stride*dt;
   if(leaving||rushing||phone?.light)deferUntil=now+(phone?280:220)
  }
  previousOffset=offset;stamp=now;
  const i=Math.max(0,Math.min(total-1,Math.floor(offset/stride)));
  select(i);
  if(active&&!still()&&!light()&&!paused){
   const t=Math.max(-.5,Math.min(.5,offset/stride-index-.5));
   const shift='0 '+(t*-2.4).toFixed(2)+'%';
   // The outgoing plate is already fading. Move only the visible one.
   if(phone){
    if(set.lastElementChild)set.lastElementChild.style.translate=shift
   }else for(const image of set.children)image.style.translate=shift
  }
 }
 function queue(){if(!raf&&near)raf=requestAnimationFrame(readScroll)}
 function choose(i){
  const target=(i+total)%total;
  deferUntil=0;previousOffset=null;
  const {offset,stride}=timeline();
  // A click or swipe lands in the middle of its own native scroll interval.
  // Subsequent scrolling continues from exactly that film, in either direction.
  if(stride>1&&(target!==index||offset<0||offset>stride*total)){
   scrollBy({top:(target+.5)*stride-offset,behavior:'instant'})
  }
  select(target,Math.sign(i-index));
  if(tabs.includes(document.activeElement))tabs[target].focus({preventScroll:true})
 }
 section.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  const d=rtl()?-1:1;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   e.preventDefault();choose(index+(e.key==='ArrowRight'?d:-d))
  }else if(rail.contains(e.target)&&['Home','End'].includes(e.key)){
   e.preventDefault();choose(e.key==='Home'?0:total-1)
  }
 });
 let swipe=null, suppress=0;
 pin.addEventListener('touchstart',e=>{
  swipe=e.touches.length===1?e.touches[0]:null;suppress=0
 },{passive:true});
 pin.addEventListener('touchcancel',()=>{swipe=null},{passive:true});
 pin.addEventListener('touchend',e=>{
  if(!swipe||e.touches.length)return;
  const touch=e.changedTouches[0],dx=touch.clientX-swipe.clientX,dy=touch.clientY-swipe.clientY;
  swipe=null;
  if(Math.abs(dx)<42||Math.abs(dx)<Math.abs(dy)*1.55)return;
  suppress=performance.now()+460;
  choose(index+Math.sign(dx)*(rtl()?1:-1))
 },{passive:true});
 pin.addEventListener('click',e=>{
  if(e.detail&&performance.now()<suppress){e.preventDefault();e.stopPropagation()}
 },true);
 function view(e){
  if(movie.open)return;
  restore={button:e.currentTarget,y:scrollY,x:scrollX};
  open(films[index].id,T(...films[index].name),Number(e.currentTarget.dataset.time)||0)
 }
 screen.onclick=watch.onclick=view;
 function enterPlayer(v,id){
  movie.classList.toggle('cinema-player',!!id);
  v.addEventListener('error',()=>{
   if(!movie.open||!v.isConnected||!v.hasAttribute('src'))return;
   const retry=document.createElement('a');
   retry.className='cinema-link';retry.href=v.src;
   retry.textContent=T('Open film directly','افتح ملف الفيلم مباشرة');
   retry.target='_blank';retry.rel='noopener';movie.append(retry)
  },{once:true})
 }
 function leavePlayer(){
  if(!restore)return;
  movie.classList.remove('cinema-player');movie.querySelector('.cinema-link')?.remove();
  const {button,x,y}=restore;restore=null;
  button.focus({preventScroll:true});
  scrollTo({left:x,top:y,behavior:'instant'});sync();queue()
 }
 function visibility(on){
  if(on===active)return;active=on;
  if(on){readScroll();loadArt();sync()}
  else {pause();cancelCuts()}
 }
 if('IntersectionObserver' in window){
  new IntersectionObserver(entries=>{
   near=entries[entries.length-1].isIntersecting;
   if(near){geometry=null;readScroll();loadArt()}
   else visibility(false)
  },{rootMargin:'220px 0px'}).observe(section);
  new IntersectionObserver(entries=>{
   visibility(entries[entries.length-1].intersectionRatio>=.24)
  },{threshold:[0,.24]}).observe(pin)
 }else{
  near=true;readScroll();loadArt();
  const check=()=>{const r=pin.getBoundingClientRect();visibility(r.bottom>0&&r.top<innerHeight)};
  addEventListener('scroll',check,{passive:true});check()
 }
 addEventListener('scroll',queue,{passive:true});
 addEventListener('resize',remeasure);
 if(window.ResizeObserver){
  const sizes=new ResizeObserver(remeasure);
  for(const el of [section,pin,document.getElementById('work'),document.querySelector('.opening')])if(el)sizes.observe(el)
 }
 addEventListener('blur',()=>{hidden=true;pause()});
 addEventListener('focus',()=>{hidden=false;sync()});
 addEventListener('pagehide',pause);
 addEventListener('pageshow',sync);
 document.addEventListener('visibilitychange',sync);
 document.addEventListener('nc-motion',()=>{cancelCuts();controls();sync();remeasure()});
 connection?.addEventListener?.('change',()=>{controls();sync()});
 for(const d of document.querySelectorAll('dialog'))new MutationObserver(sync).observe(d,{attributeFilter:['open']});
 movie.addEventListener('close',sync);
 return {pause,localize(){write();queue()},enterPlayer,leavePlayer}
};
