/* Scroll is never trapped. Geometry is evaluated in screen heights, even in reverse. */
(() => {
'use strict';
window.NcodeSelected=({projects,stage,open,translate:T,icon})=>{
 const root=document.documentElement,wrap=document.getElementById('work'),el=q=>wrap.querySelector(q);
 const phone=window.NcodePhone;
 const panel=el('.work-pin'),space=el('.passage'),go=el('.dive-go'),caption=el('.dive-caption'),field=el('#features');
 const glow=el('.throat'),lightPool=el('.radiance'),sky=el('.work-sky'),head=document.getElementById('top');
 const rail=el('.work-index'),counter=el('#work-count'),copy=el('.work-text'),track=el('.reel-track'),names=el('.reel-names');
 const previous=el('.reel-controls button'),next=previous.nextElementSibling,hand=el('.lens-cursor');
 // Head-on spiral arms: drawn once, then turned and opened by scroll distance alone.
 const arms=document.createElement('canvas');arms.className='arms';arms.width=arms.height=1;arms.ariaHidden='true';arms.hidden=true;
 panel.insertBefore(arms,field);
 const exposure=document.createElement('div');exposure.className='work-exposure';exposure.ariaHidden='true';panel.append(exposure);
 const mid=document.createElement('span');mid.className='work-mid';mid.ariaHidden='true';track.append(mid);
 const controls=[rail,copy,names,previous.parentElement];
 // Each project lights the whole room with its own cover.
 const ambient=document.createElement('canvas');ambient.width=192;ambient.height=120;ambient.className='ambient';ambient.ariaHidden='true';panel.insertBefore(ambient,arms);
 function drawArms(surface,size){
  const g=surface.getContext('2d');if(!g)return false;
  g.scale(size/1600,size/1600);
  let s=9157;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  const at=(arm,rad,jitter=0)=>{const a=arm*Math.PI/4+Math.log(rad/24)*1.65+jitter;return [800+Math.cos(a)*rad,800+Math.sin(a)*rad]};
  g.globalCompositeOperation='lighter';g.lineCap=g.lineJoin='round';
  // Soft continuous ribbons of light: wide haze, inner glow, fine core.
  for(let arm=0;arm<8;arm++)for(const [width,alpha] of [[46,.022],[16,.045],[1.4,.2]]){
   g.lineWidth=width;g.strokeStyle='rgba(140,180,255,'+alpha+')';g.beginPath();
   for(let j=0;j<=120;j++)g.lineTo(...at(arm,24+j*6.2));
   g.stroke()
  }
  // Fine round star dust along the ribbons.
  for(let i=0;i<4200;i++){
   const u=r(),[x,y]=at(i%8,24+u*740,(r()+r()+r()-1.5)*.17);
   g.fillStyle='rgba(228,239,255,'+(.25+r()*.6)+')';g.beginPath();g.arc(x,y,.6+r()*1.3,0,7);g.fill()
  }
  const fade=g.createRadialGradient(800,800,0,800,800,780);
  fade.addColorStop(0,'#000');fade.addColorStop(.45,'#000c');fade.addColorStop(1,'#0000');
  g.globalCompositeOperation='destination-in';g.fillStyle=fade;g.fillRect(0,0,1600,1600);
  return true
 }
 const armSize=()=>light||pinW<600?1024:1600;
 function acceptArms(bitmap){
  try{
   if(arms.width>1||free||bitmap.width!==armSize())return;
   arms.width=arms.height=bitmap.width;
   arms.getContext('2d')?.drawImage(bitmap,0,0)
  }finally{bitmap.close()}
 }
 function prepareArms(){
  if(arms.width>1||free)return;
  arms.width=arms.height=armSize();
  drawArms(arms,arms.width)
 }
 const n=projects.length,num=i=>String(i).padStart(2,'0'),clamp=x=>Math.max(0,Math.min(1,x)),loop=i=>(i%n+n)%n;
 const ramp=(x,a,b)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
 const still=()=>root.classList.contains('still');
 const words=[['Stack','House'],['Velora','Parfum'],['Digital','Tower'],['Gym','Reserve'],['Student','Hub'],['Yalla','Car'],['Mazad','Motors'],['Abjad','LMS'],['Multi','Zone'],['Cloud','App'],['Taq','weem']];
 const kinds=[['Auction platform','منصة مزادات'],['Language learning','منصة لتعلّم العربية'],['Cloud infrastructure','بنية سحابية'],['Cloud deployment','نشر سحابي'],['Dental clinic · Collaboration','عيادة أسنان · مساهمة جماعية']];
 const label=i=>T('Open project','افتح المشروع')+' · '+projects[i][1];
 const planes=[],types=[],buttons=[],camera=window.NcodeDepth(space);
 let active=-1,selected=0,position=0,aim=0,intro=0,depth=0,top=0,lead=0,stride=1,travel=0,near=false;
 let frame=0,stamp=0,free=false,settling=0,spin=0,prevDepth=-1,painted=-1;
 let revealed=false,pinW=0,pinH=0,spread=false,charged=false,prepared=0;
 let flightOrigin=null,flightRadius=0,fullIndex=false,pinned=false;
 const assemble=Array.from({length:n-1},(_,i)=>i%2?n-1-(i>>1):1+(i>>1));
 let px=0,py=0,mx=0,my=0,touch=null,suppress=0;
 const saveData=navigator.connection?.saveData;
 const margin=()=>wrap.getBoundingClientRect().top-top;
 const light=saveData||navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4;
 const compact=navigator.deviceMemory<=2||navigator.hardwareConcurrency<=2;
 wrap.classList.toggle('efficient',compact);
 const setHidden=(node,hidden)=>{if(node.hidden!==hidden)node.hidden=hidden};
 const hover=matchMedia('(hover:hover) and (pointer:fine)');
 const touchScreen=matchMedia('(pointer:coarse)');
 // One phone-sized composite per scene instead of separate large photographs,
 // UI screenshots and nested perspective layers. Detail pages keep the originals.
 const handset=matchMedia('(pointer:coarse) and (max-width:600px), (pointer:coarse) and (max-height:500px)');
 const baked=new Set(['stack','velora','tower','gym','student','yalla']);
 function diagram(web,version=""){
  const replicas=web?[-130,0,130]:[-120,120];
  const server=(x,y,size)=>'<g transform="translate('+x+' '+y+') scale('+size+')">'+
   [36,18,0].map(d=>'<g transform="translate(0 '+d+')"><path fill="#142756" stroke="#7299ee" d="M-50 0 0 25 50 0V12L0 37 -50 12Z"/><path fill="#2c60db" stroke="#98baff" d="M0 0v37L50 12V0Z"/><path fill="#c4dcff" stroke="white" d="M0-25 50 0 0 25-50 0Z"/><path stroke="white" stroke-width="3" d="M-38 11l6 3m5 2 5 3"/></g>').join('')+'</g>';
  const id=(web?'scale':'nodes')+version;
  return '<svg class="system" viewBox="0 0 640 400" aria-hidden="true"><defs><pattern id="'+id+'" width="80" height="40" patternUnits="userSpaceOnUse"><path d="M0 0 80 40M0 40 80 0" fill="none" stroke="#9cbeff" opacity=".2"/></pattern></defs><rect width="640" height="400" fill="url(#'+id+')"/>'+
  replicas.map(x=>'<path d="M320 120V174L'+(320+x)+' 226V245" stroke="#84edff" stroke-width="3" fill="none"/>'+server(320+x,247,.93)).join('')+
  server(320,71,1.07)+'<text x="320" y="366" text-anchor="middle" font-size="16" letter-spacing="4" fill="white">'+(web?'AUTO SCALING':'MULTI-ZONE')+'</text></svg>'
 }
 function setPlane(i,original=false){
  const plane=planes[i];if(plane.childElementCount)return;
  const p=projects[i],id=p[6],flat=!original&&handset.matches&&i<6&&baked.has(id);
  const folder=phone&&!phone.full?'handset':'mobile';
  const pic=flat?'<img class="plate phone-cover" src="art/'+folder+'/'+id+'.webp" alt="" decoding="async">':
   i<6?stage(p,true):p[2]==='cloud'?diagram(i===9):'<img class="repository-art" src="assets/'+id+'.webp" alt="" decoding="async">';
  plane.innerHTML='<span class="reel-face visual-'+i+'">'+pic+'</span>';
  if(flat)plane.querySelector('.phone-cover').addEventListener('error',()=>{
   plane.replaceChildren();setPlane(i,true);if(i===active)roomLight(i)
  },{once:true});
  const screen=plane.querySelector('.interface');
  if(screen&&p[7])screen.addEventListener('error',()=>{
   screen.removeAttribute('srcset');
   screen.src='assets/'+p[7]+'.webp'
  },{once:true});
  plane.querySelectorAll('img').forEach(img=>{
   img.fetchPriority=i===selected?'high':'low';
   if(!free)img.decode?.().catch(()=>{})
  })
 }
 // Letters rise out of their masks, then the story follows.
 let lastReveal=-Infinity;
 function reveal(i){
  if(free||compact||!types[i]?.animate)return;
  const timing={easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'};
  // A second swipe can arrive before a desktop-sized stagger even starts
  // the description. Keep the same masks and easing but match a touch flick.
  const now=performance.now(),fast=touchScreen.matches&&now-lastReveal<(phone?.light?780:550);
  lastReveal=now;
  const pace=touchScreen.matches ? .54 : 1;
  // Cancel our own reveal handles without forcing computed style per letter.
  revealAnimations.forEach(a=>a.cancel());revealAnimations.length=0;
  // A continuing flick already carries the titles with the sliding artwork.
  // Keep the letter stagger on individual reveals, let momentum show the
  // whole name immediately instead of repeatedly covering the last letters.
  if(fast){
   revealAnimations.push(copy.animate([{opacity:.25,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{...timing,duration:240}));
   return
  }
  // Limit promoted text layers under pressure. A deliberate swipe still
  // gets the rising title, but the two words move as units.
  if(phone?.light){
   types[i].querySelectorAll('span').forEach((word,j)=>revealAnimations.push(word.animate(
    [{transform:'translateY(18%)',opacity:.15},{transform:'none',opacity:1}],
    {...timing,duration:320,delay:j*42})))
  }else types[i].querySelectorAll('i').forEach((c,j)=>revealAnimations.push(c.animate([{transform:'translateY(112%) rotate(7deg)'},{transform:'none'}],{...timing,duration:950*pace,delay:j*42*pace})));
  [...copy.children].forEach((c,j)=>revealAnimations.push(c.animate([{opacity:0,transform:'translateY(34px)'},{opacity:1,transform:'none'}],{...timing,duration:800*pace,delay:(260+j*90)*pace})))
 }
 const revealAnimations=[];
 // Keep a stable button and live region during quick swipes. Replacing the
 // entire subtree on each selection lost focus and invalidated text layout.
 copy.innerHTML='<h3 dir="ltr"><bdi></bdi></h3><div class="work-info"></div><p></p><button class="case-open" type="button" aria-haspopup="dialog"><span></span>'+icon('arr')+'</button>';
 const heading=copy.querySelector('bdi'),category=el('.work-info'),description=copy.querySelector('p'),openCase=el('.case-open');
 openCase.onclick=()=>inspect(active,openCase);
 const setText=(node,text)=>{if(node.textContent!==text)node.textContent=text};
 // Read pre-sampled light instead of synchronously decoding a full WebP into
 // a canvas on every swipe. Cache only 12 x 8 pixels per source, not the cover.
 const tiny=document.createElement('canvas');tiny.width=12;tiny.height=8;
 const swatches=new Map();
 function projectLight(s,img){
  // Match the original plate's responsive 820w / 94vw light sample.
  const suffix=innerWidth*.94*devicePixelRatio<=820?'-sm.webp':'.webp';
  const file=img?.classList.contains('phone-cover')?'art/'+projects[active][6]+suffix:img?.currentSrc?.split('/').slice(-2).join('/');
  const sample=window.NCODE_LIGHTS?.[file];
  if(sample){
   if(!swatches.has(file)){
    const rgb=atob(sample),tile=s.createImageData(12,8);
    for(let j=0,k=0;j<tile.data.length;j+=4){
     tile.data[j]=rgb.charCodeAt(k++);tile.data[j+1]=rgb.charCodeAt(k++);
     tile.data[j+2]=rgb.charCodeAt(k++);tile.data[j+3]=255
    }
    swatches.set(file,tile)
   }
   s.putImageData(swatches.get(file),0,0);
   return
  }
  s.fillStyle='#10275c';s.fillRect(0,0,12,8);
  if(img?.naturalWidth)s.drawImage(img,0,0,12,8)
 }
 function roomLight(i){
  const img=planes[i].querySelector('img');
  const paint=()=>{
   if(active!==i)return;
   const s=tiny.getContext('2d'),g=ambient.getContext('2d');
   if(!s||!g)return;
   projectLight(s,img);
   g.imageSmoothingQuality='high';g.drawImage(tiny,0,0,48,30);g.drawImage(ambient,0,0,48,30,0,0,192,120);
   g.fillStyle='rgba(2,5,12,.6)';g.fillRect(0,0,192,120);
   if(!free)ambient.animate?.([{opacity:.45,offset:0}],{duration:500})
  };
  if(img&&!img.complete&&img.decode)img.decode().then(paint,paint);else paint()
 }
 function describe(i){
  const prior=active;active=i;hand.hidden=true;
  const p=projects[i],kind=i<6?[p[8],p[9]]:kinds[i-6];
  setText(heading,p[1]);setText(category,T(...kind));setText(description,T(p[4],p[5]));
  setText(openCase.firstElementChild,T('Open project','افتح المشروع'));
  openCase.setAttribute('aria-label',label(i));
  const start=Math.min(n-5,Math.max(0,i-2)),focused=planes.includes(document.activeElement);
  planes.forEach((item,j)=>{
   const live=i===j;
   setHidden(buttons[j],!fullIndex&&(j<start||j>=start+5));
   if(prior>=0&&prior!==i&&!live&&j!==prior)return;
   if(!live)item.removeAttribute('id');else item.id='work-open';
   item.tabIndex=live?0:-1;
   item.setAttribute('aria-label',live?label(j):T('Select ','اعرض ')+projects[j][1]);
   if(live){item.setAttribute('aria-haspopup','dialog');buttons[j].setAttribute('aria-current','true')}
   else{item.removeAttribute('aria-haspopup');buttons[j].removeAttribute('aria-current')}
  });
  setText(counter,num(i+1)+' / '+num(n));
  if(near){
   setPlane(i);roomLight(i);
   // Decode the neighbours early so the next cut has nothing to wait for.
   if(!free){setPlane(loop(i+1));setPlane(loop(i-1))}
  }
  if(revealed&&i!==prior)reveal(i);
  if(focused){planes[i].hidden=false;planes[i].focus({preventScroll:true})}
 }
 function make(){
  projects.forEach((p,i)=>{
   const b=document.createElement('button');b.type='button';b.setAttribute('aria-controls','features');b.setAttribute('aria-label',p[1]);
   b.innerHTML='<span dir="ltr">'+num(i+1)+'</span><bdi>'+p[1]+'</bdi>';
   b.onclick=()=>jump(i);
   b.onkeydown=e=>{
    const sign=root.dir==='rtl'?-1:1;
    const j=({ArrowRight:i+sign,ArrowLeft:i-sign,ArrowUp:i-1,ArrowDown:i+1,Home:0,End:n-1})[e.key];
    if(j===undefined)return;
    e.preventDefault();jump(loop(j));buttons[loop(j)].focus({preventScroll:true})
   };
   rail.append(b);buttons.push(b);
   const plane=document.createElement('button');plane.type='button';plane.className='reel-plane';plane.hidden=true;
   plane.onclick=e=>{if(e.detail&&performance.now()<suppress)return;active===i?inspect(i,plane):jump(i)};
   plane.addEventListener('keydown',e=>{
    if(!['ArrowDown','ArrowUp'].includes(e.key))return;
    e.preventDefault();jump(loop(active+(e.key==='ArrowDown'?1:-1)),true)
   });
   planes.push(plane);track.append(plane);
   const title=document.createElement('div');title.className='reel-line';title.hidden=i!==0;
   title.innerHTML=words[i].map(w=>'<span style="--letters:'+w.length+'">'+[...w].map(c=>'<i>'+c+'</i>').join('')+'</span>').join('');
   types.push(title);names.append(title)
  })
 }
 function inspect(i,source){
  if(i!==active)return;
  hand.hidden=true;finish();open(projects[i],source)
 }
 // One lens, driven by distance in either direction. The large source travels
 // behind the artwork and never blocks a tap or runs an autonomous flash.
 function expose(t){
  // The apparent light follows the projected throat, never a separate timed layer.
  const focus=ramp(t,.315,.699), flare=ramp(t,.52,.72);
  const wash=ramp(t,.63,.761),recover=ramp(t,.76,.87);
  const lit=t>.715&&t<.795;
  if(lit!==charged){
   charged=lit;panel.classList.toggle('lit',lit);head.classList.toggle('exposed',lit)
  }
  exposure.style.opacity=(ramp(t,.65,.755)*(1-ramp(t,.758,.835))).toFixed(3);
  const alive=t<.87&&!free;
  setHidden(lightPool,!alive);
  if(alive){
   const diagonal=Math.hypot(pinW,pinH);
   // Smaller physical layer on phones, same projected radius and flare timing.
   const radius=t<.48 ? .63 : (.025+.27*flare+.23*wash+1.23*wash**5)*diagonal/(phone?320:512);
   const dx=pinW*.014*Math.sin(Math.PI*focus);
   lightPool.style.opacity=Math.max(touchScreen.matches?0:.001,ramp(t,.5,.69)*(1-recover)).toFixed(4);
   lightPool.style.transform='translate3d('+dx+'px,'+pinH*(.114-.145*focus+.033*wash)+'px,0) rotate('+(-14+wash*14)+'deg) scale('+radius+','+radius*(.66+.34*wash)+')'
  }
  sky.style.opacity=touchScreen.matches&&t>=.255&&t<=.742?'0':(.19+.81*ramp(t,.782,.957)).toFixed(3);
  ambient.style.opacity=ramp(t,.9,.975).toFixed(3);
  const swirl=ramp(t,.762,.84)*(1-ramp(t,.925,.985));
  setHidden(arms,t>=.985||free);
  if(!arms.hidden&&swirl<=0){
   arms.style.opacity=touchScreen.matches?'0':'.001';arms.style.transform='translate(-50%,-50%) rotate(-40deg) scale(.45)'
  }
  if(swirl>0){
   const open=ramp(t,.762,.975);
   arms.style.opacity=swirl.toFixed(3);
   arms.style.transform='translate(-50%,-50%) rotate('+(-40+90*open)+'deg) scale('+(.45+.55*open+.25*open*open)+')'
  }
  space.style.opacity=(.67+.33*ramp(t,0,.255))*(1-ramp(t,.742,.764));
  // Keep the drawing buffer allocated while reversing through the white point.
  space.style.visibility=t>=.765?'hidden':'';
  if(t<.765){
   space.style.setProperty('--mist',(.56+.35*flare).toFixed(3));
   glow.style.opacity=Math.max(touchScreen.matches?0:.001,.95*ramp(t,.48,.69));
   glow.style.transform='translate3d(0,'+(10.4-14*focus)+'%) rotate('+(-8-16*focus)+'deg) scale('+(.47+.52*flare+wash)+')'
  }
 }
 // Covers burst from the throat on a spiral and fly past the lens; the first one lands as the gallery.
 function flight(card,i,p){
  const core=flightOrigin;
  // Curtains are already fully transparent outside this card's own interval.
  if(i?(p<=(i-1)*.04||p>=(i-1)*.04+.6):p<=.26){
   if(card.style.opacity!=='0')card.style.opacity='0';
   if(phone&&card.style.willChange!=='auto')card.style.willChange='auto';
   return
  }
  if(phone&&card.style.willChange)card.style.removeProperty('will-change');
  let x=0,y=core,scale,turn,tip,alpha;
  if(i){
   const k=i-1,u=clamp((p-k*.04)/.6),a=k*2.4+u*2.2,r=Math.pow(u,1.7)*flightRadius;
   x=Math.cos(a)*r;y+=Math.sin(a)*r*.62;
   scale=.02+.9*Math.pow(u,2.2);turn=(1-u)*(k%2?80:-80);tip=Math.sin(a)*22;
   alpha=ramp(u,0,.16)*(1-ramp(u,.78,1))
  }else{
   const u=clamp((p-.26)/.74),h=u*u*u*(u*(u*6-15)+10);
   y=core*(1-h);scale=.03+.97*h;turn=-75*(1-h);tip=-24*(1-h);
   alpha=ramp(u,0,.12)
  }
  card.style.opacity=alpha;
  card.style.transform='translate(-50%,-50%) translate3d('+x+'px,'+y+'px,0) perspective(1400px) rotateY('+turn+'deg) rotateZ('+tip+'deg) scale('+scale+')'
 }
 function draw(time,force){
  const t=depth,render=t<.756&&(force||prevDepth!==t||t>.08&&time-painted>(light?83:39));
  if(t!==prevDepth||force){
   const inWork=t>=.968;
   if(inWork!==revealed){
    revealed=inWork;
    if(inWork)reveal(active);
    else{revealAnimations.forEach(a=>a.cancel());revealAnimations.length=0}
   }
   if(field.inert===inWork||force){
    const move=inWork&&document.activeElement===go;
    if(!inWork&&field.contains(document.activeElement))go.focus({preventScroll:true});
    go.inert=inWork;field.inert=!inWork;panel.classList.toggle('in-gallery',inWork);
    if(move){planes[active].hidden=false;planes[active].focus({preventScroll:true})}
   }
   const fly=ramp(t,.041,.315),galleryOpacity=ramp(t,.743,.822);
   // If workers are blocked or a visitor skips straight into the flight,
   // fall back to drawing the same artwork before it becomes visible.
   if(t>.42&&t<.985)prepareArms();
   expose(t);
   panel.classList.toggle('priming',t<.345);
   const ui=String(ramp(t,.935,.991));
   if(rail.style.opacity!==ui)for(const node of controls)node.style.opacity=ui;
   caption.style.opacity=1-ramp(t,.12,.30);
   caption.style.transform=touchScreen.matches&&t>=.30?'none':'translateY('+(fly*-4)+'%) scale('+(1+fly*4.15)+')';
   go.style.opacity=1-ramp(t,.93,.968);
   // Prepare one real cover per step of the approach, below the first visible alpha.
   const preflight=!free&&t<.743&&aim===0;
   // On tile-based GPUs even a 0.001 alpha preview blends every surface.
   // Decode the same files off stage and reserve live layers for their flight.
   const warmLayers=preflight&&!touchScreen.matches;
   field.style.opacity=warmLayers ? .001 : galleryOpacity;
   if(warmLayers&&planes[0].hidden){
    setPlane(0);planes[0].style.zIndex='100';flight(planes[0],0,.72);setHidden(planes[0],false)
   }
   // Decode in the approach, not in the brightest frame. Save-data skips the flight.
   if(!free&&t>.025&&t<.86&&prepared<assemble.length){
    const wanted=Math.ceil(ramp(t,.025,.59)*assemble.length);
    while(prepared<wanted){
     const i=assemble[prepared++];
     setPlane(i);
     if(warmLayers&&planes[i].hidden){
      primePlane(i)
     }
    }
   }
   if(t<1)hand.hidden=true;
   panel.classList.toggle('in-flight',t>.21&&t<.921);
  }
  // WebGL can keep up on many four-core phones. Only pace the CPU fallback
  // on these devices. A stationary camera retains its existing idle policy.
  if(near&&render&&!free&&(!light||space.dataset.engine==='webgl'||force||time-painted>32||depth===intro)){
   spin+=Math.min(100,time-Math.max(painted,0))*.00026;
   camera.paint(t,spin,intro-t,time);painted=time
  }
  prevDepth=t;
  const tableau=t>=.743&&t<.968&&aim===0;
  const entering=tableau&&(!spread||force);
  if(spread!==tableau){
   spread=tableau;panel.classList.toggle('arriving',spread)
  }
  if(t<.743)return;
  // The opening tableau is locked on project zero. Prepare its layers once
  // on entry (including reverse scroll), then move only the flying covers.
  if(tableau){
   position=0;
   const progress=clamp((t-.75)/.2);
   planes.forEach((card,i)=>{
    if(entering){
     setHidden(types[i],i!==0);
     if(i===0){types[i].style.opacity='1';types[i].style.transform='translate3d(0,0%,0)'}
     setPlane(i);setHidden(card,false);
     card.style.clipPath='';
     card.style.zIndex=i?String(80-i):'100';
     card.firstElementChild.style.transform='none'
    }
    flight(card,i,progress)
   });
   return
  }
  planes.forEach((card,i)=>{
   let d=i-position;
   if(d>n/2)d-=n;if(d< -n/2)d+=n;
   const abs=Math.abs(d);
   const title=types[i];
   setHidden(title,abs>=1);
   if(!title.hidden){
    title.style.opacity=1-ramp(abs,.18,.82);
    // Same vertical travel as the cover, so name and image move as one object.
    title.style.transform='translate3d(0,'+(d*70)+'%,0)';
   }
   // Scroll-driven cut: the next frame wipes up over the current one, which falls back.
   const shown=abs<.999&&(!free||i===selected);
   setHidden(card,!shown);
   if(!shown){
    if(phone&&card.dataset.cut)delete card.dataset.cut;
    return
   }
   if(phone&&card.style.willChange)card.style.removeProperty('will-change');
   setPlane(i);
   const inc=Math.max(0,d),out=Math.max(0,-d);
   const z=d>0?'60':'50';
   if(card.style.zIndex!==z)card.style.zIndex=z;
   // Latch the cheaper transition per incoming card; never switch its
   // treatment halfway through a wipe, even on a reversal.
   if(phone&&inc>.001&&!card.dataset.cut)card.dataset.cut=phone.light?'blend':'wipe';
   if(phone&&inc<=.001&&card.dataset.cut)delete card.dataset.cut;
   const blend=phone&&card.dataset.cut==='blend';
   card.style.opacity=blend?1-ramp(inc,.08,.97):1-out*.75;
   card.style.clipPath=!blend&&inc>.001?'inset('+(inc*100)+'% 0 0 0)':'none';
   card.style.transform='translate(-50%,-50%) translate3d(0,'+(blend?inc*15:-out*7)+'%,0) scale('+(1-out*.14)+')';
   card.firstElementChild.style.transform=!blend&&inc>.001?'scale('+(1+inc*.35)+')':px||py?'perspective(1300px) rotateX('+(-py*3.4)+'deg) rotateY('+(px*5)+'deg)':'none'
  });
 }
 const dialogs=[...document.querySelectorAll('dialog')],detail=document.getElementById('detail');
 const paused=()=>document.hidden||dialogs.some(d=>d.open);
 function tick(time){
  frame=0;if(!near||paused())return;
  const dt=Math.max(1,Math.min(60,time-stamp));stamp=time;
  const k=1-Math.exp(-dt/(light||touchScreen.matches?60:105));
  position+=(aim-position)*k;px+=(mx-px)*k;py+=(my-py)*k;
  // Keep the native scroll position authoritative. Ease even the fast sweeps on
  // mobile but put a bound on the distance between two views of the light.
  const movingThrough=depth>.708&&depth<.974;
  // A longer glide through the arrival so wheel steps melt into one camera move.
  // Keep the full spiral, then settle into the controls without a long slow tail.
  const glide=150-74*ramp(depth,.94,.974);
  const delta=(intro-depth)*(1-Math.exp(-dt/(movingThrough?glide:light?43:76)));
  const limit=movingThrough ? Math.max(.006,Math.min(.022,dt*.00065)) : .087;
  depth+=Math.max(-limit,Math.min(limit,delta));
  if(Math.abs(depth-intro)<.0007)depth=intro;
  if(Math.abs(aim-position)<.001)position=aim;
  if(Math.abs(mx-px)+Math.abs(my-py)<.002){px=mx;py=my}
  draw(time,false);
  if(depth!==intro||position!==aim||mx!==px||my!==py)frame=requestAnimationFrame(tick);
  else if(depth>.08&&depth<.752&&!light)timer=setTimeout(wake,54)
 }
 let timer;
 function wake(){
  clearTimeout(timer);
  if(!frame&&near&&!free&&!paused()){stamp=performance.now()-13;frame=requestAnimationFrame(tick)}
 }
 function finish(){
  clearTimeout(timer);clearTimeout(settling);cancelAnimationFrame(frame);frame=0;
  aim=position=selected;depth=intro;px=py=mx=my=0;
  if(near)draw(performance.now(),true)
 }
 function update(force=false,workTop){
  if(!buttons.length||detail.open)return;
  const y=workTop===undefined?-margin():top-workTop,visible=y>top-innerHeight&&y<travel+pinH-2;
  if(!visible){if(near){near=false;finish();hand.hidden=true;head.classList.remove('exposed');panel.classList.remove('lit');charged=false;panel.classList.remove('on-air')}return}
  const enter=!near;near=true;
  if(enter)panel.classList.remove('preparing');
  pinned=free?Math.abs(y)<pinH*.32:y>=lead-1&&y<=travel+1;
  if(free&&!enter&&!force&&selected===active)return;
  if(enter)panel.classList.add('on-air');
  intro=lead?clamp(y/lead):1;
  const idx=Math.min(n-1,Math.max(0,(y-lead)/stride-.5));
  if(!free)selected=Math.round(idx);
  const change=selected!==active;
  if(change||enter||force)describe(selected);
  const fract=idx%1;
  aim=free||compact?selected:Math.floor(idx)+ramp(fract,.11,.89);
  clearTimeout(settling);
  if(!compact&&aim!==selected)settling=setTimeout(()=>{aim=selected;wake()},240);
  if(enter||force||free||Math.abs(aim-position)>1.75||intro===0&&depth===1){
   position=aim;depth=intro;draw(performance.now(),true)
  }
  if(!free&&(depth!==intro||position!==aim||change||enter||force)){
   if(compact&&intro===1&&depth===1){
    if(change||position!==selected){
     const old=position;aim=position=selected;draw(performance.now(),true);
     if(planes[selected].animate)planes[selected].animate([{opacity:.6,translate:'0 '+(old<selected?12:-12)+'%'},{opacity:1,translate:'0 0'}],{duration:180,easing:'ease-out'})
    }
   }else wake()
  }
 }
 const shortcut=document.querySelector('.hero-bottom a'),shortcutLabel=shortcut.querySelector('span');
 let lastWidth=0;
 function resize(){
  // A rotation can switch between a long sticky gallery and the single-screen layout.
  // Preserve the project, not its pixel offset in the old document.
  const restore=near&&pinned&&!detail.open;
  const oldWidth=pinW,oldHeight=pinH,oldTravel=travel;
  free=still()||saveData||innerHeight<420||innerWidth<306;
  wrap.classList.toggle('work-static',!!free);
  // Keep the hero shortcut useful when there is no animated passage.
  const target=free?'#work':'#vortex';
  const label=free?T('View projects','شاهد المشاريع'):T('See the transition','شاهد الانتقال');
  if(shortcut.getAttribute('href')!==target)shortcut.href=target;
  if(shortcutLabel.textContent!==label)shortcutLabel.textContent=label;
  const layout=getComputedStyle(wrap);
  top=parseFloat(layout.getPropertyValue('--nav-h'))||0;
  fullIndex=layout.getPropertyValue('--full-index').trim()==='1';
  travel=Math.max(0,wrap.offsetHeight-panel.offsetHeight);
  lead=free?0:el('.dive-meter').offsetHeight;stride=Math.max(1,(travel-lead)/n);
  pinW=panel.clientWidth;pinH=panel.clientHeight;flightOrigin=pinH*.463-mid.offsetTop;
  flightRadius=Math.hypot(pinW,pinH)*.7;
  lastWidth=innerWidth;prevDepth=-1;
  if(restore&&(oldWidth!==pinW||oldHeight!==pinH||oldTravel!==travel)){
   scrollTo({top:scrollY+margin()+(free?0:lead+(selected+.5)*stride),behavior:'instant'})
  }
  if(!free)camera.resize();else{intro=depth=1;finish()}
  update(true)
 }
 function jump(i,focus=false){
  selected=loop(i);
  const target=scrollY+margin()+(free?0:lead+(selected+.5)*stride);
  if(!free||margin()>8||margin()<-panel.offsetHeight*.6)scrollTo({top:target,behavior:'instant'});
  update();
  if(focus||depth<.93){finish();planes[selected].focus({preventScroll:true})}
 }
 function bookmark(){
  // Preserve the opened frame even if the viewport or language changes inside the case.
  const saved=active,at=scrollY,start=at+margin(),distance=travel;
  const phase=free ? .5 : Math.max(.01,Math.min(.99,(-margin()-lead)/stride-saved));
  return ()=>{
   const base=scrollY+margin(),y=at-start;
   const target=free?base+(distance?0:y):base+(distance===travel&&Math.min(n-1,Math.max(0,Math.floor((y-lead)/stride)))===saved?y:lead+stride*(saved+phase));
   selected=saved;scrollTo({top:target,behavior:'instant'});update(true);finish()
  }
 }
 function localize(){
  if(!buttons.length)make();
  // The language change is followed by nc-motion, which measures the
  // gallery once after all translated sections have finished updating.
  describe(selected)
 }
 const meter=document.createElement('span');meter.className='dive-meter';meter.id='vortex';meter.ariaHidden='true';wrap.append(meter);
 go.onclick=()=>jump(0,true);previous.onclick=()=>jump(selected-1);next.onclick=()=>jump(selected+1);
 caption.querySelector('sup').textContent='('+n+')';
 wrap.style.setProperty('--total',n);
 const clear=()=>{hand.hidden=true;mx=my=0;wake()};
 panel.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||!near||!hover.matches||paused())return;
  const open=e.target.closest('#work-open');
  hand.hidden=!open||depth<1||free;
  if(!hand.hidden){
   const r=panel.getBoundingClientRect();
   const x=Math.min(e.clientX+12,r.width-hand.offsetWidth-8);
   hand.style.transform='translate3d('+x+'px,'+(e.clientY-r.y-16)+'px,0)';
  }
  if(free)return;
  mx=(e.clientX/innerWidth-.5)*2;my=(e.clientY/innerHeight-.5)*2;wake()
 });
 panel.addEventListener('pointerleave',clear);
 track.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null;suppress=0},{passive:true});
 track.addEventListener('touchcancel',()=>touch=null,{passive:true});
 track.addEventListener('touchend',e=>{
  if(!touch||e.touches.length)return;
  const q=e.changedTouches[0],x=touch.clientX-q.clientX,y=touch.clientY-q.clientY;touch=null;
  if(Math.abs(x)>42&&Math.abs(x)>1.5*Math.abs(y)){suppress=performance.now()+360;jump(selected+Math.sign(x)*(root.dir==='rtl'?-1:1))}
 },{passive:true});
 document.addEventListener('nc-motion',resize);
 // A collapsing URL bar can send many resizes without changing the svh stage.
 // A real change of the stage (split screen, keyboard or rotation) still counts.
 window.addEventListener('resize',()=>{
  if(!hover.matches&&lastWidth===innerWidth&&innerHeight>440&&!free&&
     panel.clientHeight===pinH&&wrap.offsetHeight===travel+pinH)return;
  resize()
 });
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
   if(touchScreen.matches)camera.suspend();
   return
  }
  if(!free&&touchScreen.matches)camera.resize();
  update(true)
 });
 dialogs.forEach(d=>d.addEventListener('close',wake));
 function primePlane(i){
  setPlane(i);
  const node=planes[i];
  node.style.transform='translate(-50%,-50%) perspective(1400px) rotateY(13deg) rotateZ(-7deg) scale(.58)';
  node.style.opacity='.85';setHidden(node,false)
 }
 const warm=()=>{
  if(touchScreen.matches||free||paused()||depth>0||intro>0||/2g/.test(navigator.connection?.effectiveType||'')||
     location.hash&&!['#home','#vortex'].includes(location.hash))return;
  if(!near){
   if(scrollY>=innerHeight)return;
   panel.classList.add('preparing');
   draw(performance.now(),true);
   setTimeout(()=>panel.classList.remove('preparing'),1250)
  }
  // One neighbour, one vector diagram and one repository image prime the three materials.
  const samples=new Set([1,projects.findIndex(p=>p[2]==='cloud'),n-1]);
  for(const i of samples)if(i>0&&i<n)primePlane(i)
  // Prime the first GPU draw while idle. Preparing the buffers alone still
  // leaves shader work for the very first scroll.
  if(!near)camera.paint(0,0,0,performance.now())
 };
 // Start the CPU work independently of the first scroll. Nothing is
 // allocated for static layouts, reduced motion or links into a project.
 requestAnimationFrame(()=>{
  if(!free&&!near&&!paused()&&(!location.hash||location.hash==='#home')){
   camera.precompute({size:armSize(),draw:drawArms,accept:acceptArms})
  }
 });
 setTimeout(()=>{
  if('requestIdleCallback' in window)requestIdleCallback(warm,{timeout:360});else warm()
 },location.hash==='#vortex'?100:800);
 return {localize,update,finish,bookmark,jump,diagram}
};
})();
