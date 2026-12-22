/* Additional studies use the supplied art, interface and collaboration board.
   Network illustrations explain design choices. They are not live telemetry. */
window.NcodeFieldnotes = ({p,id,next,inside,T,S,path,external,repo,advance,diagram,still})=>{
 const cloud=p[2]==='cloud',scale=id==='aws-high-availability-web-app';
 const cases={
  'mazad-motors':{
   name:['Mazad','Motors'],type:['Vehicle marketplace','معرض سيارات'],
   chapter:['From the showroom to an account','من المعرض إلى حساب المشتري'],
   note:['Art direction study · Project cover','دراسة بصرية · غلاف المشروع'],
   steps:[
    ['Showroom','المعرض','The car sets the tone. The showroom brings the vehicles together so a buyer can choose one to inspect.','في المعرض يشاهد المشتري السيارات المتاحة ويختار سيارة لاستكشافها.',1],
    ['Details','التفاصيل','Each vehicle has its own detail view. The auction view gives the buyer a separate place to follow the sale.','لكل سيارة شاشة تفاصيل، وللمزاد شاشة منفصلة لمتابعة البيع.',1.42,'24% 60%'],
    ['Buyer','المشتري','The customer account is the personal part of the experience, separate from the public vehicle catalogue.','حساب العميل هو المساحة الشخصية للمشتري، منفصل عن المعرض العام للسيارات.',1.23,'78% 35%']
   ],ask:['Building a vehicle marketplace?','بتجهّز معرض سيارات؟']
  },
  'abjad-lms':{
   name:['Abjad','LMS'],type:['Arabic learning platform','منصة لتعلّم العربية'],
   chapter:['Inside the teaching dashboard','داخل لوحة المدرّس'],
   note:['Teaching overview · Interface capture','نظرة عامة للتدريس · لقطة من الواجهة'],
   steps:[
    ['Overview','نظرة عامة','Students browse courses by level and take quizzes. This view shows the other side of the platform, where teachers manage their courses.','يختار الطالب الدورات حسب المستوى ويحلّ الاختبارات. هنا نعرض جانب المدرّس وإدارة المساقات.',1],
    ['Courses','المساقات','Course and enrolment totals sit above recent courses. The teacher can see the overall picture before opening a specific class.','تظهر إحصائيات الدورات والتسجيل فوق قائمة أحدث الدورات، فيقرأ المدرّس الصورة العامة قبل الدخول لمساق محدّد.',1.65,'23% 8%'],
    ['Activity','النشاط','Recent courses appear as rows with their publication status. Activity and feedback are grouped separately.','تعرض قائمة الدورات حالة النشر لكل دورة، ويظهر النشاط والتقييم في مساحة مستقلة.',1.75,'36% 88%']
   ],ask:['Planning a learning platform?','بدّك منصة للتعليم؟']
  },
  taqweem:{
   name:['Taqweem'],type:['Dental care · Team collaboration','عيادات الأسنان · عمل جماعي'],
   note:['Team project · Product overview','مشروع جماعي · نظرة على المنتج'],
   chapter:['Our role in the clinic workflow','دورنا في تنظيم رحلة المواعيد'],
   steps:[
    ['Bookings','الحجوزات','Our contribution to this team project covered the experience of booking a dental appointment.','ساهمنا ضمن الفريق في تصميم تجربة حجز موعد في عيادة الأسنان.',1],
    ['Visit types','أنواع الزيارات','Our scope included managing appointment types so different visits could be distinguished during booking.','شمل نطاق عملنا إدارة أنواع المواعيد حتى يمكن التمييز بين الزيارات عند الحجز.',1.43,'74% 48%'],
    ['Priorities','الأولويات','We helped set product priorities. This board shows the wider clinic platform built with the team.','شاركنا في تحديد أولويات المنتج. تعرض الصورة المنصة الأشمل التي طوّرها الفريق.',1.46,'5% 54%']
   ],ask:['Need a booking experience?','بدّك نظام مواعيد؟']
  }
 };
 const c=cloud?{
  name:scale?['High-availability','web app']:['Multi-zone','infrastructure'],
  type:scale?['Deployment exercise','تجربة نشر سحابي']:['Reference architecture','تصميم معماري مرجعي'],
  note:['Illustration · Sample topology','رسم توضيحي · توزيع افتراضي'],
  chapter:scale?['How capacity changes','كيف يتغيّر عدد الخوادم؟']:['How a request travels','كيف ينتقل الطلب؟'],
  steps:[
   ['Traffic','الزيارات','A visitor sends a request to the public endpoint. Follow the highlighted route in the diagram.','يرسل الزائر طلباً إلى نقطة الدخول العامة. تتبّع المسار المضيء في الرسم.'],
   ['Load balancing','توزيع الحمل','The load balancer routes the request to an available server instead of directing every visitor to the same machine.','يوجّه موازن الأحمال الطلب إلى خادم متاح لتوزيع الزيارات بين الخوادم.'],
   scale?['Scale out','التوسّع','The example adds a server to show how an Auto Scaling group can accommodate demand. No live resources are provisioned here.','نضيف خادماً افتراضياً لتوضيح التوسّع مع زيادة الطلب. الرسم لا يشغّل موارد حقيقية.']:['Availability zones','مناطق التوافر','Private servers are spread across zones. The architecture gives the load balancer more than one destination for a request.','تتوزّع الخوادم الخاصة بين مناطق توافر مختلفة. يتيح ذلك لموازن الأحمال أكثر من وجهة للطلب.']
  ],ask:['Planning a cloud deployment?','بتخطّط لنشر موقعك سحابياً؟']
 }:cases[id];
 const index=window.NCODE_PROJECTS.length;
 const link=T('Discuss my project','نحكي عن مشروعي');
 const image=cloud?diagram(scale,'-case'):'<img fetchpriority="high" src="'+path(p[6])+'" alt="'+p[1]+'">';
 const nextName=next[1],nextStep=next[6]==='stack'?1:window.NCODE_PROJECTS.indexOf(next)<0?index+1:window.NCODE_PROJECTS.indexOf(next)+1;
 inside.innerHTML=`<article class="notes ${cloud?'is-cloud':''}">
  <section class="note-opener">
   <figure class="note-visual" dir="ltr">${image}</figure>
   <div class="note-copy">
    <h3 id="detail-title" dir="ltr">${c.name.map(t=>'<span>'+t+'</span>').join('')}</h3>
    <strong>${T(...c.type)}</strong><p>${T(p[4],p[5])}</p>
    <button class="note-explore pill">${cloud?T('Trace a request','تتبّع الطلب'):T('Explore the project','استكشف المشروع')}${S('down')}</button>
   </div>
  </section>
  <section class="note-study">
   <div class="note-steps"><h4 tabindex="-1">${T(...c.chapter)}</h4>
    <div class="note-switch" role="group" aria-label="${T(...c.chapter)}">${c.steps.map((a,i)=>'<button data-stage="'+i+'">'+T(a[0],a[1])+'</button>').join('')}</div>
    <p aria-live="polite"></p>
   </div>
   <figure><div class="note-screen" dir="ltr">${cloud?diagram(scale,'-study'):image}</div><figcaption>${T(...c.note)}</figcaption></figure>
  </section>
  <div class="note-credit"><bdi>${p[3]}</bdi>${external(repo(p),T('View on GitHub','شاهد المستودع'))}</div>
  <section class="note-invite"><h4>${T(...c.ask)}</h4><button class="pill" data-brief="${id}" aria-haspopup="dialog">${link}${S('arr')}</button></section>
  <button class="note-next" type="button"><span>${T('Next project','المشروع التالي')} · <bdi dir="ltr">${String(nextStep).padStart(2,'0')} / 11</bdi></span><bdi>${nextName}</bdi>${S('arr')}</button>
 </article>`;
 const $=s=>inside.querySelector(s),buttons=[...inside.querySelectorAll('[data-stage]')],screen=$('.note-screen');
 let at=0;
 function show(i){
  at=i;const a=c.steps[i];
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  $('.note-steps p').textContent=T(a[2],a[3]);screen.dataset.phase=String(i);
  if(!cloud){const pic=screen.querySelector('img');pic.style.transformOrigin=a[5]||'50% 50%';pic.style.transform='scale('+a[4]+')'}
 }
 buttons.forEach((b,i)=>{
  b.onclick=()=>show(i);
  b.onkeydown=e=>{
   const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(!d)return;
   e.preventDefault();show((3+i+d*(document.dir==='rtl'?-1:1))%3);buttons[at].focus()
  }
 });
 $('.note-explore').onclick=()=>{
  $('.note-study').scrollIntoView({behavior:still()?'instant':'smooth',block:'start'});
  $('.note-study h4').focus({preventScroll:true})
 };
 $('.note-next').onclick=e=>advance(next,e.currentTarget);
 show(0);return {state:()=>[at],resume:([i])=>show(i),clear(){}}
};
