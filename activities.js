// The map and challenges share the catalog order and save only local progress.
const stops = [
 [87,68,'Where would you order dinner by the river?','تطلب العشا فين على النيل؟','Riverside café','المطعم'],
 [45,53,'Find the sail that catches the breeze.','فين الشراع اللي بيحرّكه الهوا؟','Felucca','الفلوكة'],
 [17,27,'Look for the golden triangles on the horizon.','دوّر على المثلثات الدهبية عند الأفق.','Pyramids','الأهرامات'],
 [18,82,'A whistle blows. Where do you take a penalty?','الحكم صفّر. هتسدد ضربة الجزاء فين؟','Pitch','الملعب'],
 [90,14,'Find the dish that picks up a TV signal.','فين الطبق اللي بيلقط إشارة التلفزيون؟','Satellite dish','الدش']
]
const activities = [
 ['Kitchen rush','طلبات المطعم','Serve the four dishes in the order shown.','قدّم الأربع أطباق بنفس ترتيب الطلب من اليمين للشمال.'],
 ['Light puzzle','لغز النور','Turn off every light. Each tap flips that light and its direct neighbors.','اطفي كل الأنوار. كل ضغطة بتعكس حالة الخانة وجيرانها فوق وتحت ويمين وشمال.'],
 ['Nest match','ذاكرة العش','Flip two tiles at a time to find four matching pairs.','افتح خانتين كل مرة عشان تلاقي الأربع أزواج المتشابهة.'],
 ['Penalty kick','ضربة جزاء','Shoot when the ball is in the green zone. Score three goals in five tries.','سدّد لما الكورة تدخل المنطقة الخضرا. سجّل ٣ أهداف في ٥ محاولات.'],
 ['Egypt quiz','مسابقة مصر','Get three answers right to win.','جاوب على ٣ أسئلة صح عشان تكسب.']
]
const progress = new Set()
function readProgress(){
 try{for(const k of JSON.parse(localStorage.getItem('asscProgress')||'[]'))progress.add(k)}catch{}
}
function award(key){
 readProgress()
 progress.add(key)
 try{localStorage.setItem('asscProgress',JSON.stringify([...progress]))}catch{}
}
function studioPage(){
 return `<section class="wrap journey">
 <div class="intro"><div>${originBadge}<h1>${t('ASSC by the Nile','ASSC على النيل')}</h1></div>
 <div><p>${t('We’re an independent Egyptian team making games for mobile and PC. Take a tour through an imaginary corner of Egypt inspired by our five games.','إحنا فريق مصري مستقل بنعمل ألعاب للموبايل والكمبيوتر. خد جولة في حتّة من مصر تخيّلناها على شكل خمس محطات من ألعابنا.')}</p>
 <button class="play">${play}</button></div></div>
 <div class="hunt" id="tour"><div id="clue" aria-live="polite"></div><div id="found" aria-live="polite"></div><div class="map" dir="ltr">
 <img src="media/nile.png" alt="${t('Illustrated Nile at sunset','رسمة للنيل وقت الغروب')}">
 ${stops.map(([x,y,,,en,eg],i)=>`<button data-stop="${i}" aria-label="${t(en,eg)}" style="left:${x}%;top:${y}%">?</button>`).join('')}
 </div></div>
 </section><section class="more"><div class="wrap block"><h2>${t('Your challenge book','دفتر تحدياتك')}</h2>
 <p>${t('Earn one star for every mini-game you beat. Progress stays in this browser.','اكسب نجمة لكل تحدّي تكسبه. تقدّمك بيتحفظ على المتصفح ده.')}</p><div id="passport"></div></div></section>`
}
function challengePanel(g){
 const a=activities[games.indexOf(g)]
 return `<section id="challenge" class="more"><div class="wrap challenge">
 <div><strong>${t('Website mini-game','لعبة مصغّرة على الموقع')}</strong><h2>${t(...a)}</h2><p>${t(...a.slice(2))}</p>
 <a href="studio.html#passport">${t('Your challenge book','دفتر تحدياتك')} ${arrow}</a></div>
 <div class="console"><div id="board"></div><div role="status" id="score"></div>
 <button class="btn" id="start">${t('Start challenge','ابدأ التحدّي')}</button></div>
 </div></section>`
}
const foundCount=()=>games.filter(g=>progress.has('map:'+g.slug)).length
function tour(){
 $('#found').textContent=""
 const pins=[...document.querySelectorAll('[data-stop]')]
 let target
 function paint(){
  target=[3,1,4,0,2].find(i=>!progress.has('map:'+games[i].slug))
  pins.forEach((pin,i)=>{
   const done=progress.has('map:'+games[i].slug)
   pin.classList.toggle('done',done)
   pin.textContent=done?'★':'?'
  })
  $('#clue').innerHTML=`<b dir="ltr">★ ${foundCount()} / 5</b> ${target===undefined?t('You found all five games!','لقيت الخمس ألعاب!'):t(...stops[target].slice(2,4))}`
  $('#passport').innerHTML=games.map(g=>`<a href="${g.slug}.html#challenge"><img src="media/${g.icon}" alt=""><bdi>${g.title}</bdi><span>${progress.has('win:'+g.slug)?t('★ Won','★ كسبت'):t('Play','العب')}</span></a>`).join('')
 }
 function resetButton(){
  if(target!==undefined)return
  $('#found').insertAdjacentHTML('beforeend',`<button id="again">${t('Replay tour','عيد الجولة')}</button>`)
  $('#again').onclick=()=>{
   games.forEach(g=>progress.delete('map:'+g.slug))
   try{localStorage.setItem('asscProgress',JSON.stringify([...progress]))}catch{}
   $('#found').textContent=''
   paint()
  }
 }
 pins.forEach((pin,i)=>pin.onclick=()=>{
  const g=games[i]
  if(i!==target&&!progress.has('map:'+g.slug)){
   $('#found').textContent=t('Try another spot. Look at the clue above.','جرّب مكان تاني. بص على التلميح فوق.')
   return
  }
  award('map:'+g.slug)
  paint()
  $('#found').innerHTML=`<a class="mini" href="${g.slug}.html#challenge"><img src="media/${g.icon}" alt=""><bdi>${g.title}</bdi> ${arrow}</a>`
  resetButton()
 })
 paint()
 resetButton()
}
function shuffled(list){
 const arr=[...list]
 for(let i=arr.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[arr[i],arr[j]]=[arr[j],arr[i]]
 }
 return arr
}
function challenge(){
 const board=$('#board'),score=$('#score'),start=$('#start')
 let timer
 function finish(won){
  if(won)award('win:'+current.slug)
  score.textContent=won?t('★ You won a star!','★ كسبت نجمة!'):t('So close! Try again.','قربت! جرّب تاني.')
  board.inert=true
  start.textContent=t('Play again','العب تاني')
  start.focus({preventScroll:true})
 }
 function kitchen(){
  const food=['whole_pizza','greek_salad','choco_cake']
  const names=[t('Pizza','بيتزا'),t('Salad','سلطة'),t('Cake','كيكة')]
  const img=i=>`<img src="media/${food[i]}.webp" alt="${names[i]}">`
  const order=shuffled([0,1,2,Math.floor(Math.random()*3)])
  board.innerHTML='<div class="order">'+order.map(img).join('')+'</div>'+food.map((_,i)=>`<button>${img(i)}</button>`).join('')
  let n=0
  board.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
   if(order[n]!==i){score.textContent=t('Check the next dish','راجع الطبق المطلوب');return}
   $('.order').children[n++].style.opacity='.18'
   score.textContent=n+' / 4'
   if(n===4)finish(true)
  })
 }
 function lights(){
  board.className='lights'
  let state=Array(9).fill(false),count=0
  function flip(idx){
   state=state.map((v,i)=>Math.abs(i%3-idx%3)+Math.abs(Math.floor(i/3)-Math.floor(idx/3))<=1?!v:v)
  }
  shuffled([0,1,2,3,4,5,6,7,8]).slice(0,3).forEach(flip)
  board.innerHTML='<button></button>'.repeat(9)
  function paint(){
   Array.from(board.children).forEach((b,i)=>{
    b.setAttribute('aria-pressed',state[i])
    b.setAttribute('aria-label',t('Light ','نور ')+(i+1))
    b.textContent=state[i]?'☀':'·'
    b.onclick=()=>{flip(i);count++;paint();if(!state.some(Boolean))finish(true)}
   })
   score.textContent=t('Moves: ','عدد الحركات ')+count
  }
  paint()
 }
 function nests(){
  const faces=shuffled(['🐣','🥚','🐥','🪺','🐣','🥚','🐥','🪺'])
  board.className='nests'
  board.innerHTML='<button>?</button>'.repeat(8)
  let first=null,pairs=0,locked=false
  Array.from(board.children).forEach((b,i)=>b.onclick=()=>{
   if(locked||b.disabled)return
   b.textContent=faces[i]
   b.disabled=true
   if(!first){first=b;return}
   const prev=first
   first=null
   if(prev.textContent===b.textContent){
    score.textContent=++pairs+' / 4'
    if(pairs===4)finish(true)
   }else{
    locked=true
    timer=setTimeout(()=>{for(const btn of [b,prev]){btn.textContent='?';btn.disabled=false}locked=false},800)
   }
  })
 }
 function football(){
  board.innerHTML=`<div class="track"><span></span><b>⚽</b></div><button class="kick">${t('Shoot!','سدّد!')}</button>`
  let goals=0,tries=0
  const kick=$('.kick'),ball=$('.track b'),zone=$('.track span')
  function report(msg){score.textContent=msg+' '+t('Goals ','أهداف ')+goals+'/3 · '+t('Shots ','تسديدات ')+tries+'/5'}
  report('')
  kick.focus({preventScroll:true})
  kick.onclick=()=>{
   const r=ball.getBoundingClientRect(),z=zone.getBoundingClientRect()
   const hit=r.x+r.width/2>=z.left&&r.x+r.width/2<=z.right
   if(hit)goals++
   tries++
   report(hit?t('Goal!','جول!'):t('Miss!','برّه!'))
   zone.style.left=(10+Math.random()*55)+'%'
   if(goals===3||tries===5){ball.style.animationPlayState='paused';finish(goals===3)}
  }
 }
 function quiz(){
  const questions=shuffled([
   [t('Which river runs through Cairo?','أنهي نهر بيعدّي في القاهرة؟'),t('Nile','النيل'),t('Amazon','الأمازون'),t('Thames','التايمز')],
   [t('Which dish combines rice, lentils and pasta?','أنهي أكلة فيها رز وعدس ومكرونة؟'),t('Koshary','كشري'),t('Feteer','فطير'),t('Hawawshi','حواوشي')],
   [t('What powers a traditional felucca?','إيه اللي بيحرّك الفلوكة الشراعية؟'),t('Wind','الهوا'),t('Steam','البخار'),t('Electricity','الكهرباء')],
   [t('Where is the Great Sphinx?','أبو الهول موجود فين؟'),t('Giza','الجيزة'),t('Aswan','أسوان'),t('Port Said','بورسعيد')],
   [t('Which city is on the Mediterranean?','أنهي مدينة على البحر المتوسط؟'),t('Alexandria','الإسكندرية'),t('Luxor','الأقصر'),t('Suez','السويس')]
  ])
  function ask(n){
   const [q,correct,...others]=questions[n]
   board.innerHTML='<strong>'+q+'</strong>'+shuffled([correct,...others]).map(a=>'<button>'+a+'</button>').join('')
   score.textContent=n+' / 3'
   board.querySelectorAll('button').forEach(b=>b.onclick=()=>{
    if(b.textContent!==correct){finish(false);score.textContent=t('Correct answer: ','الإجابة الصح ')+correct}
    else if(n===2)finish(true)
    else ask(n+1)
   })
  }
  ask(0)
 }
 start.onclick=()=>{
  clearTimeout(timer)
  board.inert=false
  board.className=''
  score.textContent=''
  start.textContent=t('Restart','ابدأ من جديد')
  ;[kitchen,lights,nests,football,quiz][games.indexOf(current)]()
 }
}
function initActivities(){
 readProgress()
 if(home)$('#discoveries').textContent=foundCount()
 if(page==='studio')tour()
 if(current)challenge()
 window.addEventListener('pageshow',event=>{if(event.persisted){
  progress.clear()
  readProgress()
  if(home)$('#discoveries').textContent=foundCount()
  if(page==='studio')tour()
 }})
}
