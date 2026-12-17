// Add each new title here. Use stable document URLs for store listings.
const games = [{
  name: 'Chef’s Harbor',
  page: 'chefs-harbor.html',
  cover: 'media/cover.png',
  icon: 'media/app_icon_512x512.png',
  type: ['Android  /  Merge puzzle', 'أندرويد  /  ألغاز الدمج'],
  summary: ['Merge ingredients, serve guests and restore a seaside diner.', 'ادمج المكونات، قدّم الطلبات وجدّد مطعمك على البحر.'],
  terms: 'https://yousef-wagdy.github.io/chefs-harbor-terms.html',
  privacy: 'https://yousef-wagdy.github.io/chefs-harbor-privacy.html'
}]
const find = id => document.getElementById(id)
for (const game of games) {
  find('catalog')?.insertAdjacentHTML('beforeend', `
    <article><a class="cover" href="${game.page}"><img src="${game.cover}" alt="${game.name}"></a>
      <div><small data-ar="${game.type[1]}">${game.type[0]}</small>
      <h3 dir="ltr">${game.name}</h3>
      <p data-ar="${game.summary[1]}">${game.summary[0]}</p>
      <a class="link" href="${game.page}" data-ar="صفحة اللعبة ←">View game →</a></div>
    </article>`)
  find('policies')?.insertAdjacentHTML('beforeend', `
    <section class="row"><img width="66" height="66" src="${game.icon}" alt="">
      <a href="${game.page}" dir="ltr">${game.name}</a>
      <a class="link" href="${game.terms}" data-ar="شروط الاستخدام ↗">Terms of service ↗</a>
      <a class="link" href="${game.privacy}" data-ar="سياسة الخصوصية ↗">Privacy policy ↗</a>
    </section>`)
}
function language(ar) {
  document.documentElement.lang = ar ? 'ar' : 'en'
  document.documentElement.dir = ar ? 'rtl' : 'ltr'
  document.querySelectorAll('[data-ar]').forEach(el => {
    el.dataset.en ??= el.textContent
    el.textContent = ar ? el.dataset.ar : el.dataset.en
  })
  find('lang').textContent = ar ? 'English' : 'العربية'
  find('lang').lang = ar ? 'en' : 'ar'
  find('close')?.setAttribute('aria-label', ar ? 'إغلاق' : 'Close')
}
function restore() {
  let lang = navigator.language
  try { lang = localStorage.getItem('language') || lang } catch {}
  language(lang.startsWith('ar'))
}
restore()
window.addEventListener('pageshow',restore)
find('lang').onclick = () => {
  language(document.documentElement.lang !== 'ar')
  try { localStorage.setItem('language',document.documentElement.lang) } catch {}
}
const dialog = document.querySelector('dialog')
if (dialog) {
  const video = dialog.querySelector('video')
  find('play').onclick = () => {
    dialog.showModal()
    video.currentTime = 0
    video.play().catch(() => {})
  }
  find('close').onclick = () => dialog.close()
  dialog.onclose = () => video.pause()
  dialog.onclick = e => { if (e.target === dialog) dialog.close() }
}
