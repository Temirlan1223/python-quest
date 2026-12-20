import {media} from './scene.js?v=5'
import q from './data.js?v=3'
import {ico,pixel} from './icons.js'
const $=s=>document.querySelector(s),view=$('#view'),pop=$('#popup')
const store='questLab.1',s={lang:'ru',theme:'dark',sound:false,answers:{},checked:{},stars:{},at:0,list:false,seed:Math.random()*1e7|0}
try{Object.assign(s,JSON.parse(localStorage.getItem(store)))}catch{}
let page='home',ids=[],pos=0,seen=new Set(),audio,timer
const t=(a,b)=>s.lang==='ru'?a:b,all=q.map((_,i)=>i),block=i=>Math.floor(i/25),subset=b=>all.slice(25*b,25*b+25)
const retry=new Set()
const done=i=>s.answers[i]!=null&&!retry.has(i),ok=i=>q[i].correct[0]===s.answers[i],wrong=i=>done(i)&&!ok(i)&&s.checked[i]
const escape=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const save=()=>{try{localStorage.setItem(store,JSON.stringify(normal?{...s,...normal}:s))}catch{}}
let normal=null,mixRows=[]
function leaveMix(){if(normal){Object.assign(s,normal);normal=null;seen.clear();retry.clear()}}
function newMix(){
 if(!normal)normal={answers:s.answers,checked:s.checked,at:s.at}
 const pool=all.filter(i=>!mixRows.includes(i))
 for(let j=pool.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[pool[j],pool[k]]=[pool[k],pool[j]]}
 mixRows=pool.slice(0,25);s.answers={};s.checked={};seen.clear();retry.clear();page='mix';ids=mixRows;pos=0;jump(0)
}
const btn=(id,label,k='',cls='',title='')=>'<button data-do="'+id+'" class="'+cls+'" '+(title?'aria-label="'+title+'" title="'+title+'"':'')+'>'+(k?ico(k):'')+label+'</button>'
const icon=(id,k,title,cls='')=>btn(id,'',k,'icon '+cls,title)
const bar=(a,b)=>'<div class="bar"><i style="width:'+100*a/b+'%"></i></div>'
const level=b=>t('Уровень ','Деңгей ')+String(b+1).padStart(2,'0')
const range=a=>(a[0]+1)+' – '+(a.at(-1)+1)
function sound(win){
 if(!s.sound)return
 try{audio??=new AudioContext()
 const now=audio.currentTime
 ;(win?[523,659,784]:[360]).forEach((v,j)=>{
 const o=audio.createOscillator(),g=audio.createGain(),at=now+j*.073
 o.type='triangle';o.frequency.value=v;g.gain.setValueAtTime(.09,at);g.gain.exponentialRampToValueAtTime(.001,at+.2)
 o.connect(g).connect(audio.destination);o.start(at);o.stop(at+.21)
 })}catch{}
}
function toast(msg){
 $('#flash').textContent=msg;$('#flash').className='show'
 clearTimeout(timer);timer=setTimeout(()=>$('#flash').className='',2100)
}
function header(){
 document.documentElement.lang=s.lang
 document.documentElement.dataset.theme=s.theme
 document.documentElement.classList.toggle('still',media.matches)
 $('#tools').innerHTML='<button id="motion" data-do="motion" aria-pressed="'+!media.matches+'">'+t('\u0410\u043d\u0438\u043c\u0430\u0446\u0438\u0438','\u0410\u043d\u0438\u043c\u0430\u0446\u0438\u044f')+' '+(media.matches?t('\u0412\u044b\u043a\u043b','\u04e8\u0448\u0456\u0440\u0443\u043b\u0456'):t('\u0412\u043a\u043b','\u049a\u043e\u0441\u0443\u043b\u044b'))+'</button>'+icon('sound',s.sound?'sound':'mute',t('Звук','Дыбыс'),s.sound?'on':'')+icon('theme',s.theme==='dark'?'sun':'moon',t('Сменить тему','Түсті өзгерту'))+'<div class="switch">'+btn('ru','РУС','',s.lang==='ru'?'on':'')+btn('kk','ҚАЗ','',s.lang==='kk'?'on':'')+'</div>'
}
function home(){
 const total=all.filter(done).length,errors=all.filter(wrong).length,stars=all.filter(i=>s.stars[i]).length
 $('#intro').innerHTML='<div class="tag"><i></i>'+t('ТРЕНАЖЁР ПО PYTHON','PYTHON ЖАТТЫҒУЛАРЫ')+'</div><h1>Python <em>Quest</em></h1><p>'+t('298 вопросов · 13 уровней · 2 языка','298 сұрақ · 13 деңгей · 2 тіл')+'</p><div class="row">'+btn('start',total?t('Продолжить','Жалғастыру'):t('Начать','Бастау'),'play','primary')+btn('random',t('Случайный','Кездейсоқ'),'shuffle','glass')+'</div>'
 view.innerHTML='<section class="progress"><div><div class="between"><strong>'+t('Мой прогресс','Менің нәтижем')+'</strong><b>'+total+' <small>/ 298</small></b></div>'+bar(total,298)+'</div><div class="row">'+btn('stars',t('Избранное','Таңдаулы')+' <span>'+stars+'</span>','star')+btn('errors',t('Ошибки','Қателер')+' <span>'+errors+'</span>','reset')+'</div></section><div class="between heading"><h2>'+t('Выбери уровень','Деңгейді таңда')+'</h2><small>'+t('По 25 вопросов','25 сұрақтан')+'</small></div><div class="levels">'+Array.from({length:12},(_,b)=>{
 const a=subset(b),n=a.filter(done).length
 return '<button data-do="level'+b+'" style="--delay:'+b*30+'ms" class="level '+(n===a.length?'complete':block(s.at)===b?'current':'')+'">'+pixel(b)+'<div><div class="between"><strong>'+level(b)+'</strong>'+(n===a.length?ico('check'):'')+'</div><div class="between"><small>№ '+range(a)+'</small><small>'+n+'/'+a.length+'</small></div></div>'+bar(n,a.length)+'</button>'
 }).join('')+'<button data-do="mix" class="level mix-level">'+pixel(11)+'<div><strong>'+level(12)+' · '+t('Микс','Аралас')+'</strong><div><small>'+t('25 случайных вопросов','25 кездейсоқ сұрақ')+'</small></div></div></button></div><footer>'+t('Прогресс сохраняется в этом браузере','Нәтиже осы браузерде сақталады')+'</footer>'
}
function order(i){
 let v=s.seed+i*435991,a=[0,1,2,3,4]
 for(let n=4;n>0;n--){v=(Math.imul(1664525,v)+1013904223)>>>0;let k=Math.floor(v/4294967296*(n+1));[a[n],a[k]]=[a[k],a[n]]}
 return a
}
function card(i){
 const d=q[i],a=d[s.lang],reveal=seen.has(i)||(s.checked[i]&&!retry.has(i))
 return '<article id="q'+i+'"><div class="between"><b>'+t('Вопрос ','Сұрақ ')+(i+1)+'</b><div class="row">'+btn('hint'+i,t('Подсказка','Көмек'),'hint',seen.has(i)?'on':'')+icon('fav'+i,'star',t('В избранное','Таңдаулыға қосу'),s.stars[i]?'fav':'')+'</div></div><h3>'+escape(a[0])+'</h3>'+(d.image?'<button class="pic" data-do="zoom'+i+'"><img src="'+d.image+'" alt="'+t('Увеличить код','Кодты үлкейту')+'"></button>':'')+order(i).map((j,k)=>{
 const picked=done(i)&&s.answers[i]===j,good=d.correct[0]===j
 return '<button aria-pressed="'+picked+'" data-do="pick'+i+'-'+j+'" class="answer '+(reveal&&good?'good':picked?reveal?'bad':'chosen':'')+'"><kbd>'+('ABCDE'[k])+'</kbd><span>'+escape(a[j+1])+'</span>'+(reveal&&good?ico('check'):picked&&reveal?ico('close'):'')+'</button>'
 }).join('')+(reveal&&d.note?'<p class="answer-note">'+escape(d.note[s.lang])+'</p>':'')+'</article>'
}
function stats(){
 const n=ids.filter(done).length,checked=ids.every(i=>done(i)&&s.checked[i]),score=ids.filter(i=>done(i)&&ok(i)).length
 const panel=$('#stats'),previous=panel.querySelector('.bar')
 const template=document.createElement('template')
 template.innerHTML='<div class="between"><strong>'+(page==='mix'?level(12)+' · '+t('Микс','Аралас'):page==='stars'?t('Избранное','Таңдаулы'):page==='errors'?t('Повтор ошибок','Қателермен жұмыс'):level(block(ids[0])))+'</strong><b>'+n+' / '+ids.length+'</b></div>'+bar(n,ids.length)+'<div class="numbers">'+ids.map((i,j)=>btn('jump'+j,i+1,'',(s.checked[i]&&done(i)?ok(i)?'good':'bad':done(i)?'chosen':'')+(j===pos?' now':''))).join('')+'</div>'+(checked?'<div class="score">'+t('Верно ','Дұрыс ')+score+' / '+ids.length+' · '+Math.round(score*100/ids.length)+'%</div>':'')
 const incoming=template.content.querySelector('.bar')
 if(previous&&incoming){
  previous.firstElementChild.style.width=incoming.firstElementChild.style.width
  for(const child of [...panel.children])if(child!==previous)child.remove()
  for(const child of [...template.content.children]){if(child===incoming)continue;if(child.classList.contains('between'))panel.insertBefore(child,previous);else panel.append(child)}
 }else panel.replaceChildren(template.content)
}
function quiz(){
 view.innerHTML='<section class="work '+(s.list?'':'single')+'"><div class="between"><div class="row">'+btn('home',t('Уровни','Деңгейлер'),'grid')+(page==='mix'?btn('mix',t('Обновить вопросы','Сұрақтарды жаңарту'),'shuffle','primary'):icon('random','shuffle',t('Случайный вопрос','Кездейсоқ сұрақ')))+'</div><div class="row">'+btn('mode',s.list?t('Карточки','Карточкалар'):t('Список','Тізім'),s.list?'grid':'list')+icon('reset','reset',t('Сбросить ответы','Жауаптарды өшіру'))+'</div></div><div id="stats"></div><div id="cards">'+(s.list?ids:[ids[pos]]).map(card).join('')+'</div><nav>'+(!s.list&&pos?btn('back',t('Назад','Артқа')):'')+btn('check',t('Проверить','Тексеру'),'check')+btn('next',s.list?t('К пропуску','Бос сұрақ'):pos<ids.length-1?t('Далее','Келесі'):page==='level'&&ids.at(-1)<297?t('Следующий уровень','Келесі деңгей'):t('Уровни','Деңгейлер'),'','primary')+'</nav></section>'
 stats()
}
function render(){
 header()
 $('#hero').hidden=page!=='home'
 if(page==='home')home();else quiz()
 save()
}
async function jump(n){
 const old=$('#cards'),scrollYBefore=window.scrollY
 const dir=n<pos?-1:1
 const slide=old&&!s.list&&!media.matches&&n!==pos
 if(slide){
 sliding=true
 await old.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateX('+(-dir*Math.min(innerWidth*.14,128))+'px) scale(.97)'}],{duration:240,easing:'ease-in',fill:'forwards'}).finished.catch(()=>{})
 }
 pos=n;s.at=ids[pos];render()
 if(s.list)$('#q'+s.at).scrollIntoView({block:'start',behavior:'instant'})
 else if(old){window.scrollTo({top:scrollYBefore,behavior:'instant'});$('#cards').scrollTop=0}
 else window.scrollTo({top:0,behavior:'instant'})
 if(slide){
 const box=$('#cards')
 box.animate([{opacity:.05,transform:'translateX('+(dir*Math.min(innerWidth*.15,150))+'px) scale(.97)'},{opacity:1,transform:'none'}],{duration:600,easing:'cubic-bezier(.17,.8,.25,1)'})
 setTimeout(()=>sliding=false,600)
 }
}
function openSet(type,rows,i){
 if(!rows.length)return toast(type==='errors'?t('После проверки здесь появятся ошибки','Тексергеннен кейін қателер осында шығады'):t('Нажми на звезду у вопроса','Сұрақ жанындағы жұлдызды бас'))
 if(type!=='errors')retry.clear()
 page=type;ids=rows;jump(Math.max(0,rows.indexOf(i)))
}
function review(rows){
 rows.forEach(j=>{retry.add(j);seen.delete(j)})
 openSet('errors',rows)
}
function start(i){openSet('level',subset(block(i)),i)}
function confetti(){
 if(media.matches)return
 for(let i=0;i<42;i++){
 const e=document.createElement('i');e.className='spark';document.body.append(e)
 e.style.background=['#59efbb','#ffac5b','#bd96ff'][i%3]
 e.animate([{transform:'translate(0,0)'},{transform:'translate('+(Math.random()-.5)*95+'vw,-'+(Math.random()*40+40)+'vh) rotate(320deg)',offset:.48},{transform:'translate('+(Math.random()-.5)*120+'vw,35vh) rotate(630deg)',opacity:0}],{duration:1100+Math.random()*700}).onfinish=()=>e.remove()
 }
}
function refresh(i){
 const el=$('#q'+i)
 el.outerHTML=card(i)
 stats();save()
}
let sliding=false
function action(id){
 if(sliding)return
 if(id==='motion'){localStorage.setItem('questMotion.v2',media.matches?'on':'off');header();window.dispatchEvent(new Event('questMotion'));if(!media.matches)view.animate([{opacity:.2},{opacity:1}],400);return}
 const [key,a,b]=id.match(/[a-z]+|\d+/g),i=Number(a)
 if(key==='home'){leaveMix();retry.clear();page='home';render();scrollTo(0,0);return}
 if(key==='ru'||key==='kk'){s.lang=key;const old=$('#q'+s.at)?.getBoundingClientRect().top;render();if(s.list&&page!=='home')scrollBy(0,$('#q'+s.at).getBoundingClientRect().top-old);return}
 if(key==='theme'){s.theme=s.theme==='dark'?'light':'dark';header();save();return}
 if(key==='sound'){s.sound=!s.sound;sound(true);header();save();return}
 if(key==='start')return start(done(s.at)?all.slice(s.at).find(j=>!done(j))??all.find(j=>!done(j))??s.at:s.at)
 if(key==='mix')return newMix()
 if(key==='random')return start(Math.floor(Math.random()*298))
 if(key==='level')return start(subset(i).find(j=>!done(j))??i*25)
 if(key==='stars')return openSet(key,all.filter(j=>s.stars[j]))
 if(key==='errors')return review(all.filter(wrong))
 if(key==='mode'){s.list=!s.list;return jump(pos)}
 if(key==='jump')return jump(i)
 if(key==='back'&&pos)return jump(pos-1)
 if(key==='next'){
 if(s.list){const j=ids.findIndex(k=>!done(k));return j<0?action('check'):jump(j)}
 if(pos+1<ids.length)return jump(pos+1)
 if(!ids.every(j=>done(j)&&s.checked[j]))return action('check')
 return page==='level'&&ids.at(-1)<297?start(ids.at(-1)+1):action('home')
 }
 if(key==='pick'){
 const first=!done(i);pos=ids.indexOf(i);s.at=i;retry.delete(i);s.answers[i]=+b
 if(page==='errors'&&ok(i))sound(true);else sound(false)
 const current=$('#q'+i)
 const next=document.createElement('template');next.innerHTML=card(i)
 const fresh=next.content.firstElementChild
 current.querySelectorAll('.answer').forEach((button,k)=>{const updated=fresh.querySelectorAll('.answer')[k];button.className=updated.className;button.setAttribute('aria-pressed',updated.getAttribute('aria-pressed'));if(button.innerHTML!==updated.innerHTML)button.innerHTML=updated.innerHTML})
 const note=current.querySelector('.answer-note'),newNote=fresh.querySelector('.answer-note');if(note&&!newNote)note.remove();else if(!note&&newNote)current.append(newNote)
 stats();save()
 const el=$('[data-do="'+id+'"]')
 el.focus({preventScroll:true})
 if(first&&ids.every(done))toast(t('Все ответы выбраны. Проверь результат!','Барлық жауап таңдалды. Тексер!'))
 return
 }
 if(key==='hint'){if(seen.has(i))seen.delete(i);else seen.add(i);return refresh(i)}
 if(key==='fav'){s.stars[i]=!s.stars[i];return refresh(i)}
 if(key==='zoom'){
 pop.innerHTML='<img src="'+q[i].image+'" alt="Python">'+btn('close',t('Закрыть','Жабу'),'close');pop.showModal();return
 }
 if(key==='close'){pop.close();return}
 if(key==='reset'){
 pop.innerHTML='<p>'+t('Сбросить ответы в текущем наборе?','Осы жинақтағы жауаптарды өшіру керек пе?')+'</p><div class="row">'+btn('close',t('Отмена','Бас тарту'))+btn('confirm',t('Сбросить','Өшіру'),'reset')+'</div>';pop.showModal();return
 }
 if(key==='confirm'){pop.close();retry.clear();ids.forEach(j=>{delete s.answers[j];delete s.checked[j];seen.delete(j)});return jump(0)}
 if(key==='check'){
 ids.forEach(j=>{if(done(j))s.checked[j]=true})
 const count=ids.filter(i=>done(i)&&ok(i)).length,n=ids.filter(done).length
 if(!n)return toast(t('Сначала выбери ответ','Алдымен жауап таңда'))
 if(count>=ids.length*.7){confetti();sound(true)}
 render()
 pop.innerHTML='<h2>'+t('Результат','Нәтиже')+'</h2><h3>'+count+' / '+ids.length+' · '+Math.round(count*100/ids.length)+'%</h3><p>'+t('Ошибки','Қателер')+' · '+(n-count)+' &nbsp; '+t('Пропущено','Жауапсыз')+' · '+(ids.length-n)+'</p><div class="row">'+btn('close',t('Закрыть','Жабу'))+(n>count?btn('retry',t('Повторить ошибки','Қайталау'),'reset','primary'):'')+(n<ids.length?btn('skip',t('К пропуску','Бос сұрақ')):'')+'</div>';pop.showModal();return
 }
 if(key==='skip'){pop.close();return jump(ids.findIndex(j=>!done(j)))}
 if(key==='retry'){pop.close();if(page==='mix'){const rows=ids.filter(wrong);rows.forEach(j=>{retry.add(j);seen.delete(j)});return jump(ids.indexOf(rows[0]))}review(ids.filter(wrong))}
}
$('#home').dataset.do='home'
document.addEventListener('click',e=>{const el=e.target.closest('[data-do]');if(el)action(el.dataset.do)})
document.addEventListener('keydown',e=>{
 if(page==='home'||pop.open||e.altKey||e.ctrlKey||e.metaKey)return
 if(!s.list&&/^[1-5]$/.test(e.key))$('#cards').querySelectorAll('.answer')[+e.key-1].click()
 if(e.key==='Escape')action('home')
 if(!s.list&&e.key==='ArrowRight')action('next')
 if(!s.list&&e.key==='ArrowLeft')action('back')
})
render()
