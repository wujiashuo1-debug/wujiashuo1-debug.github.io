'use strict';
(() => {
const bank=window.QUESTIONS, all=bank.map(q=>q.id), judges=bank.filter(q=>q.type==='judge').map(q=>q.id), topics=[...new Set(bank.filter(q=>q.type!=='judge').map(q=>q.topic))];
const names={seq:'顺序练习',mix:'随机练习',err:'错题重练',fav:'收藏练习',teacher:'易错判断'};
topics.forEach((t,i)=>names['t'+i]=t);
const ABC='ABCD', key='cv40-quiz-v1', $=id=>document.getElementById(id);
const modal=$('modal'), board=$('board'), reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const icons={
 next:'M5 12h14m-6-6 6 6-6 6',prev:'M19 12H5m6-6-6 6 6 6',down:'m6 9 6 6 6-6',dismiss:'M6 6l12 12M18 6 6 18',
 star:'m12 3 2.85 5.8 6.4.93-4.62 4.51 1.09 6.36L12 17.6l-5.72 3 1.1-6.36-4.63-4.51 6.4-.93Z',
 check:'m5 12 4 4 10-10',error:'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18ZM12 8v5m0 3v.1',
 book:'M6 3h13v18H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm13 13H6a3 3 0 0 0-3 3M8 8h6',
 help:'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18Zm-3 6a3 3 0 1 1 4 2.83c-1 .38-1 .96-1 1.67m0 3v.05',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 seq:'M8 6h13M8 12h13M8 18h13M3 6h.2M3 12h.2M3 18h.2',
 mix:'M3 6h3c5 0 6 12 12 12h3m-3-3 3 3-3 3M3 18h3c2 0 3-2 4-3M14 9c1-2 2-3 4-3h3m-3-3 3 3-3 3',
 zoom:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5', bulb:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4',
 restart:'M3 12a9 9 0 1 1 2.5 6.3M3 5v7h7',done:'M9 12l2 2 4-4m-3-7a9 9 0 1 1 0 18 9 9 0 0 1 0-18Z',
 arrow:'m9 5 7 7-7 7'
};
const icon=k=>'<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>';
const num=n=>String(n).padStart(2,'0'),qBy=id=>bank[id-1],correct=id=>ABC.indexOf(qBy(id).key);
function shuffle(src){
 const a=src.slice();
 for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a;
}
function fresh(){return {active:'seq',sessions:{},err:[],fav:[],solved:[]}}
function idsFor(mode){
 if(mode==='err'||mode==='fav')return state[mode].slice();
 if(mode==='teacher')return judges.slice();
 if(mode.startsWith('t'))return all.filter(id=>!judges.includes(id)&&qBy(id).topic===names[mode]);
 return all.slice();
}
function start(mode,ids=idsFor(mode)){
 const order=['mix','err'].includes(mode)?shuffle(ids):ids.slice();
 let options={};
 for(const id of order){
  // Preserve any option mentioning another option's letter, e.g. "B 和 C 都可能".
  const list=qBy(id).options.map((_,i)=>i);
  options[id]=['mix','err'].includes(mode)&&id!==29&&!judges.includes(id)?shuffle(list):list;
 }
 return {order,options,answers:{},pos:0,finished:false};
}
let state=fresh(),persistent=true,offline=false,timer,frame,animId=0;
function validSession(s){
 if(!s||!Array.isArray(s.order)||!s.order.length||s.order.length>all.length||!Number.isInteger(s.pos)||s.pos<0||s.pos>=s.order.length||!s.answers||new Set(s.order).size!==s.order.length)return false;
 return s.order.every(id=>{
  if(!all.includes(id))return false;
  const opts=s.options?.[id], n=qBy(id).options.length;
  return Array.isArray(opts)&&opts.length===n&&new Set(opts).size===n&&opts.every(i=>Number.isInteger(i)&&i>=0&&i<n)&&(!Object.hasOwn(s.answers,id)||opts.includes(s.answers[id]));
 });
}
// Extend existing all-question sessions in place. Keep the original order and answer positions.
function extendSession(s){
 const missing=all.filter(id=>!s.order.includes(id));
 if(!missing.length)return;
 if(s.finished||s.order.every(id=>Object.hasOwn(s.answers,id)))s.pos=s.order.length;
 s.finished=false;
 for(const id of missing){
  s.order.push(id);
  s.options[id]=qBy(id).options.map((_,i)=>i);
 }
}
try{
 const z=JSON.parse(localStorage.getItem(key));
 if(z&&Object.hasOwn(names,z.active)&&['err','fav','solved'].every(k=>Array.isArray(z[k])&&z[k].every(id=>all.includes(id)))&&z.sessions){
  state=z;
  for(const m of Object.keys(state.sessions))if(!Object.hasOwn(names,m)||!validSession(state.sessions[m]))delete state.sessions[m];
  for(const m of ['seq','mix'])if(state.sessions[m])extendSession(state.sessions[m]);
  if(!state.sessions[state.active])state.active='seq';
 }
}catch(e){persistent=false}
if(!state.sessions.seq)state.sessions.seq=start('seq');
const session=()=>state.sessions[state.active],current=()=>session().order[session().pos],answered=(s,id)=>Object.hasOwn(s.answers,id);
const total=s=>s.order.filter(id=>answered(s,id)).length,score=s=>s.order.filter(id=>s.answers[id]===correct(id)).length;
const add=(list,id)=>{if(!list.includes(id))list.push(id)};
const del=(list,id)=>{let i=list.indexOf(id);if(i>=0)list.splice(i,1)};
function status(){
 $('offline').textContent=!persistent?'浏览器未允许保存进度，关闭后可能丢失':offline?'进度已存本机 · 可离线练习':'进度已存本机';
}
function save(){try{localStorage.setItem(key,JSON.stringify(state));persistent=true}catch{persistent=false}status()}
function notify(s){clearTimeout(timer);$('toast').textContent=s;$('toast').hidden=false;timer=setTimeout(()=>$('toast').hidden=true,1900)}
function paintCat(id,mood){
 const el=$(id);if(!el||!window.cat)return;
 const ctx=el.getContext('2d');ctx.clearRect(0,0,el.width,el.height);
 window.cat(ctx,el.width/2,el.height/2,el.width*.98,.24,mood);
}
function drawDiagram(id,el,animate){
 if(!el||!window.diagram1)return;
 let c=el.getContext('2d'),fn=judges.includes(id)?window.diagram4:[1,2,3,13,16,17,18,28,29,30,31,32,33,40].includes(id)?window.diagram1:[4,5,12,14,15,19,20,21,24,25,27,34,35,36].includes(id)?window.diagram2:window.diagram3;
 const startTime=performance.now(),ticket=++animId;
 cancelAnimationFrame(frame);
 function draw(now){
  if(ticket!==animId||!el.isConnected)return;
  const p=reduce||!animate?1:Math.min(1,(now-startTime)/2800);
  c.save();c.scale(el.width/1160,el.height/320);c.fillStyle='#111c35';c.fillRect(0,0,1160,320);c.translate(20,15);
  try{fn(c,id,Math.max(p,0)*6,Math.max(p,0))}catch{el.parentElement.hidden=true}finally{c.restore()}
  if(p<1)frame=requestAnimationFrame(draw);
 }
 draw(startTime);
}
function nav(){
 $('teacher').innerHTML=icon('bulb')+'<span>老师公开点名的易错题<b>只有这 3 道判断题</b></span><strong>'+(state.active==='teacher'?'练全部':'去练')+icon('arrow')+'</strong>';
 $('openModes').innerHTML=names[state.active]+icon('down');
 $('mistakes').innerHTML=icon('book')+'错题本 '+state.err.length;
 $('stars').innerHTML=icon('star')+'收藏 '+state.fav.length;
 $('help').innerHTML=icon('help')+'使用说明';
 $('prev').innerHTML=icon('prev')+'上一题';
 $('sheet').innerHTML=icon('grid')+'答题卡';
 let s=session(),last=s.pos===s.order.length-1,finish=last&&total(s)===s.order.length;
 $('next').innerHTML=(last?(finish?'看成绩':'未答题'):'下一题')+icon('next');
 $('prev').disabled=s.pos===0;
 document.querySelector('.bottom').hidden=s.finished;status();
}
function grid(s){
 return '<div class="numbers">'+s.order.map((id,i)=>{
 let v=!answered(s,id)?'未答':s.answers[id]===correct(id)?'答对':'答错';
 let fav=state.fav.includes(id);
 return '<button aria-label="第'+(i+1)+'题，'+v+(fav?'，已收藏':'')+'" data-pos="'+i+'" class="'+(v==='答对'?'right':v==='答错'?'wrong':'')+(i===s.pos&&!s.finished?' now':'')+'">'+(i+1)+(fav?icon('star'):'')+'</button>'
 }).join('')+'</div>';
}
function summary(s){
 const value=score(s),n=s.order.length,bad=n-value;
 board.innerHTML='<section class="card result"><canvas width="300" height="300" id="mascot" aria-hidden="true"></canvas><h2>'+ (bad===0?'全对！大橘加鸡腿':'这一轮完成了')+'</h2><div class="score">'+Math.round(value/n*100)+'%</div><p>'+names[state.active]+' · 答对 '+value+' 题，答错 '+bad+' 题</p><div class="row"><button class="light" data-act="again">'+icon('restart')+'再练一轮</button><button class="primary" data-act="'+(bad?'retry':'modes')+'">'+(bad?'重练错题 '+bad:'换个模式')+icon('next')+'</button></div><div class="subhead">点题号回看解析</div>'+grid(s)+'</section>';
 paintCat('mascot',bad?'happy':'eat');
}
function render(toTop=true){
 let s=session(),id=current(),q=qBy(id),given=answered(s,id),order=s.options[id],value=s.answers[id],goal=correct(id),ok=goal===value,fav=state.fav.includes(id);
 nav();
 if(s.finished){summary(s);if(toTop)window.scrollTo(0,0);return}
 const stat=total(s),good=score(s),n=s.order.length;
 let html='<section class="banner" aria-label="练习进度"><div class="band">本轮进度<i></i>已答 '+stat+' 题</div><div class="stats"><strong>'+num(s.pos+1)+'</strong> / '+num(n)+' <span>答对 '+good+'　答错 '+(stat-good)+'</span></div><div class="paws">✦</div><canvas id="mascot" width="264" height="264" aria-hidden="true"></canvas><div class="track" role="progressbar" aria-valuemin="0" aria-valuemax="'+n+'" aria-valuenow="'+stat+'" aria-label="已答题数"><i style="width:'+stat/n*100+'%"></i></div></section>';
 const judge=judges.includes(id);
 const tag=judge?'<span class="badge flagged">老师明确易错</span>判断题 · '+(judges.indexOf(id)+1)+'/3':'<span class="badge">'+q.topic+'</span>单选题'+(state.active!=='seq'?' · 原题 '+num(id):'');
 html+='<section class="card question'+(given?' done':'')+'"><div class="meta"><div>'+tag+'</div><button class="bookmark'+(fav?' yes':'')+'" aria-pressed="'+fav+'" data-act="fav">'+icon('star')+(fav?'已收藏':'收藏')+'</button></div><h2 id="prompt">'+q.question.replace(/(最不可能|错误的是|不属于|不能缓解|不是|并非|更宽松|一定|所有真实目标)/g,'<mark>$1</mark>')+'</h2><div class="answers'+(judge?' judge':'')+'" role="group" aria-labelledby="prompt">';
 order.forEach((a,i)=>{
  let hot=given&&(a===goal||a===value),style=hot?(a===goal?'good':'bad'):'';
  html+='<button class="opt '+style+'" data-answer="'+a+'" '+(given?'disabled':'')+'>'+(judge?'':'<span class="letter">'+ABC[i]+'</span>')+'<span>'+q.options[a]+'</span>'+(hot?icon(style==='good'?'check':'dismiss'):'')+'</button>';
 });
 html+='</div>';
 if(given){
  const right=ABC[order.indexOf(goal)];
  const verdict=judge?((ok?'答对了！':'你选了「'+q.options[value]+'」，')+'正确答案是「'+q.options[goal]+'」'):(ok?'答对了！选 '+right:'选了 '+ABC[order.indexOf(value)]+'，正确答案是 '+right);
  html+='<div class="feedback" id="feedback" role="status"><h3 class="'+(ok?'':'err')+'">'+icon(ok?'done':'error')+verdict+'</h3><p>'+q.explain+'</p>'+(q.extra?'<p>'+q.extra+'</p>':'')+'<div class="hint">'+icon('bulb')+'<b>'+q.hint+'</b></div><button class="picture" aria-label="放大图解并重播" data-act="zoom"><canvas id="diagram" width="1392" height="384"></canvas><small>'+icon('zoom')+'点开放大图解</small></button></div>';
 }
 board.innerHTML=html+'</section>';
 paintCat('mascot',!given?'think':ok?'eat':'guilty');
 if(given)drawDiagram(id,$('diagram'),true);
 if(toTop)window.scrollTo(0,0)
}
function choose(a){
 let s=session(),id=current();
 if(s.finished||answered(s,id)||!s.options[id].includes(a))return;
 s.answers[id]=a;
 if(a===correct(id)){del(state.err,id);add(state.solved,id)}else{add(state.err,id);del(state.solved,id)}
 save();render(false);
 const feed=$('feedback');
 if(feed&&feed.getBoundingClientRect().bottom>window.innerHeight-100){
  const dest=Math.min(feed.getBoundingClientRect().top-120,feed.getBoundingClientRect().bottom-window.innerHeight+108);
  if(dest>0)window.scrollBy({top:dest,behavior:reduce?'instant':'smooth'});
 }
}
function jump(i){
 let s=session();if(i<0||i>=s.order.length)return;
 s.pos=i;s.finished=false;save();dismiss();render()
}
function finish(){
 let s=session();if(total(s)!==s.order.length)return;
 s.finished=true;save();dismiss();render();
}
function next(){
 let s=session();if(s.finished)return;
 if(s.pos<s.order.length-1)return jump(s.pos+1);
 let i=s.order.findIndex(id=>!answered(s,id));
 if(i<0)return finish();
 if(i!==s.pos)jump(i);else notify('选一个答案就能看成绩了');
}
function dismiss(){if(modal.open)modal.close()}
function popup(title,content,zoom=false){
 modal.className=zoom?'zoomed':'';
 modal.innerHTML='<div class="dialog-header"><h2 id="dialogtitle">'+title+'</h2><button class="close" data-act="dismiss" aria-label="关闭">'+icon('dismiss')+'</button></div>'+content;
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
function activate(mode,reset=false,ids){
 const pool=ids||idsFor(mode),keep=state.sessions[mode];
 if(!pool.length){
  if(mode==='err')return popup('错题本','<p class="copy">现在没有待练错题。答错的题会自动收进来，重新答对后就移出。</p><button class="wide primary" data-act="modes">选个模式继续练</button>');
  if(mode==='fav')return popup('收藏夹','<p class="copy">点题目右上角的星星，就能把想再看的题放在这里。</p><button class="wide primary" data-act="dismiss">知道了</button>');
  return;
 }
 const dynamic=['fav','err'].includes(mode);
 if(reset||!keep||dynamic&&(keep.finished||keep.order.filter(id=>!answered(keep,id)).sort().join()!==pool.slice().sort().join())){
  state.sessions[mode]=start(mode,pool);
 }
 state.active=mode;save();dismiss();render()
}
function modes(){
 const option=(m,ico)=>'<button class="choice '+(state.active===m?'current':'')+'" data-mode="'+m+'">'+(ico?icon(ico):'')+names[m]+'<small>'+idsFor(m).length+'</small></button>';
 popup('切换练习','<div class="modegrid">'+option('seq','seq')+option('mix','mix')+option('err','book')+option('fav','star')+'</div><div class="subhead">老师公开点名的易错题只有这 3 道判断题</div><div class="list">'+option('teacher','bulb')+'</div><div class="subhead">按知识点练单选题</div><div class="list">'+topics.map((_,i)=>option('t'+i)).join('')+'</div><button class="restart" data-act="reset">'+icon('restart')+'重新开始当前练习</button><p class="muted">顺序、随机和专题进度分别保存。随机练习会打乱题序和单选题的选项。判断题和选项互相引用的题保留选项顺序。</p>');
}
function sheet(){
 const s=session(),n=total(s);
 popup('答题卡 · '+n+' / '+s.order.length,'<div class="legend"><i class="right"></i>答对 '+score(s)+'<i class="wrong"></i>答错 '+(n-score(s))+'<i class="blank"></i>未答 '+(s.order.length-n)+'</div>'+grid(s)+'<button class="wide primary" data-act="'+(n===s.order.length?'finish':'blank')+'">'+(n===s.order.length?'查看成绩':'继续未答题')+'</button><button class="restart" data-act="reset">'+icon('restart')+'重新开始本轮</button>')
}
function help(){
 popup('使用说明','<div class="copy"><b>40 道单选 · 3 道判断</b><p>老师公开点名的易错题只有这 3 道判断题。简答题和计算题可直接看答案，不计入刷题成绩。</p><div class="subhead">点选即判分</div><p>每题选完就能看解析、口诀和图解。点开图解可以左右滑动，也可以横屏看。</p><div class="subhead">错题和进度</div><p>答错自动加入错题本，重新答对就移出。点星标可长期收藏。切换右上角的模式可分专题练习。</p><div class="subhead">在手机上随时练</div><p>用 Safari 或 Chrome 打开本页，选择「添加到主屏幕」。页面下方显示「可离线练习」后，断网也能在同一浏览器刷题。</p><div class="subhead">本机记录</div><p>进度只保存在当前浏览器，不会传给其他人。换手机、换浏览器或清除网站数据后，记录不会同步。无痕浏览关闭后也可能丢失。</p></div><button class="wide primary" data-act="dismiss">接着练</button>')
}
function again(){
 const m=state.active;
 if((m==='err'||m==='fav')&&!idsFor(m).length)return activate(m,true,session().order);
 activate(m,true);
}
function act(a){
 const s=session(),id=current();
 switch(a){
 case 'modes':return modes();
 case 'dismiss':return dismiss();
 case 'again':return again();
 case 'retry':return activate('err',true,s.order.filter(i=>s.answers[i]!==correct(i)));
 case 'blank':return jump(s.order.findIndex(i=>!answered(s,i)));
 case 'finish':return finish();
 case 'reset':return popup('重新开始这一轮？','<p class="copy">将清空本轮答题进度，错题本和收藏会保留。其他模式的记录不受影响。</p><button class="wide primary" data-act="again">重新开始</button><button class="wide light" data-act="dismiss">取消</button>');
 case 'fav':{
  const was=state.fav.includes(id);(was?del:add)(state.fav,id);
  save();render(false);notify(was?'已取消收藏':'已放进收藏夹');break}
 case 'zoom':popup('原题 '+num(id)+' · 图解','<div id="zoom"><canvas id="full" width="2088" height="576"></canvas></div><p class="advice">左右滑动看全图，也可以横屏查看</p><button class="wide light" data-act="replay">'+icon('restart')+'重播图解</button><p class="copy" style="margin-top:14px">'+qBy(id).explain+'</p>',true);drawDiagram(id,$('full'),true);break;
 case 'replay':drawDiagram(id,$('full'),true);break;
 }
}
function actions(e){
 const b=e.target.closest('button');if(!b||b.disabled)return;
 let d=b.dataset;
 if(d.answer!=null)choose(+d.answer);
 else if(d.pos!=null)jump(+d.pos);
 else if(d.mode)activate(d.mode);
 else if(d.act)act(d.act);
}
board.addEventListener('click',actions);
modal.addEventListener('click',e=>{
 if(e.target===modal){const rect=modal.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dismiss()}
 else actions(e);
});
modal.addEventListener('close',()=>{if(modal.classList.contains('zoomed')&&$('diagram'))drawDiagram(current(),$('diagram'),false)});
$('teacher').onclick=()=>activate(state.active==='teacher'?'seq':'teacher');
$('openModes').onclick=modes;$('mistakes').onclick=()=>activate('err');$('stars').onclick=()=>activate('fav');$('help').onclick=help;$('prev').onclick=()=>jump(session().pos-1);$('next').onclick=next;$('sheet').onclick=sheet;
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||modal.open||session().finished)return;
 if(e.key==='ArrowLeft')jump(session().pos-1);
 else if(e.key==='ArrowRight')next();
 else if(/^[a-dA-D1-4]$/.test(e.key)){
 const i=Number(e.key)?+e.key-1:ABC.indexOf(e.key.toUpperCase());const choice=session().options[current()][i];if(choice!==undefined)choose(choice)
 }
});
window.addEventListener('pageshow',e=>{if(e.persisted)render(false)});
function openLink(){
 const mode=location.hash==='#teacher'?'teacher':location.hash==='#all'?'seq':null;
 if(!mode)return false;
 activate(mode);
 try{history.replaceState(null,'',location.pathname+location.search)}catch{}
 return true;
}
window.addEventListener('hashchange',openLink);
if(!openLink()){save();render()}
if('serviceWorker' in navigator&&location.protocol==='https:'){
 navigator.serviceWorker.register('./sw.js',{scope:'./'}).then(()=>navigator.serviceWorker.ready).then(reg=>{
  if(reg.scope===new URL('./',location.href).href){offline=true;status()}
 }).catch(()=>{});
}
})();
