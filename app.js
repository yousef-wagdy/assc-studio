const $ = selector => document.querySelector(selector)
const page = document.body.dataset.page
const current = games.find(g=>g.slug===page)
const home = page==='home'
let ar = navigator.language.startsWith('ar')
try { ar = (localStorage.getItem('language') || navigator.language).startsWith('ar') } catch {}
const langParam=new URLSearchParams(location.search).get('lang')
if(langParam==='ar'||langParam==='en')ar=langParam==='ar'
const t = (en,arabic)=>ar?arabic:en
const label = pair=>t(...pair)
const path = home?'':'index.html'
const arrow = '<span class="arrow" aria-hidden="true">→</span>'
const play = '<span aria-hidden="true">▶</span> '+t('Watch intro','شاهد المقدمة')
const issues = 'https://github.com/yousef-wagdy/assc-studio/issues'
const logo = '<a class="logo" href="index.html"><img src="media/wordmark.png" alt="ASSC Studio"></a>'
const nav = `<a href="${path}#games">${t('Our games','ألعابنا')}</a>
<a href="${path}#studio">${t('About us','عن الاستوديو')}</a>
<a href="support.html">${t('Support','الدعم')}</a>
<a href="legal.html">${t('Terms & privacy','الشروط والخصوصية')}</a>`
const platform = g=>g.pc?t('Android & Windows','أندرويد وويندوز'):t('Android','أندرويد')
const card = g=>`<a class="card" href="${g.slug}.html" data-pc="${!!g.pc}">
<img loading="lazy" src="media/${g.icon}" alt=""><h3><bdi>${g.title}</bdi></h3>
<span>${label(g.genre)}</span></a>`
const legal = g=>`<div class="docs">${g.privacy?`<a href="${g.privacy}">${t('Privacy policy','سياسة الخصوصية')} ↗</a>`:''}
${g.terms?`<a href="${g.terms}">${t('Terms of service','شروط الاستخدام')} ↗</a>`:''}
${!g.privacy&&!g.terms?t('No documents published yet','لم تُنشر مستندات بعد'):''}</div>`
const headline = (title,body)=>`<section class="banner"><div class="wrap"><h1>${title}</h1><p>${body}</p></div></section>`
function front(){
 return `<section class="hero"><div class="wrap">
 <h1>${t('Big worlds.','عوالم كبيرة.')}<br><em>${t('Pure fun.','متعة خالصة.')}</em></h1>
 <p>${t('We’re ASSC Studio, an independent team making games for mobile and PC.','إحنا ASSC Studio، فريق مستقل بيطوّر ألعاب للموبايل والكمبيوتر.')}</p>
 <div class="actions"><a class="btn" href="#games">${t('Explore games','اكتشف ألعابنا')} ${arrow}</a>
 <button class="play">${play}</button></div></div>
 <svg class="wave" viewBox="0 0 1440 50" preserveAspectRatio="none" aria-hidden="true"><path fill="white" d="M0 1Q420 70 858 26T1440 20V50H0Z"/></svg></section>
 <section class="wrap block" id="games"><div class="bar"><h2>${t('Our games','ألعابنا')}</h2>
 <div class="filters">${[t('All games','الكل'),t('Mobile','موبايل'),'PC'].map((v,i)=>`<button data-filter="${i}" aria-pressed="${i===0}">${v}</button>`).join('')}</div></div>
 <div class="grid">${games.map(card).join('')}</div></section>
 <section id="studio"><div class="wrap split">
 <div class="art"><img loading="lazy" src="media/pier_fixed.webp" alt=""><img loading="lazy" src="media/chef.png" alt=""></div>
 <div><h2>${t('Inside ASSC','عن ASSC')}</h2><p>${t('We build games around moments you can change with one move. A perfectly placed free kick. The last thread coming loose. A team vote that flips the result.','بنصمّم ألعاب ممكن تغيّر نتيجتها بحركة واحدة. ضربة حرة في الزاوية، آخر خيط بيتفك، أو صوت واحد بيغيّر نتيجة الفريق.')}</p>
 <p>${t('Our projects range from solo puzzles on Android to a quiz show that brings mobile and PC players into the same room.','مشاريعنا بتبدأ من ألغاز بتلعبها لوحدك على أندرويد، وبتوصل لمسابقة بتجمع لاعبي الموبايل والكمبيوتر في غرفة واحدة.')}</p>
 <button class="play">${play}</button></div></div></section>
 <section class="wrap block help"><h2>${t('Need a hand?','محتاج مساعدة؟')}</h2><a class="btn" href="support.html">${t('Player support','دعم اللاعبين')} ${arrow}</a></section>`
}
function detail(g){
 return `<section class="banner" style="--tone:${g.color}"><div class="wrap detail">
 <img src="media/${g.icon}" alt=""><div><a href="index.html#games">‹ ${t('All games','كل الألعاب')}</a>
 <h1><bdi>${g.title}</bdi></h1><strong>${label(g.genre)} · ${platform(g)}</strong><p>${label(g.copy)}</p>
 <a class="btn" href="#gallery">${t('See screenshots','شاهد الصور')} ↓</a></div></div></section>
 <section id="gallery" class="wrap block"><h2>${t('Game preview','معاينة اللعبة')}</h2>
 <div class="shots">${g.shots.map((src,i)=>`<button data-shot="${i}"><img src="media/${src}" alt="${g.title} — ${i+1}" loading="lazy"></button>`).join('')}</div>
 <p>${t('Development images. The final game may look different.','صور من مرحلة التطوير. الشكل النهائي ممكن يختلف.')}</p>
 <div class="row">${legal(g)}<a href="support.html?game=${g.slug}">${t('Game support','دعم اللعبة')} ${arrow}</a></div></section>
 <section class="more"><div class="wrap block"><h2>${t('More games','ألعاب تانية')}</h2><div class="grid">${games.filter(x=>x!==g).map(card).join('')}</div></div></section>`
}
function policies(){
 return headline(t('Terms & privacy','الشروط والخصوصية'),t('Find the official documents published for each game. Current documents are in English.','هنا هتلاقي المستندات المنشورة لكل لعبة. المستندات المتاحة حاليًا بالإنجليزية.'))+
 '<div class="wrap block">'+games.map(g=>`<section class="row" id="${g.slug}"><a class="mini" href="${g.slug}.html"><img src="media/${g.icon}" alt=""><bdi>${g.title}</bdi></a>${legal(g)}</section>`).join('')+'</div>'
}
function support(){
 const questions=[
 [t('Where can I download a game?','أحمّل اللعبة منين؟'),t('The catalog shows our projects in preview. Official download links will appear on each game page when available.','المكتبة بتعرض معاينات مشاريعنا. روابط التحميل الرسمية هتظهر في صفحة كل لعبة لما تتوفر.')],
 [t('Can I play SHOW TIME with friends on PC?','ينفع ألعب SHOW TIME مع صحابي على الكمبيوتر؟'),t('The playtest supports Android and Windows in the same room. Everyone needs a compatible test version.','النسخة التجريبية بتجمع لاعبي أندرويد وويندوز في غرفة واحدة. لازم الكل يستخدم إصدارات متوافقة.')],
 [t('What should I include in a bug report?','أكتب إيه في بلاغ المشكلة؟'),t('Include the game version, device model, what happened and the steps to repeat it. Public reports should never contain passwords, account details or private room codes.','اكتب إصدار اللعبة ونوع الجهاز والمشكلة وخطوات تكرارها. البلاغات عامة، فبلاش تكتب كلمات مرور أو بيانات حسابك أو أكواد الغرف الخاصة.')],
 [t('Where are the privacy policies?','فين سياسات الخصوصية؟'),`<a href="legal.html">${t('Browse published game documents','تصفّح المستندات المنشورة لكل لعبة')} ${arrow}</a>`]]
 return headline(t('Player support','دعم اللاعبين'),t('Find an answer or report an issue with a game.','اختار سؤالك أو بلّغنا عن مشكلة في لعبة.'))+
 `<div class="wrap block faq">${questions.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
 <h2>${t('Contact the studio','تواصل مع الاستوديو')}</h2>
 <p>${t('Reports are public and require a GitHub account. Please leave out personal information.','البلاغات عامة وبتحتاج حساب GitHub. من فضلك ما تكتبش أي بيانات شخصية.')}</p>
 <label>${t('Choose a game','اختار اللعبة')} <select id="choose"><option value="">ASSC Studio</option>${games.map(g=>`<option value="${g.slug}">${g.title}</option>`).join('')}</select></label>
 <a class="btn" id="report" href="${issues}/new">${t('Open GitHub report','فتح بلاغ على GitHub')} ↗</a></div>`
}
document.documentElement.dir=ar?'rtl':'ltr'
document.documentElement.lang=ar?'ar':'en'
document.body.innerHTML=`<header><div class="wrap top">${logo}<nav id="links">${nav}</nav>
<button id="lang" lang="${ar?'en':'ar'}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12H22"/></svg>${t('العربية','English')}</button>
<button id="menu" aria-controls="links" aria-expanded="false" aria-label="${t('Menu','القائمة')}">☰</button></div></header>
<main>${home?front():current?detail(current):page==='legal'?policies():support()}</main>
<footer><div class="wrap top">${logo}<div class="links">${nav}</div><span dir="ltr">© ASSC Studio</span></div></footer>
<dialog aria-label="${t('Media viewer','عارض الوسائط')}"><button id="close" aria-label="${t('Close','إغلاق')}">×</button><div id="viewer"></div></dialog>`
$('#lang').onclick=()=>{
 try{localStorage.setItem('language',ar?'en':'ar')}catch{}
 const url=new URL(location.href)
 url.searchParams.set('lang',ar?'en':'ar')
 location.href=url
}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
document.querySelectorAll('[data-filter]').forEach(button=>button.onclick=()=>{
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b===button))
 document.querySelectorAll('.card').forEach(c=>c.hidden=button.dataset.filter==='2'&&c.dataset.pc!=='true')
})
if($('#choose')){
 const select=$('#choose')
 select.value=new URLSearchParams(location.search).get('game')||''
 select.onchange=()=>$('#report').href=issues+'/new?title='+encodeURIComponent('['+(select.selectedOptions[0]?.textContent||'ASSC Studio')+'] ')
 select.onchange()
}
const dialog=$('dialog'),viewer=$('#viewer')
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onclose=()=>viewer.replaceChildren()
document.querySelectorAll('.play').forEach(b=>b.onclick=()=>{
 viewer.innerHTML='<video controls playsinline autoplay src="media/intro.mp4"></video>'
 dialog.showModal()
})
let shot=0
function show(i){
 shot=(i+current.shots.length)%current.shots.length
 viewer.innerHTML=`<img src="media/${current.shots[shot]}" alt="${current.title}"><div class="step" dir="ltr"><button aria-label="${t('Previous','السابق')}">←</button>${shot+1} / ${current.shots.length}<button aria-label="${t('Next','التالي')}">→</button></div>`
 $('.step button').onclick=()=>show(shot-1)
 $('.step button:last-child').onclick=()=>show(shot+1)
}
document.querySelectorAll('[data-shot]').forEach(b=>b.onclick=()=>{show(+b.dataset.shot);dialog.showModal()})
dialog.onkeydown=e=>{if(current && ['ArrowLeft','ArrowRight'].includes(e.key))show(shot+(e.key==='ArrowLeft'?-1:1))}

