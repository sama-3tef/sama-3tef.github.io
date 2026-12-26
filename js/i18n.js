/* Arabic version: the site always opens in English; the button in the nav
   switches every visible string to Arabic and back. Layout, colours, photos
   and the English HTML stay exactly as they are, so search engines keep
   reading the English page. */
(function(){
'use strict';
var d=document,root=d.documentElement;

/* The Arabic name shown on the page. Change this one line to show only سما. */
var NAME='سما عاطف العسيلي';

var T={
 /* nav */
 'About':'عني',
 'Moments':'لحظات',
 'Football':'الكورة',
 'Books':'روايات',
 'Future':'المستقبل',
 'Connect':'تواصل',
 /* hero */
 '✿ Dreaming of becoming an interior designer':'✿ بحلم أبقى مصممة ديكور',
 'Ehnasia, Beni Suef, Egypt':'إهناسيا، بني سويف، مصر',
 'Dreaming in Colors, Designing Beautiful Spaces.':'بحلم بالألوان وبصمم مساحات حلوة.',
 "Soft colors, fresh flowers and rooms that feel like a deep breath — I'm collecting the ideas now, so I can design them for real one day.":'ألوان هادية، ورد طبيعي، وأوض حاسّة إنها نَفَس عميق — بجمّع الأفكار دلوقتي عشان أصمّمها بجد يوم من الأيام.',
 'Follow on Instagram':'تابعيني على إنستجرام',
 'About me':'عني',
 '🌸 Interior Design':'🌸 ديكور داخلي',
 'Al Ahly · Real Madrid':'الأهلي · ريال مدريد',
 'Interior Design ✿ Soft Colors ✿ Flowers ✿ Al Ahly ✿ Real Madrid ✿ Beautiful Spaces ✿':'ديكور داخلي ✿ ألوان هادية ✿ ورد ✿ الأهلي ✿ ريال مدريد ✿ مساحات حلوة ✿',
 /* about */
 'About Sama':'عن سما',
 'A creative heart with an eye for':'قلب مبدع وعين بتشوف',
 'beautiful spaces':'المساحات الحلوة',
 "I see rooms the way others see paintings — color, light, texture and the feeling they leave behind. I'm learning, dreaming and collecting ideas for the spaces I'll design one day.":'بشوف الأوض زي ما غيري بيشوف لوحات — لون ونور وملمس، والإحساس اللي بتسيبه وراها. بتعلّم وبحلم وبجمّع أفكار للمساحات اللي هصمّمها يوم من الأيام.',
 'Name':'الاسم',
 'Sama Atef Elesily':NAME,
 'Logo':'اللوجو',
 'Born':'الميلاد',
 '3 July 2010':'3 يوليو 2010',
 'From':'من',
 'Dream':'الحلم',
 'To become an interior designer':'أبقى مصممة ديكور',
 'Interests':'الاهتمامات',
 'Interior design · Al Ahly SC · Real Madrid CF · Reading · Writing':'ديكور داخلي · النادي الأهلي · ريال مدريد · قراءة · كتابة',
 'my palette':'ألواني',
 /* moments */
 'Little':'ذكريات',
 'memories':'صغيرة',
 'Garden light':'نور الجنينة',
 'Soft & classic':'هادي وكلاسيك',
 'Under the flowers':'تحت الورد',
 /* football */
 'Football Corner':'ركن الكورة',
 'My two':'بشجع',
 'clubs':'ناديين',
 'Al Ahly SC':'النادي الأهلي',
 "Cairo's red giants — a love that runs in the heart.":'العمالقة الحمر بتوع القاهرة — حب جوه القلب.',
 'Real Madrid CF':'ريال مدريد',
 'Hala Madrid — the second club she cheers for.':'هلا مدريد — تاني نادي بشجّعه.',
 /* books */
 'Stories I love':'حكايات بحبها',
 'Books that stay':'كتب بتفضل',
 'with me':'معايا',
 /* future */
 'A little mood board':'لوحة إلهام صغيرة',
 'In the':'في',
 'future':'المستقبل',
 'Soft light · warm neutrals':'نور هادي · ألوان دافية',
 'Quiet corners · soft beige':'أركان هادية · بيج ناعم',
 'Light, texture & calm':'نور وملمس وهدوء',
 /* connect */
 'Social':'السوشيال',
 "Let's":'خلّينا',
 /* footer */
 'Beautiful spaces begin with a beautiful dream.':'المساحات الحلوة بتبدأ بحلم حلو.',
 'Designed & developed by':'تصميم وتطوير',
 'Alaa Atef Elesily':'علاء عاطف العسيلي',
 '✦ Effects: On':'✦ التأثيرات: شغّالة',
 'Scroll':'انزلي',
 'Skip to content':'روحي للمحتوى',
 '✦ Effects: Off':'✦ التأثيرات: مقفولة'
};

/* headings where the English word order does not survive translation */
var EL={
 '#connect h2 em':'نتواصل'
};

var ARIA={
 'Toggle dark mode':'التبديل بين الوضع النهاري والليلي',
 'Open menu':'افتحي القائمة',
 'Back to top':'لأعلى',
 'Main':'القائمة الرئيسية',
 'Social links':'لينكات السوشيال',
 'Favorite palette':'الألوان اللي بحبها',
 'Sama on Instagram':'سما على إنستجرام',
 'Sama on GitHub':'سما على جيت هاب',
 'Sama on YouTube':'سما على يوتيوب',
 'Sama on TikTok':'سما على تيك توك',
 "Alaa's website":'موقع علاء',
 'Alaa on GitHub':'علاء على جيت هاب',
 'Alaa on TikTok':'علاء على تيك توك',
 'Alaa on YouTube':'علاء على يوتيوب',
 'Switch to Arabic':'التبديل للعربية'
};

var orig=new Map(),origEl=new Map(),origAria=new Map(),isAr=false;
var SKIP='#lang,#motion,.name,.book-meta,.bv-text,script,style';

function tr(s){
 var lead=/^\s*/.exec(s)[0],trail=/\s*$/.exec(s)[0],core=s.trim();
 if(!Object.prototype.hasOwnProperty.call(T,core))return null;
 return lead+T[core]+trail;
}

function textNodes(){
 var w=d.createTreeWalker(d.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
  var p=n.parentElement;
  if(!p||!n.nodeValue.trim())return NodeFilter.FILTER_REJECT;
  if(p.closest(SKIP))return NodeFilter.FILTER_REJECT;
  return NodeFilter.FILTER_ACCEPT;
 }});
 var out=[],n;while((n=w.nextNode()))out.push(n);return out;
}

function motionLabel(){
 var mb=d.getElementById('motion');if(!mb)return;
 var on=mb.getAttribute('aria-pressed')==='true';
 mb.textContent=isAr?(on?'✦ التأثيرات: شغّالة':'✦ التأثيرات: مقفولة'):(on?'✦ Effects: On':'✦ Effects: Off');
}

function apply(ar){
 isAr=!!ar;
 root.lang=isAr?'ar':'en';

 textNodes().forEach(function(n){
  if(!orig.has(n))orig.set(n,n.nodeValue);
  if(isAr){var t=tr(n.nodeValue);if(t!==null)n.nodeValue=t}
  else n.nodeValue=orig.get(n);
 });

 Object.keys(EL).forEach(function(sel){
  var el=d.querySelector(sel);if(!el)return;
  if(!origEl.has(el))origEl.set(el,el.textContent);
  el.textContent=isAr?EL[sel]:origEl.get(el);
 });

 d.querySelectorAll('[aria-label]').forEach(function(el){
  if(!origAria.has(el))origAria.set(el,el.getAttribute('aria-label'));
  var en=origAria.get(el);
  el.setAttribute('aria-label',isAr&&ARIA[en]?ARIA[en]:en);
 });

 d.querySelectorAll('p,h1,h2,h3,dt,dd,figcaption,li,.pill,.label,.loc,.social span,.credit,.foot-links,.book-meta,.bv-text,.scroll-cue,.skip').forEach(function(el){
  if(el.closest('.name'))return; /* the big name stays exactly as it is */
  if(isAr)el.setAttribute('dir','rtl');else el.removeAttribute('dir');
 });

 motionLabel();

 var b=d.getElementById('lang');
 if(b){
  b.textContent=isAr?'English':'عربي';
  var l=isAr?'Switch to English':'Switch to Arabic';
  b.setAttribute('aria-label',l);b.setAttribute('title',l);
 }
 try{localStorage.setItem('lang',isAr?'ar':'en')}catch(e){}
}

d.addEventListener('DOMContentLoaded',function(){
 var b=d.getElementById('lang');
 if(b)b.addEventListener('click',function(){apply(!isAr)});
 var mb=d.getElementById('motion');
 if(mb)mb.addEventListener('click',function(){setTimeout(motionLabel,0)});
 var q=/[?&]lang=ar\b/.test(location.search);
 var saved=null;try{saved=localStorage.getItem('lang')}catch(e){}
 apply(q||saved==='ar');
});
})();
