// Run node build.cjs to regenerate the static English and Arabic pages.
const fs = require('node:fs')
const games = require('./catalog.js')
const mail = 'assc.studio1@gmail.com'
const social = 'https://linktr.ee/assc.studio1'
const base = 'https://yousef-wagdy.github.io/assc-studio/'
const pic = (src, alt='', lazy=true)=>`<img ${lazy?'loading="lazy"':''} src="media/${src}" alt="${alt}">`
const arrow='<span class="arrow" aria-hidden="true">↗</span>'
const email=`<a class="under" dir="ltr" href="mailto:${mail}">${mail}</a>`
const platforms='Android · iOS · PC (Steam)'
const covers=['harbor.webp','tangle.webp','egg.webp','strike.webp','show.webp']
const genres=['puzzle','puzzle','adventure','sports','quiz']
for(const ar of [false,true]){
const t=(en,eg)=>ar?eg:en
const url=(key,other=false)=>key+((ar!==other)?'.ar':'')+'.html'
const titles={index:t('Home','الرئيسية'),games:t('Games','الألعاب'),studio:t('Studio','الاستوديو'),news:t('News','الأخبار'),careers:t('Careers','الوظائف'),support:t('Support','الدعم'),contact:t('Contact','تواصل معنا'),legal:t('Terms & privacy','الشروط والخصوصية'),press:t('Press kit','الملف الصحفي'),deletion:t('Account deletion','حذف الحساب'),404:t('Page not found','الصفحة غير موجودة')}
games.forEach(g=>titles[g.slug]=g.title)
const link=(id,label=titles[id],cls='')=>`<a class="${cls}" href="${url(id)}">${label}</a>`
const cta=(id,label=titles[id])=>link(id,label+' '+arrow,'btn')
const tag=text=>`<div class="tag">${text}</div>`
const cairo=t('Cairo, Egypt','القاهرة، مصر')
const fullName='<bdi>Advanced Systems &amp; Software Company</bdi>'
const statement=t('Independent game development and publishing studio based in Cairo, Egypt.','استوديو مصري مستقل لتطوير الألعاب ونشرها، مقرّه القاهرة.')
const logo=link('index',pic('wordmark.png','ASSC Studio',false),'logo')
const reel=`<button class="movie" data-film="portfolio"><i aria-hidden="true"></i>${t('Watch showreel','شاهد العرض')}<small dir="ltr">00:32</small></button>`
const movie=`<button class="movie" data-film><i aria-hidden="true"></i>${t('Watch intro','شاهد المقدمة')}</button>`
const nav=['index','games','studio','news','careers','support']
const links=keys=>keys.map(key=>link(key)).join('')
const banner=(label,heading,copy='',img='')=>`<section class="banner ${img?'photo':''}">${img?pic(img,'',false):''}<div class="wrap">${tag(label)}<h1>${heading}</h1>${copy?`<p>${copy}</p>`:''}</div></section>`
const invite=`<section class="invite wrap"><h2>${t('Get in touch','تواصل معنا')}</h2>${cta('contact',t('Contact the studio','راسل الاستوديو'))}</section>`
const footer=`<footer><div class="wrap foot"> <div>${logo}<p>${statement}</p>${email}</div>
<div>${links(['games','studio','news','careers'])}</div><div>${links(['contact','support','press','legal','deletion'])}</div>
<a href="${social}" class="under">${t('Social channels','حساباتنا')} ${arrow}</a></div>
<div class="wrap copyright"><span dir="ltr">© ASSC Studio</span>${fullName}</div></footer>
<dialog aria-label="${t('Media viewer','عارض الوسائط')}"><button class="close" aria-label="${t('Close','إغلاق')}">×</button><div id="viewer"></div></dialog>`
const slideButtons=`<div class="controls"><button data-step="-1" aria-label="${t('Previous','السابق')}">←</button><button data-step="1" aria-label="${t('Next','التالي')}">→</button></div>`
const gameCard=g=>{
 const i=games.indexOf(g)
 return `<a class="card game${i}" data-genre="${genres[i]}" data-pc="${!!g.pc}" href="${url(g.slug)}">
 <div class="cover">${pic(covers[i])}</div>
 <div class="row"><h3><bdi>${g.title}</bdi></h3>${arrow}</div><small>${t(...g.genre)} · ${g.pc?'Android + Windows':'Android'}</small></a>`
}
const featured=`<section id="games" class="wrap block"><div class="row"><h2>${t('Featured games','ألعاب مختارة')}</h2>${link('games',t('All games','كل الألعاب')+' '+arrow,'under')}</div>
<div class="grid">${[games[0],games[4],games[2]].map(gameCard).join('')}</div></section>`
const newsData=[
 ['show-time','studio_wide_high.png',t('Inside the SHOW TIME playtest','من داخل اختبار SHOW TIME'),t('Teams can join the same quiz room on Android and Windows. In Team Decision, players vote privately before the team answer is revealed.','يستطيع لاعبو أندرويد وويندوز دخول غرفة المسابقة نفسها في النسخة التجريبية. يصوّت كل لاعب في سرية قبل الكشف عن إجابة الفريق.')],
 ['strike-legends','chance_one_on_one_flight.png',t('Strike Legends in portrait','تجربة اللعب الطولي في Strike Legends'),t('The portrait build frames each chance around the ball, from a free kick over the wall to a one-on-one with the keeper.','تتبع الكاميرا الكرة في النسخة الطولية، من الركلات الحرة فوق الحائط البشري إلى الانفراد بالمرمى.')],
 ['chefs-harbor','garden_fixed.webp',t('From the diner to the garden','من المطعم إلى الحديقة'),t('In Chef’s Harbor, serving orders funds a renovation. Take a look at the pier, kitchen and hidden garden in the gallery.','تساعدك طلبات الزبائن على تجديد مطعمك. شاهد المطبخ والرصيف والحديقة السرية في معرض اللعبة.')]
]
const feed=`<div class="feed">${newsData.map(([slug,img,title,copy])=>`<article>${pic(img)}<div><small>${titles[slug]}</small><h3>${title}</h3><p>${copy}</p>${link(slug,t('Explore game','اكتشف اللعبة')+' '+arrow,'under')}</div></article>`).join('')}</div>`
function home(){
 const slides=[
 ['orbit.png',t('Cairo, Egypt','القاهرة، مصر'),t('WE BUILD WORLDS.','نصنع عوالم.')+'<br><em>'+t('YOU LIVE THEM.','وأنتم تعيشونها.')+'</em>',statement,cta('games',t('Explore games','استكشف الألعاب'))+reel],
 ...games.map((g,i)=>[covers[i],t(...g.genre),g.title,t(...g.copy),cta(g.slug,t('Explore game','صفحة اللعبة'))])
 ]
 return `<section class="hero" aria-label="ASSC Studio">
 ${slides.map(([image,kicker,title,copy,buttons],i)=>`<div class="slide" ${i?'hidden':''}>${pic(image,'',!!i)}<div class="wrap">${tag(kicker)}<${i?'h2':'h1'}>${title}</${i?'h2':'h1'}><p>${copy}</p><div class="actions">${buttons}</div></div></div>`).join('')}
 <div class="wrap slidebar"><div class="progress" dir="ltr"><span id="number" aria-live="polite">01</span><div><i></i></div>06</div><div class="previews">${slides.map(([img],i)=>`<button data-slide="${i}" aria-label="${i?games[i-1].title:'ASSC Studio'}" aria-pressed="${!i}">${pic(img)}</button>`).join('')}</div>${slideButtons}</div></section>
 ${featured}<section id="studio" class="banner photo">${pic('cairo.png')}<div class="wrap">${tag(t('The studio','الاستوديو'))}<h2>${t('Made in Egypt','صُنع في مصر')}</h2><p>${t('Founded by Yousef Wagdy in Cairo, ASSC Studio develops games for mobile and PC.','أسّس يوسف وجدي استوديو ASSC في القاهرة لتطوير ألعاب الموبايل والكمبيوتر.')}</p>${cta('studio',t('Meet ASSC','تعرّف علينا'))}</div></section>
 <section class="wrap block"><div class="row"><h2>${t('Studio news','أخبار الاستوديو')}</h2>${link('news',t('All updates','كل الأخبار')+' '+arrow,'under')}</div>${feed}</section>${invite}`
}
function library(){
 return banner('ASSC Studio',t('Our games','ألعابنا'),t('Explore five projects in development. Screenshots show work in progress.','استكشف خمسة مشاريع قيد التطوير. الصور من نسخ تجريبية.'))+
 `<section class="wrap block"><div class="filters">${[t('All games','الكل'),t('Mobile','موبايل'),'PC'].map((v,i)=>`<button data-kind="${i}" aria-pressed="${!i}">${v}</button>`).join('')}
 <select aria-label="${t('Genre','النوع')}" id="genre">${[t('All genres','كل الأنواع'),t('Puzzle','ألغاز'),t('Adventure','مغامرة'),t('Sports','رياضة'),t('Quiz','مسابقات')].map((v,i)=>`<option value="${['','puzzle','adventure','sports','quiz'][i]}">${v}</option>`).join('')}</select></div>
 <div class="grid">${games.map(gameCard).join('')}</div><button class="under" hidden id="reset">${t('No matches. Reset filters','لا توجد نتائج. اعرض الكل')}</button></section>`
}
const compare=`<section class="wrap block"><div class="row"><h2>${t('The renovation','قبل التجديد وبعده')}</h2>
 <select id="place" aria-label="${t('Choose location','اختار المكان')}"><option value="pier">${t('Pier','الرصيف')}</option><option value="kitchen">${t('Kitchen','المطبخ')}</option><option value="garden">${t('Garden','الحديقة')}</option></select></div>
 <p>${t('Drag the divider to see how each space changes.','اسحب الفاصل وشوف الفرق في كل مكان.')}</p>
 <div class="compare" dir="ltr">${pic('pier_fixed.webp',t('After','بعد'))}${pic('pier_broken.webp',t('Before','قبل'))}
 <span>${t('Before','قبل')}</span><span>${t('After','بعد')}</span><b aria-hidden="true">↔</b>
 <input aria-label="${t('Before and after','قبل وبعد')}" type="range" min="0" max="100" value="50"></div></section>`
const docs=g=>g.privacy?`<a href="${g.privacy}">${t('Privacy policy','الخصوصية')} ↗</a> <a href="${g.terms}">${t('Terms of service','شروط الاستخدام')} ↗</a>`:t('Documents not yet published','لم تُنشر المستندات بعد')
function game(g){
 return `<section class="gamehero game${games.indexOf(g)}">${pic(covers[games.indexOf(g)],'',false)}<div class="wrap block"><div>${tag(t(...g.genre))}<h1><bdi>${g.title}</bdi></h1><small>${g.pc?'Android + Windows':'Android'} · ${t('In development','قيد التطوير')}</small>
 <p>${t(...g.copy)}</p><div class="actions"><a class="btn" href="#gallery">${t('View gallery','معرض الصور')} ↓</a><a href="${url('support')}?game=${g.slug}">${t('Game support','دعم اللعبة')} ${arrow}</a></div></div></div></section>
${g.slug==='chefs-harbor'?compare:''}
 <section class="panel"><div id="gallery" class="wrap block"><div class="row"><h2>${t('Development gallery','صور من التطوير')}</h2>${slideButtons}</div><div class="gallery" tabindex="0">${g.shots.map((s,i)=>`<button data-shot="${i}">${pic(s,g.title+' '+(i+1))}</button>`).join('')}</div><div class="actions">${docs(g)}</div></div></section>
 <section class="wrap block"><h2>${t('More games','ألعاب أخرى')}</h2><div class="grid">${games.filter(x=>x!==g).slice(0,3).map(gameCard).join('')}</div></section>`
}
const sheet=(title,body)=>`<section class="wrap sheet"><h2>${title}</h2><div>${body}</div></section>`
const studio=banner(cairo,'ASSC Studio',statement,'cairo.png')+
sheet(t('Our story','قصتنا'),`<p>${t('Yousef Wagdy founded ASSC Studio in Cairo. Our name stands for ','أسّس يوسف وجدي استوديو ASSC في القاهرة. والاسم اختصار لـ ')}${fullName}.</p>
<p>${t('Our team builds and publishes games independently. Some start with a single decision, like which thread to free or where to aim a free kick. Others bring friends together in a shared quiz room.','فريقنا بيطوّر وينشر ألعابه بشكل مستقل. بعض الألعاب بتبدأ بقرار بسيط زي اختيار الخيط أو زاوية تسديد الكورة، وفي ألعاب تانية بتجمع الأصحاب في غرفة مسابقات واحدة.')}</p>${movie}`)+
sheet(t('Target platforms','المنصات المستهدفة'),`<h3 dir="ltr">${platforms}</h3><p>${t('Each game page lists the platforms for its current preview.','ستجد منصات النسخة الحالية لكل لعبة في صفحتها.')}</p>${cta('games')}`)+invite
const form=`<form><label>${t('Topic','الموضوع')}<select id="topic"><option value="General">${t('General enquiry','استفسار عام')}</option><option value="Collaboration">${t('Collaboration proposal','مقترح تعاون')}</option><option value="Press">${t('Press','الصحافة')}</option></select></label>
<label>${t('Message','الرسالة')}<textarea required maxlength="1400" rows="5"></textarea></label><button class="btn">${t('Open email app','افتح تطبيق البريد')} ${arrow}</button></form>`
const contact=banner(cairo,t('Contact us','تواصل معنا'),t('We welcome collaboration ideas. Tell us about your project and what you have in mind.','نرحّب بمقترحات التعاون. احكيلنا عن مشروعك وفكرة التعاون.'))+
sheet(t('Write to us','راسلنا'),`${email}<p>${t('This form opens a draft in your email app. You review and send it there.','النموذج بيفتح مسوّدة في تطبيق البريد علشان تراجعها وتبعتها بنفسك.')}</p>${form}`)+
sheet(t('Find us online','تابعنا'),`<a class="under" href="${social}">linktr.ee/assc.studio1 ↗</a>`)
const faq=[
 [t('Where can I get the games?','فين أقدر أحمل الألعاب؟'),t('Our games are in preview. We’ll add official store links to the game pages when available.','الألعاب في مرحلة المعاينة. هنضيف روابط المتاجر الرسمية في صفحات الألعاب لما تتوفر.')],
 [t('How do I report a bug?','إزاي أبلغ عن مشكلة؟'),t('Choose a game below. Include the device, version and steps that led to the issue. Never send passwords or room codes.','اختار لعبتك واكتب نوع الجهاز والإصدار والخطوات اللي سببت المشكلة. ما تبعتش كلمات سر أو أكواد غرف.')],
 [t('Can friends play SHOW TIME across devices?','هل نقدر نلعب SHOW TIME من أجهزة مختلفة؟'),t('The playtest supports compatible Android and Windows builds in the same room.','النسخة التجريبية بتدعم إصدارات متوافقة على أندرويد وويندوز في نفس الغرفة.')],
 [t('Where can I find game policies?','فين سياسات الألعاب؟'),link('legal',titles.legal+arrow,'under')]]
const support=banner('ASSC Studio',t('Player support','دعم اللاعبين'),t('Browse common questions or contact the team directly.','تصفّح الأسئلة الشائعة أو راسل الفريق مباشرة.'))+
sheet(t('Common questions','الأسئلة الشائعة'),faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join(''))+
sheet(t('Get help','اطلب مساعدة'),`<label>${t('Choose your game','اختار اللعبة')}<select id="choose">${games.map(g=>`<option value="${g.slug}">${g.title}</option>`).join('')}</select></label>
<div class="actions"><a class="btn" id="report" href="mailto:${mail}">${t('Email support','راسل الدعم')} ${arrow}</a>${email}</div>`)
const legal=banner(titles.legal,t('Game policies','مستندات الألعاب'),t('Published documents are currently available in English.','المستندات المنشورة متاحة حاليًا بالإنجليزية.'))+
`<div class="wrap block">${games.map(g=>`<div id="${g.slug}" class="policy">${link(g.slug,pic(g.icon)+'<bdi>'+g.title+'</bdi>')}<div>${docs(g)}</div></div>`).join('')}<div class="actions">${link('deletion',titles.deletion+arrow,'under')}</div></div>`
const deletion=banner(titles.support,t('Account deletion','حذف الحساب'),t('To ask about an account or request deletion, contact the team from the email associated with your game, if applicable.','للاستفسار عن حساب أو طلب حذفه، راسل الفريق من البريد المرتبط باللعبة إن وُجد.'))+
sheet(t('What to include','تفاصيل الطلب'),`<p>${t('Include the game title, platform and player ID if available. Never send a password or verification code. The team can confirm which account options apply to your game.','اذكر اسم اللعبة والمنصة ومعرّف اللاعب إن وُجد. لا ترسل كلمة مرور أو رمز تحقق. سيؤكد الفريق الخيارات المتاحة للعبتك.')}</p><a class="btn" href="mailto:${mail}?subject=Account%20deletion">${t('Request by email','اطلب الحذف عبر البريد')} ${arrow}</a>`)
const careers=banner('ASSC Studio',titles.careers,t('There are no open positions at the moment. Future openings will be listed here.','لا توجد وظائف متاحة حاليًا. سننشر الفرص الجديدة هنا عند توفرها.'),'cairo.png')+sheet(t('Our team','فريقنا'),`<p>${statement}</p>${cta('studio')}`)
const press=banner('ASSC Studio',titles.press,statement)+sheet(t('Studio assets','مواد الاستوديو'),`${pic('studio.png','ASSC Studio')}<p>${t('Download the studio wordmark, banner, intro video and game artwork.','حمّل شعار الاستوديو والبنر وفيديو المقدمة وصور الألعاب.')}</p><a class="btn" download href="media/ASSC-Press-Kit.zip">${t('Download ZIP','تحميل ZIP')} ↓</a>`)+sheet(t('Game showcase','عرض الألعاب'),`${reel}<p>${t('Promotional artwork and development screenshots from our five games.','رسومات دعائية ولقطات من نسخ التطوير لألعابنا الخمس.')}</p><a class="under" download href="media/portfolio.mp4">${t('Download MP4','تحميل الفيديو')} ↓</a>`)+sheet(t('Press enquiries','للتواصل الصحفي'),email)
const pages={index:home(),games:library(),news:banner('ASSC Studio',t('Development news','أخبار التطوير'))+`<div class="wrap block">${feed}</div>`,studio,legal,press,careers,contact,support,deletion,404:banner('404',titles[404])+`<div class="wrap block">${cta('index')}</div>`}
games.forEach(g=>pages[g.slug]=game(g))
for(const [key,body] of Object.entries(pages)){
 const active=games.some(g=>g.slug===key)?'games':key
 const title=(key==='index'?t('Independent Egyptian game studio','استوديو ألعاب مصري مستقل'):titles[key])+' | ASSC Studio'
 const html=`<!doctype html>
<html lang="${ar?'ar':'en'}" dir="${ar?'rtl':'ltr'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${key==='404'?'<base href="'+base+'">':''}
<title>${title}</title><meta name="description" content="${title}. ${statement}">
<meta property="og:image" content="${base}media/${covers[games.findIndex(g=>g.slug===key)]||'orbit.png'}">
<link rel="alternate" hreflang="${ar?'en':'ar'}" href="${base+url(key,true)}">
<link rel="icon" href="mark.svg"><link rel="stylesheet" href="theme.css?v=3"><script defer src="interact.js?v=3"></script></head>
<body class="${key==='index'?'home':''}">
<header><div class="wrap top">${logo}<nav id="menu">${nav.map(id=>`<a ${active===id?'aria-current="page"':''} href="${url(id)}">${titles[id]}</a>`).join('')}</nav>
<div class="tools"><a id="language" lang="${ar?'en':'ar'}" href="${url(key,true)}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12H22"/></svg>${t('العربية','EN')}</a>${link('contact',titles.contact+' '+arrow,'contact')}<button id="burger" aria-label="${t('Menu','القائمة')}" aria-controls="menu" aria-expanded="false">☰</button></div></div></header>
<main>${body}</main>${footer}</body></html>`
 fs.writeFileSync(url(key),html+'\n')
}
}
