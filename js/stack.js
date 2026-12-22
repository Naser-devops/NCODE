'use strict';
window.NcodeStack=function NcodeStack({detail,T,S,ig,repo,live,next,advance,switchLanguage}){
 const inside=detail.querySelector('#inside'),bar=detail.querySelector('.modal-bar'),label=bar.querySelector('#modal-label');
 const $=s=>detail.querySelector(s),each=s=>[...detail.querySelectorAll(s)];
 const ar=document.documentElement.dir==='rtl',small=matchMedia('(max-width:700px)').matches;
 const reduced=()=>document.documentElement.classList.contains('still');
 const external=(url,text,cls='sh-link')=>`<a href="${url}" target="_blank" rel="noopener" class="${cls}">${text}${S('arr')}</a>`;
 const art=['layers','fire','plate'];
 const names=[T('Inside the stack','طبقات البرغر'),T('On the grill','على الشوّاية'),T('Ready to serve','جاهز للتقديم')];
 const parts=[['intro',T('Overview','المشروع')],['order',T('Order demo','الطلب')],['design',T('Design','التصميم')],['talk',T('Contact','تواصل')]];
 const steps=[
  [T('Add extra cheese','إضافة الجبنة'),'$10.99'],
  [T('Add jalapeños','إضافة الهالابينو'),'$11.49'],
  [T('Cart subtotal','مجموع السلّة'),'$11.49']
 ];
 const media={
  order:{title:T('Ordering The Classic Stack','طلب برغر كلاسيك'),poster:small?'burger-sm':'burger',file:small?'order-sm':'order',duration:'0:09'},
  grill:{title:T('The original cooking sequence','مشهد الطهي الأصلي'),poster:'plate',file:'grill',duration:'0:10'}
 };
 const player=key=>{
  const m=media[key];
  return `<div class="sh-frame sh-${m.file}" data-film="${key}">
   <button class="sh-start" type="button" aria-label="${T('Play','شغّل')} · ${m.title}">
    <img loading="lazy" alt="" src="stack/${m.poster}.webp">
    <span class="sh-play">${S('play')}</span><time dir="ltr">${m.duration}</time>
   </button>
   <span class="sh-err" role="status"></span>
  </div>`
 };
 const zoom=(id,alt,title)=>`<button type="button" class="sh-still" data-image="${id}" aria-label="${T('Enlarge','تكبير')} · ${alt}"><span><img src="stack/${id}.webp" loading="lazy" alt="${alt}"><i>${S('plus')}</i></span><strong>${title}</strong></button>`;
 const linkIcon='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>';
 const tools=document.createElement('div');tools.className='sh-tools';
 tools.innerHTML=`<div class="sh-jumps" role="group" aria-label="${T('Project chapters','فصول المشروع')}">${parts.map(([id,text])=>`<button type="button" data-jump="${id}">${text}</button>`).join('')}</div>
  <button type="button" class="sh-lang" aria-label="${T('Switch to Arabic','التبديل إلى الإنجليزية')}" lang="${ar?'en':'ar'}">${ar?'EN':'عربي'}</button>
  <button type="button" class="sh-copy" title="${T('Copy project link','نسخ رابط المشروع')}" aria-label="${T('Copy project link','نسخ رابط المشروع')}">${linkIcon}</button>
  <div class="sh-share" hidden><span role="status"></span><input dir="ltr" readonly hidden aria-label="${T('Project link','رابط المشروع')}"></div>`;
 bar.insertBefore(tools,bar.querySelector('.close'));
 const role=T('Restaurant website','موقع مطعم');
 label.innerHTML=`<bdi dir="ltr">01 / 11</bdi><span>${T('Selected work','أعمال مختارة')}</span>`;
 inside.innerHTML=`
 <article class="sh">
  <section class="sh-intro" id="sh-intro" aria-labelledby="detail-title" tabindex="-1">
   <div class="sh-scene" aria-hidden="true"><img fetchpriority="high" alt="" src="stack/layers.webp" srcset="stack/layers-sm.webp 940w, stack/layers.webp 1650w" sizes="(max-width:700px) 135vw, 83vw"></div>
   <div class="sh-head">
    <div class="sh-tag">${role} <i></i> ${T('Concept','نموذج تجريبي')}</div>
    <h3 dir="ltr" id="detail-title"><span>Stack</span> <span>House</span></h3>
    <p>${T('Choose your extras and see the price change before you add the burger to your cart.','اختار إضافاتك وشوف السعر يتغيّر قبل ما تضيف البرغر للسلّة.')}</p>
    <div class="sh-actions">
     <button type="button" class="sh-cta sh-watch">${S('play')}${T('Watch the order','شاهد تجربة الطلب')}</button>
     ${external(live,T('Visit live site','افتح الموقع'))}
    </div>
   </div>
   <div class="sh-gallery" role="group" aria-label="${T('Product views','صور المنتج')}">
    <span aria-live="polite">${names[0]}</span>
    ${art.map((id,i)=>`<button type="button" aria-label="${names[i]}" aria-pressed="${!i}"><img src="stack/${id}-thumb.webp" alt=""></button>`).join('')}
   </div>
  </section>
  <section id="sh-order" class="sh-section sh-paper" aria-labelledby="sh-order-name" tabindex="-1">
   <div class="sh-brief">
    <div><div class="sh-tag">${T('The challenge','التحدّي')}</div>
    <h4 id="sh-order-name">${T('From craving<br>to cart.','من أول لقطة<br>للسلة.')}</h4></div>
    <div><p>${T('Some diners want to watch the burger come together. Others already know what they want. How do you serve both?','في زبون بحب يشوف البرغر وهو بيتحضّر، وزبون عارف طلبه من البداية. كيف نخدم الاثنين؟')}</p>
    <p>${T('Diners can skip the film or open the menu from its final scene. Each extra on the product page updates the price before the diner adds the burger to the cart.','الزبون بيقدر يتخطّى الفيلم أو يفتح المنيو من آخر مشهد. وبصفحة الوجبة، كل إضافة بتغيّر السعر قدامه قبل ما يضيف طلبه للسلة.')}</p></div>
   </div>
   <div class="sh-demogrid">
    ${player('order')}
    <div class="sh-receipt">
     <div class="sh-tag">${T('Play from a step','شغّل من أي خطوة')}</div>
     <h5 dir="ltr" lang="en">The Classic Stack</h5>
     <p>${T('Starting price','سعر الوجبة')} <bdi dir="ltr">$9.99</bdi></p>
     <div class="sh-steps" role="group" aria-label="${T('Play from a step','شغّل من الخطوة')}">
      ${steps.map(([name,value],i)=>`<button type="button" data-step="${i}" aria-label="${T('Play from','شغّل من')} ${name}"><time dir="ltr">${S('play')}0:0${2*(i+1)}</time><span>${name}</span><bdi dir="ltr">${value}</bdi></button>`).join('')}
     </div>
     <p class="sh-caption">${T('Recorded on the demo site. Prices are illustrative and checkout is simulated. No payment is taken or order sent.','تسجيل من الموقع التجريبي بأسعار توضيحية ودفع تجريبي. ما بينخصم أي مبلغ ولا بينرسل طلب فعلي.')}</p>
     ${external(live+'product.html?id=classic-stack',T('Try the burger builder','جرّب اختيار الإضافات'))}
    </div>
   </div>
   <details class="sh-proof"><summary>${T('View ordering screens','استعرض شاشات الطلب')}${S('plus')}</summary><div>
    ${zoom('selection',T('Menu with category filters','المنيو مع فلتر الأصناف'),T('Browse the menu','تصفّح المنيو'))}
    ${zoom('burger',T('Product choices before extras','خيارات الوجبة قبل الإضافات'),T('Choose extras','اختيار الإضافات'))}
    ${zoom('added',T('Burger and both extras in the cart','الوجبة والإضافتان في السلّة'),T('Review the cart','مراجعة السلة'))}
   </div></details>
  </section>
  <section id="sh-design" class="sh-section sh-design" aria-labelledby="sh-design-name" tabindex="-1">
   <div class="sh-tag">${T('Behind the design','كواليس التصميم')}</div>
   <h4 id="sh-design-name">${T('Built in layers.','طبقة فوق طبقة.')}</h4>
   <div class="sh-making">
    <div class="sh-direction">
     <h5>${T('Start with the grill.','البداية من الشوّاية.')}</h5>
     <p>${T('We paired an espresso background with cream lettering. Gold picks out the price and the next action, from the menu to the cart.','اخترنا خلفية بلون القهوة ونصّاً كريمياً. الذهبي بيلفت النظر للسعر وللخطوة التالية، من المنيو للسلة.')}</p>
     <div class="sh-swatches" dir="ltr">${['#0C0705','#FFB914','#FFF2DF'].map(c=>`<bdi><i style="background:${c}"></i>${c}</bdi>`).join('')}</div>
     <p class="sh-fonts">${T('Headlines','العناوين')} <bdi>Bricolage Grotesque</bdi><br>${T('Body text','النصوص')} <bdi>DM Sans</bdi></p>
    </div>
    <figure>${player('grill')}<figcaption>${T('Opening film from the site. Scrolling controls the cooking sequence on desktop. Here you can play it at its original speed.','فيلم الافتتاح من الموقع. على الكمبيوتر، التمرير بيتحكّم بمراحل الطهي. هون بتشوف المشهد بسرعته الأصلية.')}</figcaption></figure>
   </div>
   <div class="sh-cut">
    <div class="sh-strip"><img src="stack/sequence.webp" loading="lazy" decoding="async" alt="${T('The layers of the burger come together as you move the slider','طبقات البرغر تتجمّع مع تحريك المؤشر')}"></div>
    <div class="sh-editor">
     <h5>${T('Time the drop.','توقيت نزول الطبقات.')}</h5>
     <p id="sh-scrub-note">${T('On the site, scrolling brings the layers together. Drag the slider to inspect one frame from each second of the original sequence.','بالموقع، التمرير بيجمع طبقات البرغر. حرّك المؤشّر وشوف لقطة من كل ثانية بمشهد التجميع الأصلي.')}</p>
     <label for="sh-range">${T('Explore the sequence','استكشف المشهد')}<output dir="ltr" for="sh-range" aria-hidden="true">0:03 / 0:09</output></label>
     <input id="sh-range" dir="ltr" type="range" min="0" max="9" step="1" value="3" aria-describedby="sh-scrub-note">
    </div>
   </div>
   <div class="sh-code"><div><h5>${T('Keep every choice.','كل اختيار محفوظ.')}</h5><p>${T('After the menu and the product screen, we connected the basket to this browser’s local storage. The diner can revisit the menu without losing the extras.','بعد بناء المنيو وصفحة الوجبة، ربطنا السلة بالتخزين المحلي في المتصفّح. هيك الزبون برجع للمنيو وبتضلّ إضافاته محفوظة.')}</p></div>
   <div><bdi dir="ltr">HTML · CSS · JavaScript · GSAP</bdi>${external(repo,T('View on GitHub','المستودع على GitHub'))}</div></div>
   <div class="sh-mobile">
    <h5>${T('One order, three screens.','طلب واحد، ثلاث شاشات.')}</h5>
    <p>${T('On a phone, check the order summary before choosing delivery or pickup. Tap a screen to inspect it.','على التلفون، بتراجع ملخّص الطلب قبل اختيار التوصيل أو الاستلام. اضغط على أي شاشة لتكبيرها.')}</p>
    <div class="sh-phones">
     ${zoom('menu',T('Mobile menu with filters and search','المنيو والبحث على الهاتف'),T('Menu','المنيو'))}
     ${zoom('cart',T('Cart with extras and delivery estimate','السلة والإضافات وتكلفة التوصيل'),T('Cart','السلة'))}
     ${zoom('checkout',T('Checkout preview and delivery options','معاينة الدفع وخيارات التوصيل'),T('Checkout preview','الدفع التجريبي'))}
    </div>
   </div>
  </section>
  <footer id="sh-talk" tabindex="-1" aria-labelledby="sh-ask">
   <div class="sh-section sh-contact">
    <div class="sh-tag"><bdi dir="ltr">NCODE DIGITAL</bdi></div>
    <h4 id="sh-ask">${T('What’s on<br>your menu?','شو على<br>منيو مطعمك؟')}</h4>
    <div><p>${T('Send us your menu and tell us how you take orders today. We’ll map out the steps your diners need.','ابعتلنا المنيو واحكيلنا كيف بتستقبل الطلبات اليوم، عشان نرتّب معك خطوات الطلب المناسبة لزباينك.')}</p>
    <button type="button" class="sh-cta" data-brief="stack" aria-haspopup="dialog">${T('Plan my menu','نخطّط لموقع مطعمي')}${S('arr')}</button>
    ${external(ig,'Instagram','sh-link')}</div>
   </div>
   <div class="sh-out"><button type="button" class="sh-top">${S('down')}${T('Back to top','للأعلى')}</button><button class="next-case" type="button"><span><small class="over">${T('Next project','المشروع التالي')}</small><bdi>${next}</bdi></span>${S('arr')}</button></div>
  </footer>
 </article>
 <dialog class="sh-view" aria-labelledby="sh-picture-name"><div><b id="sh-picture-name"></b><button type="button" aria-label="${T('Close image','أغلق الصورة')}">${S('close')}</button></div></dialog>`;

 const chapters=parts.map(([id])=>$('#sh-'+id)),jumps=each('[data-jump]');
 const focus=el=>el.focus({preventScroll:true});
 const top=el=>el.getBoundingClientRect().top-detail.getBoundingClientRect().top+detail.scrollTop-bar.offsetHeight;
 const go=(el,target=el,instant=false)=>{
  focus(target);
  detail.scrollTo({top:Math.max(0,top(el)),behavior:instant||reduced()?'instant':'smooth'});
 };
 const stop=()=>each('.sh-frame video').forEach(v=>v.pause());
 const visibility='IntersectionObserver' in window?new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(isIntersecting)target.dataset.seen='yes';
   else if(target.dataset.seen)target.pause()
  }
 },{root:detail}):null;
 const stepsUI=each('[data-step]');
 const mark=(btn,active)=>{
  if(active)btn.setAttribute('aria-current','step');
  else btn.removeAttribute('aria-current')
 };
 // Chromium may report a zero-length seekable range on static hosts without
 // byte ranges. Only materialise the short order clip when a seek requires it.
 const network=new AbortController();
 let objectURL;
 function cue(video,seconds){
  if(!video.isConnected)return;
  const ranges=video.seekable;
  if(seconds && /^https?:/.test(video.src) && ranges.length && ranges.end(0)===0 && !video.dataset.linear){
   if(video.dataset.loading)return;
   video.dataset.loading='yes';
   fetch(video.src,{signal:network.signal}).then(r=>{
    if(!r.ok)throw Error('Media unavailable');
    return r.blob()
   }).then(blob=>{
    if(!video.isConnected)return;
    objectURL=URL.createObjectURL(blob);video.src=objectURL;
    video.onloadedmetadata=()=>cue(video,+video.dataset.at);
    video.play().catch(()=>{})
   }).catch(()=>{
    if(!video.isConnected)return;
    video.dataset.linear='yes';video.play().catch(()=>{})
   }).finally(()=>delete video.dataset.loading);
  }else video.currentTime=seconds
 }
 function play(key,step=-1){
  const m=media[key],frame=$(`[data-film="${key}"]`),start=frame.querySelector('.sh-start');
  let video=frame.querySelector('video');
  stop();
  if(!video){
   video=document.createElement('video');
   video.playsInline=true;video.controls=true;video.muted=true;
   video.setAttribute('aria-label',m.title);
   video.setAttribute('dir','ltr');
   video.poster=`stack/${m.poster}.webp`;
   video.onplay=()=>each('.sh-frame video').forEach(v=>{if(v!==video)v.pause()});
   video.onerror=()=>{
    if(!video.isConnected)return;
    frame.querySelector('.sh-err').textContent=T('Video unavailable. See the stills below.','تعذّر تشغيل الفيديو. الصور متاحة بالأسفل.');
    visibility?.unobserve(video);video.remove();start.hidden=false
   };
   if(key==='order')video.ontimeupdate=()=>{
    if(!video.isConnected)return;
    const t=video.currentTime,index=t>=(small?5:5.55)?2:t>=3.5?1:t>=1.92?0:-1;
    stepsUI.forEach((b,i)=>mark(b,i===index));
    if(!manualEdit&&!document.documentElement.classList.contains('still')){
     scrub.value=Math.round(9*Math.min(1,t/(small?5.27:5.85)));setFrame()
    }
   };
   start.hidden=true;frame.append(video);
   video.dataset.clip=m.file+'.mp4';
   video.src='stack/'+video.dataset.clip;
   visibility?.observe(video)
  }
  if(key==='order'){
   const at=[2,3.72,small?5.27:5.85][step]||0;
   video.dataset.at=at;
   if(video.readyState)cue(video,at);
   else video.onloadedmetadata=()=>cue(video,+video.dataset.at)
  }
  video.play().catch(()=>{/* Native controls remain available if autoplay is blocked. */});
  if(step<0)focus(video);
 }
 each('.sh-start').forEach(btn=>btn.onclick=()=>play(btn.parentNode.dataset.film));
 stepsUI.forEach((btn,i)=>btn.onclick=()=>{
  const frame=$('[data-film=order]'),rect=frame.getBoundingClientRect();
  if(rect.top<bar.offsetHeight||rect.bottom>detail.clientHeight)go(frame,btn,true);
  play('order',i)
 });
 $('.sh-watch').onclick=()=>{go($('.sh-demogrid'),$('#sh-order'),true);play('order')};
 jumps.forEach((btn,i)=>btn.onclick=()=>{stop();go(chapters[i])});
 $('.sh-top').onclick=()=>go(chapters[0]);
 $('.next-case').onclick=e=>advance(e.currentTarget);
 const scrub=$('#sh-range');
 const setFrame=()=>{
  const n=scrub.valueAsNumber;
  $('.sh-strip').style.setProperty('--position',100*n/9+'%');
  $('.sh-editor output').textContent='0:0'+n+' / 0:09';
  scrub.setAttribute('aria-valuetext',T('Second '+n+' of 9','الثانية '+n+' من 9'))
 };
 let manualEdit=false;
 scrub.oninput=()=>{manualEdit=true;setFrame()};setFrame();
 const build=$('.sh-editor');
 if(build){
  const jump=document.createElement('button');jump.className='stack-match';jump.type='button';
  jump.innerHTML=S('play')+T('See it in the cart','شاهدها في السلة');
  jump.onclick=()=>{manualEdit=false;stepsUI[2].click()};
  build.append(jump)
 }
 const thumbs=each('.sh-gallery button');
 thumbs.forEach((b,i)=>b.onclick=()=>{
  if(b.getAttribute('aria-pressed')==='true')return;
  thumbs.forEach((t,n)=>t.setAttribute('aria-pressed',String(i===n)));
  const scene=$('.sh-scene'),img=scene.firstElementChild.cloneNode();
  img.removeAttribute('srcset');
  img.src='stack/'+(i===0&&small?'layers-sm':art[i])+'.webp';
  scene.dataset.art=art[i];scene.replaceChildren(img);
  $('.sh-gallery span').textContent=names[i];
 });
 const view=$('.sh-view');
 each('.sh-still').forEach(btn=>btn.onclick=()=>{
  stop();
  const img=btn.querySelector('img');
  $('#sh-picture-name').textContent=btn.querySelector('strong').textContent;
  const pic=view.querySelector('img')||new Image();
  pic.src=img.src;pic.alt=img.alt;
  if(!pic.parentNode)view.append(pic);
  view.classList.toggle('sh-wide',!!btn.closest('.sh-proof'));
  view.showModal();view.scrollTop=0;
  const right=btn.dataset.image==='added'||btn.dataset.image==='burger';
  view.scrollLeft=right===ar?0:(ar?-1:1)*view.scrollWidth
 });
 view.querySelector('button').onclick=()=>view.close();
 view.onclick=e=>{if(e.target===view)view.close()};
 const share=$('.sh-share'),copy=$('.sh-copy');
 let timer,raf=0;
 copy.onclick=async()=>{
  clearTimeout(timer);
  const input=share.querySelector('input'),local=location.protocol==='file:';
  let copied=false;
  if(!local)try{await navigator.clipboard.writeText(location.href);copied=true}catch{}
  share.hidden=false;input.hidden=copied;
  share.querySelector('span').textContent=local?T('Local preview only','معاينة محلية فقط'):copied?T('Link copied','تم نسخ الرابط'):T('Select and copy','حدّد وانسخ الرابط');
  if(!copied){input.value=location.href;input.select()}
  else timer=setTimeout(()=>share.hidden=true,2300)
 };
 share.onfocusout=()=>{share.hidden=true};
 const meter=document.createElement('i');
 meter.className='case-progress';meter.setAttribute('aria-hidden','true');bar.append(meter);
 let lastChapter=-1;
 const index=(n=detail.scrollTop,max=detail.scrollHeight-detail.clientHeight)=>{
  if(n>=max-2)return 3;
  const cut=detail.getBoundingClientRect().top+bar.offsetHeight+12;
  for(let i=chapters.length-1;i>0;i--)if(chapters[i].getBoundingClientRect().top<cut)return i;
  return 0
 };
 const sync=()=>{
  const pos=detail.scrollTop,max=Math.max(1,detail.scrollHeight-detail.clientHeight);
  const current=index(pos,max);
  if(current!==lastChapter){
   jumps[lastChapter]?.removeAttribute('aria-current');
   jumps[current]?.setAttribute('aria-current','location');lastChapter=current
  }
  meter.style.transform='scaleX('+Math.min(1,Math.max(0,pos/max))+')';
  raf=0
 };
 const schedule=()=>{if(!raf)raf=requestAnimationFrame(sync)};
 detail.addEventListener('scroll',schedule);
 window.addEventListener('resize',schedule);
 $('.sh-lang').onclick=()=>{
  const pos=index(),chapter=chapters[pos];
  const ratio=Math.max(0,(detail.scrollTop-top(chapter))/chapter.offsetHeight);
  const expanded=$('.sh-proof').open,selected=thumbs.findIndex(btn=>btn.getAttribute('aria-pressed')==='true');
  const frame=scrub.value;
  switchLanguage();
  $('#sh-range').value=frame;$('#sh-range').dispatchEvent(new Event('input'));
  const destination=$('#'+chapter.id);
  $('.sh-proof').open=expanded;
  if(selected>0)each('.sh-gallery button')[selected].click();
  const restore=()=>{if(destination.isConnected)detail.scrollTop=pos===3?detail.scrollHeight:top(destination)+ratio*destination.offsetHeight};
  restore();requestAnimationFrame(restore);
  focus($('.sh-lang'))
 };
 if(!detail.open)detail.showModal();
 detail.scrollTop=0;focus(bar.querySelector('.close'));sync();
 return ()=>{
  detail.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);
  cancelAnimationFrame(raf);clearTimeout(timer);visibility?.disconnect();
  network.abort();
  if(objectURL)URL.revokeObjectURL(objectURL);
  if(view.open)view.close();
  each('.sh-frame video').forEach(v=>{v.onerror=v.onplay=v.onloadedmetadata=v.ontimeupdate=null;v.pause();v.removeAttribute('src');v.load()});
  meter.remove();tools.remove();inside.replaceChildren()
 };
};
