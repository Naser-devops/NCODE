/* The coordinates below correspond to the original, unmodified project stills. */
'use strict';
window.NcodeChapters=function({detail,p,id,T,S,external,repo,path,next,advance,switchLanguage,still}){
 const local=q=>detail.querySelector(q),all=q=>Array.from(detail.querySelectorAll(q));
 const copy=window.NCODE_CASES[id],rtl=document.documentElement.dir==='rtl';
 const casebook={
  velora:{
   name:['Velora','Parfum'],cta:['Explore the catalogue','استكشف الكتالوج'],
   question:['How do you choose a scent on a screen?','كيف تختار عطراً من وراء الشاشة؟'],
   intent:['The first impression is all light and glass. When someone starts looking for a scent, the interface gets quieter and gives the choices more space.','أول انطباع من الضوء والزجاج. ولما يبدأ الزائر يختار، تهدأ الواجهة وتتّسع المساحة للبحث.'],
   role:['Team project · Fragrance store','مشروع جماعي · متجر عطور'],
   invitation:['What’s in your collection?','شو في مجموعتك؟'],
   prompt:['Tell us what makes one product different from the next.','احكيلنا شو اللي بيميّز كل منتج عن الثاني.'],
   title:['Inside the shop','داخل المتجر'],
   frames:[
    [6,[0,0,100,100],'First impression','الانطباع الأول',...copy[1]],
    [7,[7,37,23,9],'Search','البحث','Start with a name. A search field sits next to the filters so the shopper can keep the same query.','حقل البحث بجوار الفلاتر عشان يظل اسم العطر موجود أثناء الاختيار.'],
    [7,[45,37,17,9],'Family','العائلة العطرية','The scent-family selector narrows the choice. This capture shows the catalogue interface without a connected product list.','خيار العائلة العطرية يضيّق نطاق البحث. اللقطة تعرض واجهة الكتالوج من دون قائمة منتجات متصلة.'],
    [7,[77,37,16,9],'Sort','الترتيب','Sorting stays in the same row as search and filters. The controls stay together even when the list is empty.','خيار الترتيب في صف واحد مع البحث والتصفية، حتى عندما تكون القائمة فارغة.']
   ]
  },
  tower:{
   name:['The Digital','Tower'],cta:['Enter the lobby','ادخل الردهة'],
   question:['What if a building were the menu?','شو لو كان المبنى نفسه هو القائمة؟'],
   intent:['The challenge is orientation. A lit window marks a place. A cut to the lobby turns it into a room you can recognise on the way back.','التحدّي إنك تعرف وين وصلت. من ضوء الشباك إلى الردهة، لكل مساحة ملامح بتساعدك ترجع إلها.'],
   role:['Spatial portfolio · Six floors','معرض أعمال مكاني · ستة طوابق'],
   invitation:['Where should we take them?','لوين نأخذ زوّارك؟'],
   prompt:['Show us the place or the idea you want people to explore.','احكيلنا عن المكان أو الفكرة اللي بدك الناس تستكشفها.'],
   title:['A change of place','من الخارج للداخل'],
   frames:[
    [6,[0,0,100,100],'Exterior','المبنى',...copy[1]],
    [7,[0,0,100,100],'Lobby','الردهة',...copy[3]]
   ]
  },
  gym:{
   name:['Gym','Reserve'],cta:['See the booking flow','شاهد خطوات الحجز'],
   question:['Can I train today?','في حصّة متاحة اليوم؟'],
   intent:['A member checking a phone between commitments needs a time, a place and a clear status. The schedule brings the date and remaining spots into one view.','المشترك المستعجل بده يعرف الموعد وإذا فيه مكان. شاشة الجدول بتجمع التاريخ والمقاعد الباقية وحالة الحجز.'],
   role:['Membership · Booking platform','منصة عضويات وحجوزات'],
   invitation:['How full is your next class?','قديش ضلّ مكان بالحصّة؟'],
   prompt:['Tell us how members book and how you confirm a place.','كيف المشترك بيحجز عندكم، وكيف بتأكدوا له مكانه؟'],
   title:['Read the schedule','من الموعد للحجز'],
   frames:[
    [6,[0,0,100,100],'Join','التسجيل',...copy[1]],
    [7,[3,36,93,16],'Date','التاريخ','One date field filters the schedule. The clear action sits beside it for anyone comparing days.','اختيار يوم واحد بيفلتر الجدول. وبجانبه زر لمسح التاريخ لو بدك تقارن الأيام.'],
    [7,[4,81,27,9],'Open spots','المقاعد','Read the remaining capacity on the class itself, before requesting a place.','عدد المقاعد الباقية ظاهر على نفس الحصّة قبل طلب الحجز.'],
    [7,[28,10,44,8],'Status','حالة الطلب','The captured screen says the reservation is pending. A submitted request still needs confirmation.','اللقطة بتبيّن إن طلب الحجز قيد الانتظار ولسّه بحاجة لتأكيد.']
   ]
  },
  student:{
   name:['Student','Hub'],cta:['Inside the student space','شاهد مساحة الطالب'],
   question:['Where did I leave off?','وين وصلت بدراستي؟'],
   intent:['A first visit is about discovery. On a return visit, the student already knows the course. The project separates these moments into a public entrance and a personal learning space.','أول زيارة للاستكشاف. ولما يرجع الطالب بكون عارف مساقه. عشان هيك في مدخل عام ومساحة خاصة للتعلّم.'],
   role:['Education · Learning platform','تعليم · منصة مساقات'],
   invitation:['What will you teach?','شو حابّ تعلّم؟'],
   prompt:['Tell us about the first lesson and who it is for.','احكيلنا عن أول درس ومين رح يتعلّم منه.'],
   title:['Two ways in','قبل الدخول وبعده'],
   frames:[
    [6,[0,0,100,100],'Public home','الصفحة العامة',...copy[1]],
    [7,[0,0,100,100],'After sign-in','حساب الطالب',...copy[3]],
    [7,[23,3,36,49],'Course card','بطاقة المساق','In the student space, colour separates courses and each card has a direct route to the material.','في مساحة الطالب، اللون بيميّز المساق وبطاقته بتوصّل الطالب للمادة مباشرة.']
   ]
  },
  yalla:{
   name:['Yalla','Car'],cta:['Follow the rental','تابع رحلة التأجير'],
   question:['One car. Who does what?','سيارة واحدة، ومين مسؤول عن كل خطوة؟'],
   intent:['The renter needs a car for specific dates. The company needs to review the request. The administrator needs a view of the operation. One product connects these three roles.','المستأجر بده سيارة لفترة محدّدة، والشركة بتراجع الطلب، والإدارة بتتابع العملية. المنصة بتربط الأدوار الثلاثة.'],
   role:['Rental marketplace · Test payments','منصة تأجير · دفع اختباري'],
   invitation:['What’s in your fleet?','شو بتأجّروا؟'],
   prompt:['Tell us who looks after availability, approvals and bookings.','مين عندكم بتابع التوفّر والموافقات والحجوزات؟'],
   title:['A rental, three roles','حجز واحد بثلاثة أدوار'],
   frames:[
    [6,[35,36,43,13],'Renter','المستأجر','The project overview shows the date range and vehicle search together.','الصورة التعريفية بتجمع تواريخ التأجير والبحث عن سيارة.'],
    [6,[81,39,18,14],'Fleet','الشركة','The company reviews the request. The highlighted area is part of the project overview.','شركة التأجير بتراجع الطلب. المنطقة المحدّدة جزء من العرض التعريفي للمشروع.'],
    [6,[1,76,28,8],'Admin','الإدارة','Administration is a separate role. The overview lists the dashboard, while payments run in Stripe test mode.','الإدارة إلها دور منفصل. اللوحة مذكورة في العرض، والدفع تجريبي عبر Stripe.'],
    [7,[0,0,100,100],'Arabic search','البحث بالعربية',...copy[3]]
   ]
  }
 };
 const levelNames=[
  ['Reception & professional profile','الاستقبال والملف المهني'],
  ['Frontend & creative studio','الواجهات والاستوديو الإبداعي'],
  ['Backend engineering lab','مختبر تطوير الخوادم'],
  ['AWS & cloud computing','السحابة وخدمات AWS'],
  ['Cybersecurity & networking','الأمن السيبراني والشبكات'],
  ['Rooftop & contact','السطح والتواصل']
 ];
 const evidence={
  gym:{
   title:['After the request','بعد طلب الحجز'],
   body:['The member and the club see different sides of the same schedule. Numbers in these screens are sample records.','المشترك وإدارة النادي بيشوفوا نفس الجدول من زاويتين. الأرقام الظاهرة بيانات تجريبية.'],
   views:[
    ['04-my-reservations.jpg','My bookings','حجوزاتي','Upcoming sessions stay separate from the member’s history.','الحصص القادمة منفصلة عن سجل الحجوزات السابقة.'],
    ['05-admin-dashboard.jpg','Club dashboard','لوحة النادي','The club can see which requests are still pending.','إدارة النادي بتشوف عدد الطلبات اللي لسه بانتظار التأكيد.'],
    ['06-manage-classes.jpg','Time slots','إدارة الحصص','Staff can update class times and capacity in one place.','الموظف بيدير المواعيد وعدد المقاعد من شاشة واحدة.']
   ]
  },
  student:{
   title:['A course takes shape','كيف يتكوّن المساق؟'],
   body:['Follow the screens from creating a course to taking a lesson.','تتبّع الشاشات من إعداد المساق إلى فتح الدرس.'],
   views:[
    ['06-add-course.png','Create','إنشاء','The author starts with a title and a description.','المؤلف ببدأ باسم المساق ووصفه.'],
    ['05-admin-panel.png','Organise','تنظيم','The admin panel brings the courses and editing tools together.','لوحة الإدارة بتجمع المساقات وأدوات تعديلها.'],
    ['04-course-learning.png','Learn','تعلّم','The lesson player and the course outline share the same screen.','الدرس وقائمة المحتوى بجانب بعض عشان الطالب يقدر يتنقّل بينهم.']
   ]
  }
 }[id];
 function proof(){
  if(!evidence)return '';
  return '<section class="cs-proof"><div><h4>'+T(...evidence.title)+'</h4><p>'+T(...evidence.body)+'</p><div class="cs-tabs" role="group" aria-label="'+T(...evidence.title)+'">'+evidence.views.map((r,i)=>'<button type="button" aria-pressed="'+(i===0)+'">'+T(r[1],r[2])+'</button>').join('')+'</div></div>'+
  '<div class="cs-deck"><button class="cs-look" aria-label="'+T('Enlarge screen','كبّر الشاشة')+'" aria-haspopup="dialog">'+S('plus')+'</button><p aria-live="polite"></p></div></section>'
 }
 const data=casebook[id],bar=local('.modal-bar'),tools=document.createElement('div');
 const primary=T(...data.cta),idx=String(next.index+1).padStart(2,'0');
 tools.className='cs-tools';
 tools.innerHTML='<button class="cs-skip">'+T('Screens','الشاشات')+'</button><button data-brief="'+id+'">'+T('Contact','تواصل')+'</button>';
 bar.insertBefore(tools,local('.close'));
 const cover='<img alt="" class="cs-cover" src="art/'+id+'.webp" srcset="art/'+id+'-sm.webp 820w, art/'+id+'.webp '+(['tower','yalla'].includes(id)?1920:1536)+'w" sizes="(max-width:720px) 100vw, 66vw" fetchpriority="high">';
 const cta='<button class="cs-launch">'+primary+S('down')+'</button>';
 const live=p[10]?external(p[10],T('Visit live site','افتح الموقع'),'cs-link'):'';
 const span=t=>'<span>'+t+'</span>';
 const tags=p[3].split(' · ').map(span).join('');
 const rail=data.frames.map((f,i)=>'<button type="button" data-still="'+i+'">'+T(f[2],f[3])+'</button>').join('');
 const alt=T('Enlarge screen','كبّر الشاشة');
 const heading=f=>T(f[2],f[3]);
 const special=id==='tower'?'<div class="tower-floors"><span>'+T('Explore the façade','استكشف الواجهة')+'</span><div dir="ltr">'+[1,2,3,4,5,6].map(i=>'<button aria-label="'+T('Level ','مستوى ')+i+' · '+T(...levelNames[i-1])+'" data-floor="'+i+'">0'+i+'</button>').join('')+'</div></div>':'';
 local('#inside').innerHTML=`
 <article class="story">
  <div class="cs-opening">
   <div class="cs-media" aria-hidden="true">${cover}<i></i></div>
   <div class="cs-first"><h3 id="detail-title" dir="ltr">${data.name.map(t=>'<span>'+t+'</span>').join(' ')}</h3>
   <strong>${T(...data.role)}</strong><p>${T(p[4],p[5])}</p>
   <div class="cs-buttons">${cta}${live}</div></div>
  </div>
  <div class="cs-intent"><h4>${T(...data.question)}</h4><div><p>${T(...data.intent)}</p><div class="cs-tech" dir="ltr">${tags}</div></div></div>
  <section class="cs-show" aria-labelledby="show-title">
   <div class="cs-reading">
    <h4 id="show-title" tabindex="-1">${T(...data.title)}</h4>
    <div class="cs-options" role="group" aria-label="${primary}">${rail}</div>
    <div class="cs-observation" aria-live="polite"></div>
    ${special}
   </div>
   <div class="cs-board">
    <button class="cs-enlarge" aria-label="${alt}" aria-haspopup="dialog"><span class="cs-image"><img alt=""><i></i></span>${S('plus')}</button>
    <div class="cs-legend"><span>${T(id==='yalla'?'Project visuals':'Interface stills',id==='yalla'?'صور المشروع':'لقطات واجهات')}</span><button class="cs-zoom">${alt}${S('plus')}</button></div>
    <div class="cs-sequence"><span class="cs-progress" aria-hidden="true"><i></i></span><button type="button" class="cs-forward"></button></div>
   </div>
  </section>
  ${proof()}
  <div class="cs-source">
   <div>${external(repo(p),T('View on GitHub','شاهد المستودع'))}${live}</div>
   <button class="cs-start">${T('Back to top','للأعلى')}${S('down')}</button>
  </div>
  <div class="cs-ask"><h4>${T(...data.invitation)}</h4><div><p>${T(...data.prompt)}</p><button class="pill" data-brief="${id}" aria-haspopup="dialog">${T('Discuss my project','نحكي عن مشروعي')}${S('arr')}</button></div></div>
  <button class="next-case cs-next"><span><small>${T('Next project','المشروع التالي')} <bdi>${idx} / 11</bdi></small><bdi dir="ltr">${next.p[1]}</bdi></span><img alt="" loading="lazy" src="${next.index<6?'art/':'assets/'}${next.p[6]}-sm.webp">${S('arr')}</button>
 </article>
 <dialog class="cs-view"><div><b></b><button aria-label="${T('Close image','أغلق الصورة')}">${S('close')}</button></div><img alt=""></dialog>`;
 const pic=local('.cs-image img'),note=local('.cs-observation'),bounds=local('.cs-image i'),zoom=local('.cs-view');
 const options=all('.cs-options button'),floors=all('[data-floor]');
 let frame=0,level=null,rev=0,raf=0;
 const masks={
  velora:['inset(0 50% 0 50%)','inset(0 0 0 0)'],
  tower:['inset(100% 0 0 0)','inset(0 0 0 0)'],
  student:['inset(0 100% 0 0)','inset(0 0 0 0)'],
  gym:['circle(0% at 50% 50%)','circle(74% at 50% 50%)'],
  yalla:['inset(0 0 0 100%)','inset(0 0 0 0)']
 };
 function choose(i,n=null){
  const f=data.frames[i],image=path(p[f[0]]),change=pic.getAttribute('src')!==image;
  const caption=heading(f),seq=++rev;
  const box=n?[34, [71,58,46,34,22,10][n-1],40,11]:f[1];
  const oldLevel=level;
  level=n;
  const forward=local('.cs-forward'), nextFrame=(i+1)%data.frames.length;
  forward.innerHTML=(nextFrame?T('Next','التالي'):T('Replay','من البداية'))+' · '+heading(data.frames[nextFrame])+S('down');
  forward.onclick=()=>choose(nextFrame);
  local('.cs-progress i').style.transform='scaleX('+((i+1)/data.frames.length)+')';
  const stage=local('.cs-image');
  stage.style.setProperty('--floor',n||0);
  stage.classList.toggle('inside-tower',!!n);
  stage.style.setProperty('--floor-shift',n?((n-3.5)*5.4)+'%':'0%');
  const delta=frame-i;
  const dir=(rtl?-1:1)*Math.sign(delta);
  if(!still()&&pic.animate&&frame!==i&&!change&&!n&&!oldLevel){
   pic.animate([{transform:'translateX('+dir*2+'%) scale(1.035)'},{transform:'none'}],{duration:470,easing:'cubic-bezier(.15,.72,.18,1)'})
  }
  if(!still()&&delta&&stage.animate){
   const frames={
    velora:['perspective(900px) rotateY('+dir*4+'deg)','none'],
    gym:['translateY(4%) scale(.98)','none'],
    yalla:['translateX('+dir*6+'%)','none'],
    student:['perspective(900px) rotateY('+dir*11+'deg)','none']
   }[id];
   if(frames)stage.animate(frames.map(transform=>({transform})),{duration:470,easing:'cubic-bezier(.19,.73,.21,1)'})
  }
  frame=i;
  options.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  floors.forEach((b,j)=>b.setAttribute('aria-pressed',n===j+1));
  note.innerHTML='<p>'+ (n?'<bdi>0'+n+'</bdi> · '+T(...levelNames[n-1])+'<br>'+T('Enter the room on the live site.','استكشف الطابق في الموقع الحي.'):T(f[4],f[5]))+'</p>';
  pic.alt=p[1]+' · '+caption;
  bounds.hidden=box[2]===100;
  ['left','top','width','height'].forEach((k,j)=>bounds.style[k]=box[j]+'%');
  if(change){
   pic.src=image;
   pic.decode().then(()=>{
    if(!pic.isConnected||still()||seq!==rev||!pic.animate)return;
    const [clipPath,to]=masks[id];
    pic.animate([{clipPath,transform:'scale(1.035)'},{clipPath:to,transform:'none'}],{duration:470,easing:'cubic-bezier(.18,.76,.19,1)'})
   }).catch(()=>{})
  }
 }
 options.forEach((b,i)=>{
  b.onclick=()=>choose(i);
  b.onkeydown=e=>{const delta={ArrowRight:1,ArrowLeft:-1}[e.key];if(!delta)return;
   e.preventDefault();const j=(i+options.length+(rtl?-1:1)*delta)%options.length;choose(j);options[j].focus()}
 });
 floors.forEach((b,i)=>b.onclick=()=>choose(0,i+1));
 choose(0);
 const jump=()=>{
  choose(['gym','student','yalla'].includes(id)?0:1);
  const target=local('.cs-show');
  detail.scrollTo({top:target.getBoundingClientRect().top+detail.scrollTop-bar.offsetHeight,behavior:still()?'instant':'smooth'});
  local('#show-title').focus({preventScroll:true})
 };
 local('.cs-skip').onclick=local('.cs-launch').onclick=jump;
 local('.cs-start').onclick=()=>{detail.scrollTo({top:0,behavior:still()?'instant':'smooth'});local('.close').focus({preventScroll:true})};
 let proofIndex=0;
 function enlarge(src,alt){
  const img=zoom.querySelector('img');img.src=src;img.alt=alt;
  zoom.querySelector('b').textContent=alt;zoom.setAttribute('aria-label',alt);zoom.showModal();zoom.scrollTop=0;
  zoom.scrollLeft=rtl?-zoom.scrollWidth:0
 }
 local('.cs-enlarge').onclick=local('.cs-zoom').onclick=()=>enlarge(pic.src,pic.alt);
 function focusProof(i){
  if(!evidence)return;
  const view=evidence.views[i],deck=local('.cs-look'),img=new Image(),sign=(i>=proofIndex?1:-1)*(rtl?-1:1);
  proofIndex=i;
  all('.cs-tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  local('.cs-deck p').textContent=T(view[3],view[4]);
  const prior=deck.querySelector('img:last-of-type');
  img.alt=T(view[1],view[2]);img.loading=prior?'eager':'lazy';img.decoding='async';
  img.onload=()=>{
   if(!img.isConnected||img!==deck.querySelector('img:last-of-type'))return;
   const purge=()=>{if(img===deck.querySelector('img:last-of-type'))[...deck.querySelectorAll('img')].filter(x=>x!==img).forEach(x=>x.remove())};
   if(!prior||still()||!img.animate)return purge();
   const frames={
    gym:[{transform:'translateY('+sign*80+'%) scale(.86)',opacity:.4},{transform:'none',opacity:1}],
    student:[{transform:'rotateY('+sign*77+'deg)',opacity:.35,transformOrigin:sign===1?'left':'right'},{transform:'rotateY(0deg)',opacity:1,transformOrigin:sign===1?'left':'right'}]
   };
   img.animate(frames[id],{duration:470,easing:'cubic-bezier(.18,.78,.18,1)'}).finished.then(purge).catch(purge)
  };
  img.src='assets/'+view[0];deck.append(img);
  deck.onclick=()=>enlarge(img.src,img.alt)
 }
 if(evidence){
  all('.cs-tabs button').forEach((btn,i)=>btn.onclick=()=>{if(i!==proofIndex)focusProof(i)});
  focusProof(0)
 }
 zoom.querySelector('button').onclick=()=>zoom.close();
 zoom.onclick=e=>{if(e.target===zoom)zoom.close()};
 local('.cs-next').onclick=e=>advance(next.p,e.currentTarget);
 const active=local('.cs-cover'),intro=local('.cs-opening');
 const meter=document.createElement('i');
 meter.className='case-progress';meter.setAttribute('aria-hidden','true');bar.append(meter);
 let lastTravel=-1;
 function sync(){
  raf=0;
  const pos=detail.scrollTop,ratio=still()?0:Math.min(1,pos/Math.max(1,intro.offsetHeight));
  const read=pos/Math.max(1,detail.scrollHeight-detail.clientHeight);
  meter.style.transform='scaleX('+Math.min(1,Math.max(0,read))+')';
  if(active&&ratio!==lastTravel){active.style.setProperty('--travel',ratio);lastTravel=ratio}
 }
 const schedule=()=>{if(!raf)raf=requestAnimationFrame(sync)};
 detail.addEventListener('scroll',schedule);addEventListener('resize',schedule);
 document.addEventListener('nc-motion',schedule);
 return {state:()=>[frame,level,proofIndex],resume:([i,n,j])=>{choose(i,n);if(j)focusProof(j)},clear(){
  if(zoom.open)zoom.close();
  cancelAnimationFrame(raf);detail.removeEventListener('scroll',schedule);removeEventListener('resize',schedule);document.removeEventListener('nc-motion',schedule);
  meter.remove();tools.remove()
 }}
};
