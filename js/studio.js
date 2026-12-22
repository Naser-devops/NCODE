(() => {
'use strict';
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const root=document.documentElement, projects=window.NCODE_PROJECTS, collab=window.NCODE_COLLAB;
const head=$('.top'),menu=$('#menu'),search=$('#search'),category=$('#category');
const detail=$('#detail'),movie=$('#movie');
let video=$('#movie video');
const pref=matchMedia('(prefers-reduced-motion: reduce)');
const langKey='nc-lang',motionKey='nc-motion';
const save=(key,val)=>{try{localStorage.setItem(key,val)}catch{}};
let ar=root.lang==='ar';
const T=(en,arabic)=>ar?arabic:en;
const S=(name,c='')=>'<svg aria-hidden="true" class="'+c+'"><use href="#'+name+'"/></svg>';
const repo=p=>'https://github.com/'+(p[0].includes('/')?'':'Naser-devops/')+p[0];
const path=id=>'assets/'+id+(id.includes('.')?'':'.webp');
function external(url,label,c='line-link'){
 return '<a rel="noopener" target="_blank" class="'+c+'" href="'+url+'">'+label+S('arr')+'</a>'
}
function label(el,en,arabic){el.setAttribute('aria-label',T(en,arabic))}
const groups={
 all:['All disciplines','كل المجالات'],
 web:['Web experiences','مواقع ومنصات'],
 cloud:['Cloud infrastructure','بنية سحابية']
};
const thumbnails={
 web:'M2 4h20v16H2zm0 5h20M5 6.5h.01m3 0h.01M9 9v11',
 cloud:'M6 17a4.5 4.5 0 1 1-.4-9A7 7 0 0 1 19 9a4 4 0 1 1-1 8M8 13l4-4 4 4m-4-4v12'
};
const thumb=p=>'<span class="thumb">'+(p[6]?'<img alt="" loading="lazy" decoding="async" src="'+path(p[6]==='abjad'?p[6]:p[6]+'-sm')+'">':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+thumbnails[p[2]]+'"/></svg>')+'</span>';
const featured=[0,1,2,4,5,3].map(i=>projects[i]);
const works=[...featured,...projects.filter(p=>!featured.includes(p)),collab];
const panoramic=id=>id==='tower'||id==='yalla';
function stage(p,full=false){
 const id=p[6];
 const sizes='(max-width:850px) 94vw, '+(full?'min(70vw, 106svh)':'59vw');
 const actual='<img class="interface" alt="" loading="'+(full?'eager':'lazy')+'" decoding="async" src="'+path(id)+'" srcset="'+path(id+'-sm')+' 750w, '+path(id)+' 1440w" sizes="(max-width:850px) 53vw, 33vw">';
 const layer=panoramic(id)
  ?'<span class="wordmark">'+(id==='tower'?'<small>THE DIGITAL</small>TOWER':'YALLA<span>CAR</span>')+'</span>'
  :'<span class="display">'+actual+'</span>';
 return '<span class="scene scene-'+id+'" aria-hidden="true" dir="ltr">'+
  '<img alt="" class="plate" loading="'+(full?'eager':'lazy')+'" decoding="async" src="art/'+id+'.webp" srcset="art/'+id+'-sm.webp 820w, art/'+id+'.webp '+(panoramic(id)?1920:1536)+'w" sizes="'+sizes+'">'+layer+'</span>'
}
const still=()=>root.classList.contains('still');
let origin=null,unmount=null,book=null,current=null,opening=null,closing=false,viaBrowser=false;
const bar=$('#detail .modal-bar'),inside=$('#inside');
function clearScene(){
 opening?.cancel();opening=null;detail.querySelectorAll(".case-transfer").forEach(x=>x.remove());
 unmount?.();unmount=null;book=null;
 if(movie.open)movie.close();
 if($('#brief').open)$('#brief').close();
 bar.querySelector('.nc-tools')?.remove();
 detail.querySelector('.nc-return')?.remove();
 detail.removeAttribute('aria-labelledby');
 inside.replaceChildren()
}
function rectangle(el){
 if(!el?.isConnected)return null;
 const target=el.closest('#work')?$('#work-open'):el.querySelector('.thumb')||el;
 if(!target)return null;
 const r=target.getBoundingClientRect();
 if(!r.width||r.bottom<5||r.top>innerHeight-5)return null;
 return 'inset('+Math.max(0,r.top)+'px '+Math.max(0,innerWidth-r.right)+'px '+Math.max(0,innerHeight-r.bottom)+'px '+Math.max(0,r.left)+'px)'
}
// Animate a copy of the actual gallery photograph into the project art.
function driftPhoto(back=false){
 const from=$('#work-open .plate, #work-open .repository-art'),to=inside.querySelector('.cs-cover,.sh-scene img,.note-visual img');
 if(!origin?.work||origin.project!==current||!from||!to||!from.complete||still()||!detail.animate)return;
 const start=from.getBoundingClientRect(),dest=to.getBoundingClientRect();
 if(!start.width||!dest.width||dest.bottom<60||dest.top>innerHeight)return;
 const overlay=document.createElement('img');overlay.alt='';overlay.src=from.currentSrc||from.src;
 overlay.className='case-transfer';overlay.setAttribute('aria-hidden','true');
 Object.assign(overlay.style,{left:start.left+'px',top:start.top+'px',width:start.width+'px',height:start.height+'px'});
 detail.append(overlay);
 const move='translate3d('+(dest.left-start.left)+'px,'+(dest.top-start.top)+'px,0) scale('+(dest.width/start.width)+','+(dest.height/start.height)+')';
 const transfer=overlay.animate([{opacity:1,transform:'none'},{opacity:.88,offset:.32},{opacity:0,transform:move}],{
  direction:back?'reverse':'normal',duration:back?275:540,easing:back?'cubic-bezier(.25,.1,.5,.95)':'cubic-bezier(.18,.71,.22,1)'});
 transfer.onfinish=transfer.oncancel=()=>overlay.remove()
}
function revealStory(clip,swap){
 if(still()||!detail.animate)return;
 const entry=clip?[{clipPath:clip,opacity:.7},{clipPath:'inset(0px)',opacity:1}]:
 swap?[{clipPath:ar?'inset(0 0 0 100%)':'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}]:[{opacity:.74},{opacity:1}];
 opening=detail.animate(entry,{duration:clip?550:swap?410:200,easing:'cubic-bezier(.19,.81,.2,1)'});
 const visual=detail.querySelector('.cs-cover');
 if(visual&&detail.scrollTop<12)visual.animate([{transform:'scale(1.09)'},{transform:'scale(1)'}],{duration:780,easing:'cubic-bezier(.15,.76,.18,1)'})
}
function capture(source){
 const r=source.getBoundingClientRect();
 return {source,repo:source.dataset.repo,example:source.dataset.example,y:scrollY,offset:r.top,work:source.closest('#work')?gallery.bookmark():null,hash:location.hash}
}
function getOrigin(){
 if(!origin)return;
 if(origin.source.isConnected)return origin.source;
 if(origin.work)return $('#work .case-open')||$('#work-open');
 if(origin.repo)return all('#list .row').find(b=>b.dataset.repo===origin.repo);
 if(origin.example)return all('[data-example]').find(b=>b.dataset.example===origin.example)
}
function languageInCase(){
 const ratio=detail.scrollTop/Math.max(1,detail.scrollHeight-detail.clientHeight),p=current,state=book?.state();
 ar=!ar;save(langKey,ar?'ar':'en');language();
 paintProject(p);
 if(p[6]==='stack')return;
 if(state)book?.resume(state);
 detail.scrollTop=ratio*Math.max(0,detail.scrollHeight-detail.clientHeight);
 $('.nc-lang')?.focus({preventScroll:true})
}
function barTools(){
 const tools=document.createElement('div');tools.className='nc-tools';
 tools.innerHTML='<button class="nc-lang" aria-label="'+T('Switch to Arabic','التبديل للإنجليزية')+'">'+T('عربي','EN')+'</button>'+
 '<button class="nc-link" aria-label="'+T('Copy project link','نسخ رابط المشروع')+'"><svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l2-2"/></svg></button>'+
 '<div class="nc-share" hidden><span role="status"></span><input readonly dir="ltr" aria-label="'+T('Project link','رابط المشروع')+'"></div>';
 bar.insertBefore(tools,bar.querySelector('.close'));
 $('.nc-lang').onclick=languageInCase;
 const panel=$('.nc-share'),input=panel.querySelector('input'),share=$('.nc-link');
 share.onclick=async()=>{
  if(!panel.hidden){panel.hidden=true;return}
  const local=location.protocol==='file:';let ok=false;
  if(!local)try{await navigator.clipboard.writeText(location.href);ok=true}catch{}
  if(!panel.isConnected)return;
  input.value=location.href;input.hidden=ok;panel.hidden=false;
  panel.querySelector('span').textContent=local?T('Local preview link','رابط معاينة محلي'):ok?T('Link copied','تم نسخ الرابط'):T('Select and copy','حدّد وانسخ الرابط');
  if(!ok){input.focus();input.select()}
  else setTimeout(()=>panel.hidden=true,1900)
 };
 tools.addEventListener('focusout',e=>{if(!tools.contains(e.relatedTarget))panel.hidden=true})
}
// A single film connects these three builds. The start points come from its captions.
function worldCut(id){
 const t={stack:6.97,velora:11.25,tower:15.31}[id];if(t==null)return;
 const block=document.createElement('div');block.className='cut-world';
 const trigger='<button type="button" data-at="'+t+'" aria-haspopup="dialog">'+S('play')+T('Play from','شغّل من')+' <bdi>0:'+String(Math.floor(t)).padStart(2,'0')+'</bdi></button>';
 block.innerHTML='<div><h4>'+T('From site to screen','من الموقع للفيلم')+'</h4><p>'+T('See how this project appears in our studio film, A World in Your Hand.','شوف كيف ظهر المشروع بفيلم الاستوديو «عالم بكفّ إيدك».')+'</p>'+trigger+'</div>'+
 '<div class="cuts" dir="ltr">'+[0,1,2].map(i=>'<img width="320" height="569" src="films/frame-'+id+i+'.webp" alt="" loading="lazy">').join('')+'</div>';
 const btn=block.querySelector('button');
 btn.onclick=()=>{
  all('#inside video').forEach(v=>v.pause());
  playFilm('world',T('A World in Your Hand','عالم بكفّ إيدك'),t)
 };
 (id==='stack'?$('#sh-talk'):$('.cs-ask')).before(block)
}
function paintProject(p){
 const id=journey.key(p),index=works.indexOf(p),next=works[(index+1)%works.length];
 clearScene();current=p;detail.setAttribute('aria-labelledby','detail-title');
 journey.rememberWork(id);
 document.title=p[1]+' · NCODE DIGITAL';
 label($('.modal-bar .close'),'Close project and return','أغلق المشروع وارجع');
 detail.className='case art-'+id+(index>=6?' field-study':id==='stack'?'':' chapter');
 if(id==='stack'){
  unmount=window.NcodeStack({detail,T,S,ig:$('.contact-links .pill').href,repo:repo(p),live:p[10],next:next[1],
   advance:button=>showProject(next,button),switchLanguage:languageInCase});
  const back=document.createElement('button');back.className='nc-return';back.type='button';
  back.innerHTML=S('down')+T('Back','رجوع');back.onclick=closeProject;bar.prepend(back);worldCut(id);
  return
 }
 barTools();
 {
  $('#modal-label').innerHTML='<bdi dir="ltr">'+String(index+1).padStart(2,'0')+' / 11</bdi>';
  const back=document.createElement('button');back.className='nc-return';back.type='button';
  back.innerHTML=S('down')+T('Back','رجوع');back.onclick=closeProject;bar.prepend(back);
  if(index>=6){
   book=window.NcodeFieldnotes({p,id,next,inside,T,S,path,external,repo,advance:showProject,diagram:gallery.diagram,still});
  }else book=window.NcodeChapters({detail,p,id,T,S,external,repo,path,next:{p:next,index:works.indexOf(next)},advance:showProject,switchLanguage:languageInCase,still});
  unmount=()=>book.clear();worldCut(id)
 }
 if(!detail.open)detail.showModal();
 detail.scrollTop=0;$('.modal-bar .close').focus({preventScroll:true})
}
function showProject(p,source,to){
 if(!p||closing)return;
 const swap=detail.open;
 const clip=!swap&&rectangle(source);
 if(source){
  if(!swap)origin={...capture(source),project:p};
  const url='#project/'+journey.key(p)+(to?'/'+to:'');
  try{
   if(swap)history.replaceState(history.state,'',url);
   else history.pushState({ncCase:true},'',url)
  }catch{}
 }
 gallery.finish();paintProject(p);
 if(p[6]==='stack'&&['order','design','talk'].includes(to)){
  const anchor=to==='order'?$('.sh-demogrid'):$('#sh-'+to);
  detail.scrollTop=anchor.getBoundingClientRect().top-bar.offsetHeight;
  anchor.setAttribute('tabindex','-1');anchor.focus({preventScroll:true})
 }
 revealStory(clip,swap);if(clip)driftPhoto()
}
function closeProject(){
 if(closing||!detail.open)return;
 const clip=rectangle(getOrigin());
 if(still()||!clip||!detail.animate){detail.close();return}
 opening?.cancel();closing=true;driftPhoto(true);
 opening=detail.animate([{clipPath:'inset(0px)'},{clipPath:clip}],{duration:285,easing:'cubic-bezier(.56,.05,.26,1)'});
 opening.finished.catch(()=>{}).then(()=>{closing=false;if(detail.open)detail.close()})
}
function returnFocus(){
 if(!origin)return;
 const ctx=origin,b=getOrigin();origin=null;
 function restore(){
  if(detail.open||location.hash.startsWith('#project/'))return;
  if(ctx.work)ctx.work();
  else if(b?.closest('#finder'))b.scrollIntoView({block:'nearest',behavior:'instant'});
  else if(b?.isConnected)scrollBy({top:b.getBoundingClientRect().top-ctx.offset,behavior:'instant'});
  else scrollTo({top:ctx.y,behavior:'instant'});
  const focus=b?.isConnected?b:ctx.work?$('#work .case-open'):search;
  focus?.focus({preventScroll:true})
 }
 restore();requestAnimationFrame(restore)
}
function directReturn(p){
 const slot=works.indexOf(p);
 if(slot<0)return;
 history.replaceState(null,'','#work');
 gallery.jump(slot,true)
}
function restoreCase(){
 const [,id,to]=location.hash.split('/'),p=location.hash.startsWith('#project/')&&journey.byKey.get(id);
 if(p){
  if(!detail.open||current!==p)showProject(p,null,to);
  return
 }
 if(detail.open){viaBrowser=true;detail.close();return}
 if(origin){returnFocus();return}
 if(location.hash==='#archive'||location.hash.startsWith('#archive?')){
  if(!finder.open){gallery.jump(0);journey.fromHash(location.hash);finder.showModal()}
 }else if(finder.open)finder.close();
 else if(location.hash==='#studio')gallery.jump(0,true);
}
window.addEventListener('popstate',restoreCase);
detail.addEventListener('cancel',e=>{e.preventDefault();closeProject()});
detail.addEventListener('close',()=>{
 if(detail.open)return;
 const p=current;current=null;clearScene();closing=false;
 document.title=T('NCODE DIGITAL — Web, Identity & Motion Studio','إن كود ديجيتال — استوديو المواقع والهوية والتحريك');
 if(viaBrowser){viaBrowser=false;returnFocus();return}
 if(history.state?.ncCase&&origin)history.back();
 else if(origin)returnFocus();
 else if(p)directReturn(p)
});
const journey=window.NcodeJourney({T,S,$,all,works,featured,collab,showProject,playFilm,external,thumb,groups});
const finder=$('#finder');
$('.find').onclick=()=>{finder.showModal();search.focus({preventScroll:true})};
finder.addEventListener('close',()=>{
 if(location.hash.startsWith('#archive'))history.replaceState(null,'','#work')
});
const gallery=window.NcodeSelected({projects:works,stage,open:showProject,translate:T,icon:S});
function motion(){
 const on=!root.classList.contains('still');
 $('#motion').innerHTML=S(on?'pause':'play')+'<span>'+T(on?'Motion on':'Motion off',on?'الحركة مفعّلة':'الحركة متوقفة')+'</span>';
 $('#motion').setAttribute('aria-pressed',String(on));label($('#motion'),'Motion','الحركة');
 if(!on){gallery.finish();stopPreview()}
 document.dispatchEvent(new Event('nc-motion'));measurePage()
}
function setMotion(on){
 root.classList.toggle('still',!on);
 root.classList.toggle('active-motion',on);
 motion()
}
$('#motion').onclick=()=>{const on=root.classList.contains('still');save(motionKey,on?'on':'off');setMotion(on)};
pref.addEventListener('change',e=>{
 try{if(localStorage.getItem(motionKey))return}catch{}
 setMotion(!e.matches)
});
function language(){
 root.lang=ar?'ar':'en';root.dir=ar?'rtl':'ltr';
 document.title=T('NCODE DIGITAL — Web, Identity & Motion Studio','إن كود ديجيتال — استوديو المواقع والهوية والتحريك');
 $('#language span').textContent=T('عربي','English');$('#language span').lang=T('ar','en');
 all('[data-ar]').forEach(el=>{el.dataset.en??=el.textContent;el.textContent=T(el.dataset.en,el.dataset.ar)});
 all('[data-label]').forEach(el=>{el.dataset.enLabel??=el.getAttribute('aria-label');label(el,el.dataset.enLabel,el.dataset.label)});
 search.placeholder=T('Search work, films or services','ابحث عن مشروع أو فيلم أو خدمة');
 const value=category.value;
 category.innerHTML=Object.entries(groups).map(([key,g])=>'<option value="'+key+'">'+T(...g)+'</option>').join('');
 category.value=value||'all';
 gallery.localize();screenings();journey.localize();motion()
}
$('#language').onclick=()=>{
 const here=all('main>*,#work').filter(s=>s.getBoundingClientRect().top<innerHeight*.37).sort((a,b)=>b.getBoundingClientRect().top-a.getBoundingClientRect().top)[0];
 const before=here?.getBoundingClientRect().top;
 ar=!ar;save(langKey,ar?'ar':'en');language();
 if(here&&scrollY>innerHeight*.8)scrollBy({top:here.getBoundingClientRect().top-before,behavior:'instant'});
};
function setMenu(open){head.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
menu.onclick=()=>setMenu(!head.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&head.classList.contains('open')){setMenu(false);menu.focus()}});
head.addEventListener('focusout',e=>{if(!head.contains(e.relatedTarget))setMenu(false)});
matchMedia('(min-width:981px)').addEventListener('change',()=>setMenu(false));
menu.addEventListener('keydown',e=>{if(e.key==='Tab'&&!e.shiftKey&&head.classList.contains('open')){e.preventDefault();$('#nav a').focus()}});
all('dialog').forEach(d=>{
 d.querySelector('.close').onclick=d===detail?closeProject:()=>d.close();
 d.onclick=e=>{
  if(e.target!==d)return;
  const r=d.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
 }
});
const cinema=window.NcodeCinema({translate:T,icon:S,open:playFilm});
function stopPreview(){cinema.pause()}
function screenings(){cinema.localize()}
function playFilm(id,title,start=0){
 stopPreview();
 movie.setAttribute('aria-label',title);
 video.setAttribute('aria-label',title);
 video.src=id?'films/'+id+'.mp4':'assets/motion.mp4';
 cinema.enterPlayer(video,id);
 if(id){
  if(!detail.open)journey.rememberWork(id);
  video.poster='films/'+id+'.webp';
  video.muted=false
 }
 if(window.VTTCue&&video.addTextTrack){
  const rows=id?window.FILM_TEXT[id]:window.NCODE_CAPTIONS;
  ['en','ar'].forEach((lang,i)=>{
   const track=video.addTextTrack('captions',i?'العربية':'English',lang);
   for(const row of rows)track.addCue(new VTTCue(row[0],row[1],row[i+2]));
   track.mode=i===0&&!ar?'showing':'disabled'
  })
 }
 if(start)video.currentTime=start;
 movie.showModal();video.play().catch(()=>{})
}
$('#film').onclick=()=>playFilm(null,'NCODE DIGITAL');
movie.addEventListener('close',()=>{
 video.pause();video.removeAttribute('src');video.removeAttribute('poster');video.load();
 const fresh=video.cloneNode(false);video.replaceWith(fresh);video=fresh;
 cinema.leavePlayer();movie.classList.remove('cinema-player');movie.querySelector('.cinema-link')?.remove()
});
const work=$('#work'),contact=$('#contact'),sky=$('.contact-sky');
// The two folds and the rings first move together during the Cinema exit.
// Give the compositor a short lead, then release the hint away from the footer.
if(window.IntersectionObserver){
 const horizon=new IntersectionObserver(entries=>{
  sky.classList.toggle('approaching',entries[entries.length-1].isIntersecting)
 },{rootMargin:'480px 0px'});
 horizon.observe(contact)
}
const bridge=$('.work-bridge'),curtainLight=$('.cinema-curtain'),filmSet=$('.cinema-set'),filmStage=$('.cinema-stage');
const hero=$('.hero'),links=all('nav a'),sections=links.map(a=>$(a.hash));
let navIndex=-2,lastRatio=-1,lastClose=-1,layout;
// The section anchors live in normal document flow. Their offsets stay fixed
// through a swipe, even while the sticky layers inside them are animating.
function measurePage(){
 const y=scrollY;
 layout={
  work:work.getBoundingClientRect().top+y,film:sections[1].getBoundingClientRect().top+y,
  foot:contact.getBoundingClientRect().top+y,footHeight:contact.offsetHeight,
  end:root.scrollHeight,sticky:getComputedStyle(hero).position==='sticky'
 };
 lastRatio=-1;
 scrollState()
}
function scrollState(){
 if(!layout)return;
 const y=scrollY,h=innerHeight,animate=!still();
 const workY=layout.work-y,filmY=layout.film-y,footY=layout.foot-y,sticky=layout.sticky;
 const index=footY<h*.46||h+y>=layout.end-4?2:filmY<h*.46?1:workY<h*.46?0:-1;
 const ratio=animate?Math.min(1,Math.max(0,y/h)):0;
 const close=workY<=76&&animate&&footY<h?Math.min(1,(h-footY)/Math.min(h*.82,Math.max(1,layout.footHeight-26))):0;
 gallery.update(false,workY);
 head.classList.toggle('scrolled',y>22);
 head.classList.toggle('night',workY<=Math.min(190,h*.21));
 // Update only the layers in the shot. Inheriting scroll variables through all
 // the gallery buttons and film controls invalidates their styles every frame.
 if(lastClose!==close){
  lastClose=close;
  filmSet.style.opacity=close ? .94-.92*close : '';
  filmStage.style.scale=close ? 1-.095*close : '';
  curtainLight.style.opacity=close*(1-close)*1.9;
  sky.style.setProperty('--arrival',close.toFixed(3))
 }
 if(ratio!==lastRatio){
  lastRatio=ratio;
  bridge.style.opacity=Math.min(1,ratio*2.75).toFixed(3);
  hero.style.transform=ratio&&sticky?'scale('+(1-ratio*.088)+')':'';
  hero.style.opacity=ratio?String(1-ratio*(sticky?.83:.22)):''
 }
 if(index===navIndex)return;
 navIndex=index;
 links.forEach((a,i)=>{a.classList.toggle('current',i===index);if(i===index)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
// Read section offsets before the gallery's animation callback, so a swipe
// can affect this frame instead of waiting an extra frame for another callback.
addEventListener('scroll',scrollState,{passive:true});
addEventListener('resize',measurePage);
if(window.ResizeObserver){
 const anchors=new ResizeObserver(measurePage);
 for(const section of [$('.opening'),work,sections[1],contact])anchors.observe(section)
}else addEventListener('load',measurePage);
// An incoming section URL should land immediately, without animating through
// the sticky galleries. Keep normal smooth scrolling for in-page navigation.
const landing=location.hash==='#vortex'?{hash:'#vortex'}:links.find(a=>a.hash===location.hash);
if(landing)root.style.scrollBehavior='auto';
language();restoreCase();
if(landing){
 $(landing.hash).scrollIntoView({behavior:'instant'});
 const unlock=()=>requestAnimationFrame(()=>root.style.removeProperty('scroll-behavior'));
 if(document.readyState==='complete')unlock();
 else addEventListener('load',unlock,{once:true})
}
})();
