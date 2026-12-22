/* Client routes, services and a bilingual, static archive. */
'use strict';
window.NcodeJourney=function({T,S,$,all,works,featured,collab,showProject,playFilm,external,thumb,groups}){
 const root=document.documentElement,search=$('#search'),category=$('#category'),list=$('#list');
 const films=[['matrix','Matrix','Matrix'],['world','A World in Your Hand','عالم بكفّ إيدك'],['blk','BLK','BLK']];
 const social=['.contact-links .pill','.contact-links .line-link'].map(s=>$(s).href);
 const key=p=>featured.includes(p)?p[6]:p===collab?'taqweem':p[0].toLowerCase();
 const byKey=new Map(works.map(p=>[key(p),p]));
 const norm=s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/e[\s-]?commerce/g,'ecommerce').replace(/[^a-z0-9\u0621-\u064a]+/g,' ').trim();
 const tags={
  taqweem:'عيادة اسنان dental clinic تقويم موعد مواعيد حجز حجوزات booking appointments',
  stack:'مطاعم مطعم منيو الطعام برجر وجبات طلبات طلب سلة restaurant restaurants ordering menu food burger branding هوية بصريه',
  velora:'عطور فاخرة عطر متجر متاجر بيع الكتروني روائح تسوق تجارة إلكترونية هوية 3d موشن motion perfume perfumes fragrance store shopping ecommerce branding',
  gym:'جيم نادي رياضة رياضي حجوزات حجز موعد مواعيد gym sports classes booking bookings reservation',
  student:'تعليم تعلم طلاب تعلم الكتروني طالب مدرسة جامعة دورات مساقات education courses online learning lms student',
  tower:'بورتفوليو معرض اعمال ثلاثي الابعاد 3d موشن تفاعلي برج motion portfolio tower interactive',
  yalla:'سيارة سيارات تأجير تاجير ايجار حجز حجوزات استئجار عربي سيارات rental car cars booking bookings marketplace',
  'mazad-motors':'سيارات سيارة مزاد مزادات vehicles auctions showroom cars car',
  'abjad-lms':'التعليم تعليم تعلم منصة لغة دورات طلاب education arabic courses learning',
  'aws-high-availability-infrastructure':'امن امان امنية حماية network security'
 };
 const objectives={
  all:['All work','كل الأعمال',[]],
  shop:['Sell online','بيع أونلاين',['velora','stack','mazad-motors']],
  bookings:['Take bookings','الحجوزات',['gym','yalla','taqweem']],
  learn:['Education','التعليم',['student','abjad-lms']],
  experience:['3D & motion','الأفلام و3D',['tower','velora']],
  host:['Deployment','الاستضافة',works.filter(p=>p[2]==='cloud').map(key)]
 };
 const docs=works.map(p=>{
  const id=key(p),topics=Object.values(objectives).filter(o=>o[2].includes(id)).flatMap(o=>o.slice(0,2));
  const names=norm([p[0],p[1]].join(' ')),data=norm([...p.slice(0,6),...groups[p[2]],...topics,tags[id]||'',p[2]==='cloud'?'سحابة سحابية سيرفر كلاود استضافة cloud hosting aws':'',p[2]==='web'?'موقع مواقع ويب website web development برمجة تطوير':''].join(' '));
  return {p,id,names,data}
 });
 let goal='all';
 const query=()=>norm(search.value).split(' ').filter(Boolean).map(word=>word.startsWith('ال')&&word.length>4?word.slice(2):word);
 function match(data,words){
  return words.every(w=>w.length<3?data.split(' ').includes(w):data.includes(w))
 }
 function order(words){
  const cat=category.value,ids=objectives[goal][2];
  return docs.filter(d=>(cat==='all'||cat===d.p[2])&&(goal==='all'||ids.includes(d.id))&&match(d.data,words))
   .sort((a,b)=>goal!=='all'?ids.indexOf(a.id)-ids.indexOf(b.id):Number(match(b.names,words))-Number(match(a.names,words))).map(d=>d.p)
 }
 function archiveHash(){
  const params=new URLSearchParams();
  if(search.value.trim())params.set('q',search.value.trim());
  if(category.value!=='all')params.set('field',category.value);
  if(goal!=='all')params.set('goal',goal);
  const query=params.toString();
  return '#archive'+(query?'?'+query:'')
 }
 function remember(){
  if($('#detail').open)return;
  const url=archiveHash();
  if(location.hash!==url)try{history.replaceState(null,'',url)}catch{}
 }
 function fromHash(hash){
  const q=new URLSearchParams(hash.split('?')[1]||'');
  const field=q.get('field')||'',requested=q.get('goal')||'';
  category.value=Object.hasOwn(groups,field)?field:'all';
  search.value=(q.get('q')||'').slice(0,100);
  goal=Object.hasOwn(objectives,requested)?requested:'all';
  render()
 }
 const movieLink=([id,en,ar])=>'<button type="button" data-film-id="'+id+'" aria-haspopup="dialog">'+S('play')+'<bdi>'+T(en,ar)+'</bdi></button>';
 function render(){
  const words=query(),matches=order(words);
  const extra=category.value==='all'&&['all','experience'].includes(goal)&&(words.length||goal==='experience')?films.filter(([id,en,ar])=>match(norm([id,en,ar,'3d animation motion cinema reel reels cgi ad ads editing video videos موشن تحريك ريل ريلز ريلس اعلانات اعلان مونتاج فيديو فيديوهات أفلام سينما ثلاثي الابعاد فيلم',id==='blk'?'coffee قهوة مشروبات':id==='matrix'?'ماتركس مشروبات صودا drink':'مدينة city mobile موبايل'].join(' ')),words)):[];
  const service=words.length&&[
   ['identity','logo logos brand branding identity design شعار شعارات لوجو لوغو هويه بصريه تصميم'],
   ['ai','AI chatbot ذكاء اصطناعي مساعد ذكي شات بوت integration'],
   ['cloud','hosting cloud server كلاود خادم سيرفر استضافه سحابه'],
   ['motion','reels reel ads film animation motion editing video مونتاج ريلز ريلس ريل فيديو موشن اعلان'],
   ['web','website landing page site development برمجه تطوير موقع ويب موبايل تطبيق']
  ].find(([,terms])=>match(norm(terms),words));
  const filmsText=T(extra.length===1?'1 film':extra.length+' films',extra.length===1?'فيلم واحد':extra.length===2?'فيلمان':extra.length+' أفلام');
  const result=$('#film-matches');
  result.innerHTML=extra.length?'<strong>NCODE Cinema</strong>'+extra.map(movieLink).join(''):'';
  if(service||(!matches.length&&!extra.length)){
   const id=service?service[0]:'guide';
   const offer=document.createElement('button');offer.className='suggest';offer.dataset.brief=id;
   offer.setAttribute('aria-haspopup','dialog');
   offer.innerHTML=S('arr')+(service?T('Discuss a project','ناقش مشروعاً')+' · '+nameOf(id):T('Ask the studio','اسأل الفريق'));
   result.append(offer)
  }
  all('#paths [data-goal]').forEach(b=>b.setAttribute('aria-pressed',String(goal===b.dataset.goal)));
  $('#clear-search').hidden=goal==='all'&&!search.value&&category.value==='all';
  list.replaceChildren();
  matches.forEach(p=>{
   const b=document.createElement('button');b.type='button';b.className='row';b.dataset.repo=p[0];b.dataset.key=key(p);b.setAttribute('aria-haspopup','dialog');
   b.innerHTML=thumb(p)+'<span><strong><bdi>'+p[1]+'</bdi></strong><small><bdi>'+p[3]+'</bdi></small></span>'+S('arr','jump');
   b.onclick=()=>showProject(p,b);
   list.append(b)
  });
  if(!matches.length&&!extra.length&&!service){
   const reset=document.createElement('button');reset.className='no-results';
   reset.textContent=T('No matching projects. Reset filters','لا يوجد مشروع مطابق. امسح الفلاتر');reset.onclick=clear;list.append(reset)
  }
  const count=matches.length+' / '+docs.length;
  const total=matches.length;
  const projectsText=T(total===1?'1 project':total+' projects',total===1?'مشروع واحد':total===2?'مشروعان':total+' '+(total>10?'مشروعاً':'مشاريع'));
  $('#count').textContent=extra.length?(total?projectsText+' · ':'')+filmsText:!total&&service?T('Service','خدمة'):count;
 }
 function reset(){render();remember()}
 function clear(){search.value='';category.value='all';goal='all';reset();search.focus({preventScroll:true})}
 search.maxLength=100;search.oninput=category.onchange=reset;
 $('#paths').onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.id==='clear-search')return clear();goal=b.dataset.goal;reset()
 };
 const briefLabels=[
  ['web','A website','موقع إلكتروني','I’d like to build a website. Can we discuss what my visitors should be able to do?','بدي أبني موقع لمشروعي. ممكن نحكي عن الخطوات اللي يحتاجها زبوني؟'],
  ['identity','A brand identity','هوية بصرية','I need a visual identity for my project. What should I prepare for a quote?','بحتاج هوية بصرية لمشروعي. شو أجهّز عشان أحصل على عرض سعر؟'],
  ['motion','Ads & reels','إعلانات وريلز','I’d like a product film. Can we plan the idea, length and budget?','بدي إعلان لمنتجي. ممكن نتناقش بالفكرة والمدة والتكلفة؟'],
  ['cloud','Cloud hosting','استضافة سحابية','I need help hosting and protecting my website. What would you recommend?','بحتاج استضافة وحماية لموقعي. شو بتنصحوني؟'],
  ['ai','An AI assistant','مساعد ذكي','I’d like an assistant that answers questions about my products. What information do you need?','بدي مساعد يجاوب على أسئلة زبايني عن منتجاتي. شو المعلومات اللي بتحتاجوها؟'],
  ['guide','Help me choose','ساعدوني أختار','I have a project in mind. Can you help me choose a starting point?','عندي فكرة مشروع وبدي مساعدتكم باختيار أول خطوة.']
 ];
 const needs={
  stack:['I liked Stack House. Can we discuss an interactive menu and online orders for my restaurant?','عجبني Stack House. بدي أعرف خيارات المنيو والطلب أونلاين لمطعمي.'],
  velora:['I liked Velora Parfum. Can we plan a shop that helps visitors compare my products?','عجبني متجر Velora Parfum. بدي متجر يسهّل على الزبون اختيار منتجاتي. شو الخيارات؟'],
  tower:['I liked The Digital Tower. What would an interactive 3D site for my project involve?','عجبني The Digital Tower. شو بحتاج عشان نعمل تجربة ثلاثية الأبعاد لمشروعي؟'],
  gym:['I liked Gym Reserve. Can we discuss a booking system for classes at my club?','عجبني Gym Reserve. عندي نادي وبدي أعرف خيارات حجز الحصص.'],
  student:['I saw Student Hub. Can we discuss organising courses and lessons on my platform?','شفت Student Hub وبدي منصة لتنظيم المساقات والدروس. ممكن نحكي بالتفاصيل؟'],
  'mazad-motors':['I saw Mazad Motors. Can we discuss a showroom with vehicle details and auctions for my business?','شفت Mazad Motors. بدي معرض سيارات فيه تفاصيل كل سيارة وإمكانية عرضها بالمزاد. شو الخيارات؟'],
  'abjad-lms':['I liked Abjad LMS. Could we plan a platform where teachers manage courses and students take quizzes?','عجبتني Abjad LMS. ممكن نخطّط لمنصة فيها إدارة دورات للمدرّسين واختبارات للطلاب؟'],
  'aws-high-availability-infrastructure':['I saw the multi-zone example. How would you distribute traffic across zones for my site?','شفت مثال توزيع الخوادم على أكثر من منطقة. كيف ممكن نطبّق الفكرة على موقعي وشو بتحتاجوا من معلومات؟'],
  'aws-high-availability-web-app':['I saw your AWS scaling example. Can we estimate the hosting needs and cost for traffic spikes on my site?','شفت مثال التوسّع التلقائي على AWS. ممكن نقدّر احتياج موقعي وتكلفة الاستضافة وقت زيادة الزيارات؟'],
  taqweem:['I saw your work on Taqweem. Could we set up appointment booking with different visit types for my clinic?','شفت مساهمتكم في Taqweem. ممكن نجهّز نظام حجز لعيادتي يراعي اختلاف أنواع الزيارات؟'],
  yalla:['I liked Yalla Car. How can we connect vehicle search with fleet availability?','عجبني Yalla Car. كيف بنقدر نربط بحث الزبون بتوفر السيارات عند الشركة؟']
 };
 let recent='',topic='';
 const drafts=new Map(),brief=$('#brief');
 function message(k){
  let item=briefLabels.find(t=>t[0]===k);
  if(item)return T(item[3],item[4]);
  if(needs[k])return T(...needs[k]);
  const film=films.find(f=>f[0]===k);
  if(film)return T('I liked '+film[1]+'. Can we plan a film for my brand?','عجبني فيلم '+film[2]+'. ممكن نحكي عن فيلم لعلامتي التجارية؟');
  const name=byKey.get(k)?.[1];
  return T('I saw '+name+' in your portfolio. Can we discuss a similar idea for my business?','شفت '+name+' بمعرضكم. ممكن نناقش فكرة مشابهة لمشروعي؟')
 }
 function nameOf(k){const v=films.find(f=>f[0]===k)||briefLabels.find(t=>t[0]===k);return v?T(v[1],v[2]):byKey.get(k)?.[1]}
 function rememberWork(k){
  recent=k;
  $('#contact-note').innerHTML='<button type="button" data-brief="'+(k||'guide')+'" aria-haspopup="dialog">'+S('arr')+'<span>'+T('Plan my project','جهّز طلب مشروعك')+(k?' · <bdi>'+nameOf(k)+'</bdi>':'')+'</span></button>'
 }
 function draft(k){
  topic=k;
  const part=$('#draft'),label=T('Your message','رسالتك'),choices=briefLabels.map(row=>row[0]);
  if(recent&&!choices.includes(recent))choices.unshift(recent);
  if(!choices.includes(k))choices.unshift(k);
  part.innerHTML='<h2 id="brief-title">'+T('Start a project','نبدأ مشروعك')+'</h2><p>'+T('Pick a service to start your message.','اختار الخدمة لنجهّز رسالتك.')+'</p>'+
  '<div class="need-list">'+choices.map(id=>'<button aria-pressed="'+(id===k)+'" data-need="'+id+'"><bdi>'+nameOf(id)+'</bdi></button>').join('')+'</div>'+
  ((k==='guide'||k==='web')?'<div class="need-path"><span>'+T('See an example','استعرض مثالاً')+'</span>'+[['stack','Orders','الطلبات'],['gym','Bookings','الحجوزات'],['velora','Store','متجر']].map(([id,en,ar])=>'<button data-route="'+id+'">'+T(en,ar)+S('arr')+'</button>').join('')+'</div>':'')+
  '<label for="note">'+label+'</label><textarea id="note" dir="auto" rows="3" maxlength="900"></textarea>'+
  '<div class="draft-tools"><button id="copy-note">'+S('layers')+T('Copy message','انسخ الرسالة')+'</button><span role="status">'+T('Edit, copy and send it yourself.','عدّل النص وانسخه وأرسله بنفسك.')+'</span></div>'+
  '<div class="channels">'+external(social[0],T('Open Instagram','افتح إنستغرام'),'pill blue')+external(social[1],'Facebook')+'</div>';
  const field=$('#note'),cacheKey=root.lang+':'+k;
  field.value=drafts.get(cacheKey)??T('Hi NCODE! ','مرحباً إن كود، ')+message(k);
  field.oninput=()=>{drafts.set(cacheKey,field.value);$('#copy-note').disabled=!field.value.trim();$('.draft-tools span').textContent=''};
  $('#copy-note').disabled=!field.value.trim();
  $('#copy-note').onclick=async()=>{
   let ok=false;
   try{await navigator.clipboard.writeText(field.value);ok=true}catch{field.focus();field.select();try{ok=document.execCommand('copy')}catch{}}
   if(!field.isConnected)return;
   $('.draft-tools span').textContent=ok?T('Copied. Paste it into your chat.','تم النسخ. الصقها في المحادثة.'):T('Select and copy the text.','حدّد النص وانسخه يدوياً.')
  };
  all('[data-need]').forEach(b=>b.onclick=()=>{draft(b.dataset.need);$('#draft [aria-pressed="true"]').focus({preventScroll:true})})
 }
 function start(k){draft(k||recent||'guide');brief.setAttribute('aria-labelledby','brief-title');brief.showModal();brief.scrollTop=0;brief.querySelector('.close').focus({preventScroll:true})}
 $('#new-project').onclick=e=>{if(e.ctrlKey||e.metaKey)return;e.preventDefault();start()};
 document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.route){
   const p=byKey.get(b.dataset.route);
   if($('#detail').open){brief.close();showProject(p,b)}
   else{brief.close();showProject(p,$('#new-project'))}
   return
  }
  if(b.dataset.brief)return start(b.dataset.brief);
  if(b.dataset.example){
   const [k,to]=b.dataset.example.split('/'),p=byKey.get(k);
   if(p)showProject(p,b,to)
  }
  if(b.dataset.filmId){
   const f=films.find(v=>v[0]===b.dataset.filmId);
   if(f){rememberWork(f[0]);playFilm(f[0],T(f[1],f[2]))}
  }
 });
 function localize(){
  $('#paths').innerHTML=Object.entries(objectives).map(([k,m])=>'<button data-goal="'+k+'">'+T(m[0],m[1])+'</button>').join('')+'<button id="clear-search">'+T('Reset','مسح')+S('close')+'</button>';
  render();rememberWork(recent);
  if(brief.open)draft(topic)
 }
 return {localize,byKey,key,rememberWork,archiveHash,fromHash}
};
