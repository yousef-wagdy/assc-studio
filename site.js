const scenes = [
  ['pier','Sunset Pier','رصيف الغروب'],
  ['garden','Secret Garden','الحديقة السرية'],
  ['street','Harbor Street','شارع الميناء'],
  ['terrace','Seaside Terrace','تراس البحر'],
  ['kitchen','Pizza Kitchen','مطبخ البيتزا'],
  ['cafe','Café Hall','صالة الكافيه'],
  ['diner','Corner Diner','مطعم الحارة']
]
const byId = id => document.getElementById(id)
let index = 0
let arabic = false
function change(step) {
  index = (index + step + scenes.length) % scenes.length
  const scene = scenes[index]
  byId('scene').src = 'media/' + scene[0] + '_fixed.webp'
  byId('place').textContent = scene[arabic ? 2 : 1]
  byId('count').textContent = '0' + (index + 1) + ' / 07'
}
byId('prev').onclick = () => change(-1)
byId('next').onclick = () => change(1)
function translate(ar) {
  arabic = ar
  document.documentElement.lang = ar ? 'ar' : 'en'
  document.documentElement.dir = ar ? 'rtl' : 'ltr'
  document.querySelectorAll('[data-ar]').forEach(el => {
    el.dataset.en ??= el.textContent
    el.textContent = ar ? el.dataset.ar : el.dataset.en
  })
  document.querySelectorAll('[data-alt]').forEach(img => {
    img.dataset.en ??= img.alt
    img.alt = ar ? img.dataset.alt : img.dataset.en
  })
  byId('lang').textContent = ar ? 'English' : 'العربية'
  byId('lang').lang = ar ? 'en' : 'ar'
  byId('next').ariaLabel = ar ? 'المشهد التالي' : 'Next scene'
  byId('prev').ariaLabel = ar ? 'المشهد السابق' : 'Previous scene'
  change(0)
}
byId('lang').onclick = () => {
  translate(!arabic)
  try { localStorage.setItem('language',document.documentElement.lang) } catch {}
}
let language = navigator.language
try { language = localStorage.getItem('language') || language } catch {}
translate(language.startsWith('ar'))
