const $=q=>document.querySelector(q)
const all=q=>Array.from(document.querySelectorAll(q))
const ar=document.documentElement.dir==='rtl'
const params=new URLSearchParams(location.search)
const alternate=new URL($('#language').href)
params.delete('lang')
alternate.search=params.toString()
alternate.hash=location.hash
$('#language').href=alternate
if(new URLSearchParams(location.search).get('lang')===(ar?'en':'ar')) location.replace(alternate)
window.onhashchange=()=>{alternate.hash=location.hash;$('#language').href=alternate}
const menu=$('#menu'),burger=$('#burger')
menu.append($('.contact').cloneNode(true))
function toggle(open){
 menu.classList.toggle('open',open)
 burger.setAttribute('aria-expanded',open)
 burger.textContent=open?'×':'☰'
}
burger.onclick=()=>toggle(!menu.classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('header'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
const gallery=$('.gallery')
if(gallery){
 const update=()=>$('.controls').hidden=gallery.scrollWidth<=gallery.clientWidth+1
 window.addEventListener('resize',update)
 gallery.querySelectorAll('img').forEach(img=>img.addEventListener('load',update))
 update()
}
const slides=all('.slide')
let position=0
function advance(step){
 if(slides.length){
  position=(position+slides.length+step)%slides.length
  slides.forEach((s,i)=>s.hidden=i!==position)
  all('[data-slide]').forEach((b,i)=>b.setAttribute('aria-pressed',position===i))
  $('#number').textContent='0'+(position+1)
  $('.progress i').style.width=(position+1)*100/slides.length+'%'
 }else{
  const strip=$('.gallery')
  const delta=step*(ar?-1:1)
  const max=strip.scrollWidth-strip.clientWidth
  if(step>0 && Math.abs(strip.scrollLeft)>=max-2) strip.scrollLeft=0
  else if(step<0 && Math.abs(strip.scrollLeft)<2) strip.scrollLeft=ar?-max:max
  else strip.scrollBy({left:delta*strip.clientWidth*.72})
 }
}
all('[data-slide]').forEach((b,i)=>b.onclick=()=>advance(i-position))
all('[data-step]').forEach(b=>b.onclick=()=>advance(+b.dataset.step))
const hero=$('.hero')
if(hero){
 let x,y
 hero.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
 hero.ontouchend=e=>{
  const dx=x-e.changedTouches[0].clientX
  if(Math.abs(dx)>60 && Math.abs(dx)>Math.abs(y-e.changedTouches[0].clientY))advance(Math.sign(dx)*(ar?-1:1))
 }
}
const dialog=$('dialog'),viewer=$('#viewer'),shots=all('[data-shot]')
let photo=0
function display(i){
 photo=(i+shots.length)%shots.length
 const img=shots[photo].firstElementChild.cloneNode()
 img.loading='eager'
 viewer.replaceChildren(img)
 const controls=document.createElement('div')
 controls.className='actions'
 controls.dir='ltr'
 controls.innerHTML='<button aria-label="'+(ar?'السابق':'Previous')+'">←</button><span>'+(photo+1)+' / '+shots.length+'</span><button aria-label="'+(ar?'التالي':'Next')+'">→</button>'
 controls.firstChild.onclick=()=>display(photo-1)
 controls.lastChild.onclick=()=>display(photo+1)
 viewer.append(controls)
}
shots.forEach((b,i)=>b.onclick=()=>{display(i);dialog.showModal()})
dialog.onkeydown=e=>{if(shots.length&&['ArrowLeft','ArrowRight'].includes(e.key))display(photo+(e.key==='ArrowLeft'?-1:1))}
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onclose=()=>viewer.replaceChildren()
all('[data-film]').forEach(b=>b.onclick=()=>{
 const reel=b.dataset.film==='portfolio'
 const video=document.createElement('video')
 video.src=reel?'media/portfolio.mp4':'media/intro.mp4'
 video.autoplay=video.controls=video.playsInline=true
 viewer.replaceChildren(video)
 if(reel){
  const chapters=document.createElement('div')
  chapters.className='chapters'
  const times=[4,9,14,19,24]
  const controls=['Chef’s Harbor','Egg Wars','Tangle Island','Strike Legends','Show Time'].map((name,i)=>{
   const btn=document.createElement('button')
   btn.textContent=name
   btn.onclick=()=>{video.currentTime=times[i]+.2;video.play().catch(()=>{})}
   chapters.append(btn)
   return btn
  })
  video.ontimeupdate=()=>controls.forEach((btn,i)=>btn.setAttribute('aria-current',video.currentTime>=times[i]&&video.currentTime<times[i]+5))
  viewer.append(chapters)
 }
 dialog.showModal()
})
const genre=$('#genre')
if(genre){
 let kind='0'
 function filter(){
  all('[data-kind]').forEach(b=>b.setAttribute('aria-pressed',kind===b.dataset.kind))
  all('.card').forEach(c=>c.hidden=(kind==='2'&&c.dataset.pc!=='true')||(genre.value&&c.dataset.genre!==genre.value))
  $('#reset').hidden=!!$('.card:not([hidden])')
 }
 genre.onchange=filter
 all('[data-kind]').forEach(b=>b.onclick=()=>{kind=b.dataset.kind;filter()})
 $('#reset').onclick=()=>{kind='0';genre.value='';filter()}
}
const choose=$('#choose')
if(choose){
 if([...choose.options].some(o=>o.value===params.get('game')))choose.value=params.get('game')
 choose.onchange=()=>{
  $('#report').href='mailto:assc.studio1@gmail.com?subject='+encodeURIComponent((ar?'دعم ':'Support — ')+choose.selectedOptions[0].textContent)
  alternate.searchParams.set('game',choose.value)
  $('#language').href=alternate
 }
 choose.onchange()
}
if($('form'))$('form').onsubmit=e=>{
 e.preventDefault()
 const msg=$('textarea').value.trim()
 if(msg)location.href='mailto:assc.studio1@gmail.com?subject='+encodeURIComponent('ASSC Studio — '+$('#topic').selectedOptions[0].textContent)+'&body='+encodeURIComponent(msg)
}
const slider=$('.compare input')
if(slider){
 const setSplit=()=>$('.compare').style.setProperty('--split',slider.value+'%')
 slider.oninput=setSplit
 $('#place').onchange=()=>{
  all('.compare img').forEach((img,i)=>img.src='media/'+$('#place').value+(i?'_broken.webp':'_fixed.webp'))
  slider.value=50
  setSplit()
 }
}
if(shots.length){
 let touch
 viewer.addEventListener('touchstart',e=>{touch=e.touches[0]},{passive:true})
 viewer.addEventListener('touchend',e=>{
  if(!touch)return
  const dx=touch.clientX-e.changedTouches[0].clientX
  if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(touch.clientY-e.changedTouches[0].clientY))display(photo+Math.sign(dx))
  touch=null
 })
}
