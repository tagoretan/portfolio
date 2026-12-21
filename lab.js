const moves=[
  {cut:'catch',action:['反向拧板','Twist back'],result:['卡刃了','Caught an edge'],tip:['雪板还在横着滑，另一侧的板刃已经咬进雪里。板停了，人可没停。','The other edge dug in while the board was still sliding sideways. The board stopped. You didn’t.']},
  {cut:'save',action:['松刃收腿','Ease off'],result:['这一弯转过来了','Back on the board'],tip:['松一点刃，把腿收回来，重心就回到了板上。接下来又能顺着坡滑了。','Ease off the edge and draw your knees up. Your weight comes back over the board and you’re ready for the next turn.']},
  {cut:'slip',action:['继续压弯','Keep leaning'],result:['脱刃侧摔','Slipped out'],tip:['脚底下的板滑出去了，人直接坐到了雪上。头一回这么摔，游戏还会送你一枚「脱刃侧摔」的章。','The board slides out from under you. You land on your backside and earn a stamp the first time it happens.']}
 ];
function volley(hp,targets,damage){
 const hits=[];
 for(let j=0;j<hp.length&&hits.length<targets;j++)if(hp[j]>0){hp[j]-=damage;hits.push(j)}
 return hits;
}
function stats(build){
 const bonus=k=>build.filter(v=>v===k).length*2;
 return [4+bonus(0),1+bonus(1),1+bonus(2)];
}
const cases=[
 [['同一个弯，换个动作试试','Three ways through a turn'],['雪板正在往外滑。选个动作，转动模型看看人和板的位置，再看这趟滑成了什么样。','The board is starting to slip. Pick a move, rotate the rider to see where their weight is, then watch the run.']],
 [['给山寨运一趟粮','Getting supplies home'],['寨里的粮食只够吃四天。沿上游绕过去要走六天。搭座木桥，再看看粮车和敌军各要走多久。','You have four days of food. The upstream route takes six. Build a bridge and compare the travel times for the cart and the enemy.']],
 [['淘汰赛前还要加练吗？','One more hard session?'],['葡萄牙的主力刚踢满全场。选个热身强度，再挑一张牌，试试能不能在补时阶段进球。','Your starter just played 90 minutes for Portugal. Choose a training load, pick a card and try to score in stoppage time.']],
 [['给重甲加一点血','One more hit point'],['四个小兵在前，每人 2 点血，重甲跟在最后。弩塔从前往后打。拖动滑块给重甲调血量，看六种升级搭配里还有几种能守住。','Four scouts have 2 HP each. The tower hits the front first. Change the HP of the armored unit behind them and compare all six upgrade pairs.']]
];
let cleanup=()=>{};
function experiment(i){
 cleanup();cleanup=()=>{};
 const w=works[i],root=$('#experiment');
 root.innerHTML=`<div class="context">
  <div class="workname">${icon(w.art)} ${tx(w.title)}</div>
  <h3>${tx(cases[i][0])}</h3><p>${tx(cases[i][1])}</p>
  </div>
  <div id="field"></div>
  <div class="interact"><div id="controls"></div><div id="result" aria-live="polite"></div></div>`;
 if(i<2)exhibit(i);
 else if(i===2)draft();
 else balance();
}
function report(title,detail){
 const output=$('#result');
 output.innerHTML='<b>'+title+'</b><p>'+detail+'</p>';
 entrance(output,0,7);
}
function choices(labels,current,onPick){
 const pane=$('#controls');
 pane.replaceChildren(...labels.map((label,j)=>{
  const b=document.createElement('button');b.textContent=tx(label);
  b.setAttribute('aria-pressed',current===j);
  b.onclick=()=>{
   tone(360+j*72,565+j*80);
   $$('#controls button').forEach((c,k)=>c.setAttribute('aria-pressed',j===k));
   onPick(j);
  };
  return b;
 }));
}
function exhibit(i){
 const field=$('#field');let value=i?0:1,model=null,unsupported=false;
 const description=i?tr('梁山泊路线沙盘','Liangshan routes'):tr('滑雪全靠脸角色模型','Faceplant rider');
 field.innerHTML=`<div class="viewport" tabindex="0" role="group" aria-label="${description}">
  <div class="fallback"></div>
  <div class="viewBar"><span>${icon('turn')} ${tr('拖动旋转','Drag to rotate')}</span>
   <button aria-label="${tr('复位视角','Reset view')}" title="${tr('复位视角','Reset view')}">${icon('repeat')}</button>
  </div>
 </div>${i?'<div id="eta"></div>':'<video id="cut" muted playsinline controls hidden></video><button id="replay"></button>'}`;
 const host=$('.viewport'),fallback=$('.fallback'),clip=$('#cut'),replay=$('#replay');
 function syncVideo(open){
  const m=moves[value];host.hidden=open;clip.hidden=!open;
  replay.hidden=unsupported;
  replay.innerHTML=open?icon('cube')+tr('回到模型','3D model'):icon('play')+tr('看实机回放','Gameplay replay');
  if(!open){clip.pause();return}
  clip.poster=asset('media/turn.jpg');clip.src=asset('media/'+m.cut+'.mp4');clip.ariaLabel=tx(m.result);
  clip.play().catch(()=>{});entrance(clip,0,6);
 }
 function map(){
  const bend=value?'L128 136H350':'L126 51H356';
  const route='M76 122'+bend+'L422 122';
  fallback.innerHTML=`<svg viewBox="0 0 500 238" aria-label="${description}">
   <path d="M210 0Q255 84 201 238" stroke="#215875" stroke-width="92"/>
   <path d="M158 55H292${value?' M158 140H292':''}" stroke="#a97549" stroke-width="26" stroke-dasharray="9 2"/>
   <path d="${route}" stroke="#63f2ff" stroke-width="4"/>
   <path transform="translate(0,13)" d="${route}" stroke="#ff8169" stroke-width="4"/>
   <circle r="9" fill="#63f2ff"><animateMotion path="${route}" dur="${value?2:6}s" repeatCount="indefinite"/></circle>
   <circle r="9" transform="translate(0,13)" fill="#ff8169"><animateMotion path="${route}" dur="${value?3:7}s" repeatCount="indefinite"/></circle>
   <use href="#i-fort" width="46" height="46" x="402" y="80"/>
   </svg>`;
  if(motion.matches)fallback.querySelectorAll('animateMotion').forEach(n=>n.remove());
 }
 function change(j){
  value=j;model?.set(j);
  if(!i){
   const move=moves[j];report(tx(move.result),tx(move.tip));syncVideo(unsupported||!clip.hidden);
  }else{
   if(unsupported)map();
   $('#eta').innerHTML=`<span>${tr('粮车','Cart')}<b>${tr('第 '+(value?2:6)+' 日','Day '+(value?2:6))}</b></span><span>${tr('敌军','Army')}<b>${tr('第 '+(value?3:7)+' 日','Day '+(value?3:7))}</b></span>`;
   entrance($('#eta'),0,8);
   report(value?tr('粮车先到，隔天敌军就到了','Supplies arrive a day before the army'):tr('粮车第六天才到','The cart arrives on day six'),
    value?tr('木桥让粮车少走了四天，敌军也跟着抄了近路。粮食一入库，就得派人去守桥头了。','The bridge saves the cart four days. The enemy takes the shortcut too. As soon as the grain is in, you’ll need guards at the bridge.'):tr('粮车还在路上，寨里已经断粮了。试试在两岸之间架座木桥。','The food runs out while the cart is still on the road. Try building a bridge between the two banks.'))
  }
 }
 if(!i)replay.onclick=()=>syncVideo(clip.hidden);
 choices(i?[['绕行上游','Detour'],['架起木桥','Build bridge']]:moves.map(m=>m.action),value,change);change(value);
 host.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();model?.turn(e.key==='ArrowLeft'?-.35:.35);
 };
 $('.viewBar button').onclick=()=>model?.turn(0);
 const load=new IntersectionObserver(([e])=>{
  if(!e.isIntersecting||!field.isConnected)return;
  load.disconnect();
  try{model=window.mountExhibit?.(host,i,value,motion.matches)}catch(error){console.error(error)}
  if(model){fallback.remove();entrance(host,0,14);return}
  unsupported=true;$('.viewBar').hidden=true;host.removeAttribute('tabindex');
  if(i)map();else{
   syncVideo(true);clip.pause();
   $('.context p').textContent=tr('雪板正在侧滑。切换三个动作，对比这一弯的实机回放。','Change the move and compare the three gameplay replays.');
  }
 },{rootMargin:'180px'});
 load.observe(field);
 const pause=new IntersectionObserver(([e])=>{if(!e.isIntersecting)clip?.pause()});pause.observe(field);
 cleanup=()=>{load.disconnect();pause.disconnect();model?.dispose();clip?.pause()};
}
function draft(){
 const field=$('#field');
 const deck=[
  [['抢点','Poacher'],['射门 +1','Shot +1'],1],
  [['守住平局','Hold on'],['拖入点球','Penalties'],0],
  [['绝境替补','Super sub'],['伤停时 +3','Injury +3'],3],
  [['边路突破','Overlap'],['射门 +2','Shot +2'],2],
  [['最后一舞','Last dance'],['主力在场 +4','Fit starter +4'],4]
 ];
 let load=1,hurt=false,choice=-1;
 field.style.setProperty('--image','url('+asset('media/whistle.webp')+')');
 function resolve(){
  const power=choice<0||choice===2&&!hurt||choice===4&&hurt?0:deck[choice][2];
  const total=Number(!hurt)+power,won=total>=3;
  const state=hurt?tr('主力伤停','Injured'):tr('主力在场','Starter fit');
  $('#fitness').innerHTML=state+icon('repeat');
  $('#fitness').setAttribute('aria-pressed',hurt);
  $('#score').textContent=won?'POR   2 – 1   OPP':'POR   1 – 1   OPP';
  $$('.deal button').forEach(b=>b.setAttribute('aria-pressed',+b.value===choice));
  if(choice<0)report([tr('低负荷 · 三选一','Low load · Pick 1 of 3'),tr('三选一 · 至少一张稀有','3 cards · Rare or better'),tr('四选一 · 至少一张史诗','4 cards · Epic or better')][load],
   (load===2?tr('高强度也提高了受伤风险。','Higher load also raises injury risk. '):'')+tr('射门达到 3 就能绝杀。点一下主力状态，对比同一张牌的效果。','Reach 3 to score. Toggle fitness to compare the same card.'));
  else{
   const outcome=choice===1?tr('点球决胜','Penalties'):won?tr('补时绝杀','Late winner'):tr('被扑出，进入加时','Saved · Extra time');
   report(tx(deck[choice][0])+' · '+outcome,(choice===1?tr('你放弃了最后一攻。','You gave up the last shot. '):tr('射门 ','Shot ')+Number(!hurt)+' + '+power+' = '+total+tr('，绝杀需要 3 点。',' (3 to score). '))+
    tr('点一下主力状态，看看换人以后这张牌还有没有用。','Toggle the starter’s fitness to see what the same card does after a substitution.'));
  }
 }
 function deal(j){
  load=j;choice=-1;hurt=j===2;
  field.innerHTML=`<div class="scoreline"><b id="score"></b><button id="fitness" title="${tr('切换主力状态','Toggle fitness')}"></button></div><div class="deal"></div><small>${tr('模拟补时 · 点选一张牌','Stoppage time · Pick one card')}</small>`;
  $('#fitness').onclick=()=>{hurt=!hurt;resolve();entrance($('#score'))};
  [[0,1,2],[0,1,3],[0,2,3,4]][j].forEach((n,index)=>{
   const [name,buff]=deck[n],b=document.createElement('button');
   b.value=n;b.className=n===4?'epic':n===3?'rare':'';
   b.innerHTML=`<small>${n===4?tr('史诗','Epic'):n===3?tr('稀有','Rare'):tr('普通','Common')}</small>${icon('whistle')}<b>${tx(name)}</b><span>${tx(buff)}</span>`;
   b.onclick=()=>{choice=n;resolve();tone(471,662);entrance($('#score'))};
   $('.deal').append(b);
   if(!motion.matches)b.animate([{transform:'translateY(40px) rotateY(-90deg)',opacity:0},{transform:'none',opacity:1}],{duration:540,delay:index*78,fill:'backwards',easing:ease});
  });
  resolve();
 }
 choices([['轻量热身','Light'],['标准热身','Standard'],['高强度','Elite']],load,deal);deal(load);
}
function balance(){
 const field=$('#field');
 const lab=tr('重甲生命','Armored HP');
 const tiers=[tr('轮次','Rounds'),tr('目标','Targets'),tr('伤害','Damage')];
 $('#controls').innerHTML=`<label>${lab} <input type="range" min="1" max="12" value="5"><output>5</output></label>`;
 field.innerHTML=`<div class="metrics"><b></b><span>${tr('守住城门','Winning builds')}</span></div><div class="pairs"></div><small>${tr('初始 4 轮，每轮攻击 1 个目标，伤害 1。每次升级给所选属性加 2。','4 rounds, 1 target, 1 damage. Each upgrade adds 2 to one stat.')}</small>`;
 const builds=[];
 for(let i=0;i<3;i++)for(let j=i;j<3;j++){
  const el=document.createElement('div');
  el.innerHTML='<span>'+tiers[i]+' + '+tiers[j]+'</span><i></i><b></b>';
  $('.pairs').append(el);builds.push({el,params:stats([i,j])});
 }
 const slider=$('#controls input');
 function update(){
  const armor=+slider.value;$('output').textContent=armor;
  let count=0;
  for(const {el,params:[rounds,targets,damage]} of builds){
   const hp=[2,2,2,2,armor];
   for(let r=0;r<rounds;r++)volley(hp,targets,damage);
   const left=hp.reduce((a,b)=>a+Math.max(0,b),0);
   count+=+(left===0);el.classList.toggle('clear',left===0);
   el.querySelector('i').style.setProperty('--hit',(1-left/(8+armor))*100+'%');
   el.querySelector('b').textContent=left?tr('剩余 ','Left ')+left:tr('守住','Clear');
  }
  $('.metrics b').textContent=count+' / 6';
  const insight=count===0?tr('六种搭配都漏怪了。把血量调到 9 试试，看看哪一组能刚好打掉最后一点血。','All six builds leak enemies. Try 9 HP and see which pair lands the last hit.'):
   count===1?tr('只剩「目标 + 伤害」能过关了。第一手要是选了加轮次，第二手怎么选都救不回来。','Only targets plus damage works. If you took extra rounds first, no second pick can save you.'):
   count===2?tr('把血量调回 4，原来差一点打不死重甲的两组，现在也能过关了。','Drop the armor to 4 HP. The two builds that fell just short can now finish the job.'):
   tr('试试调到 5 点血。还是这批小兵，还是这座弩塔，能过关的搭配就只剩一半了。','Try 5 HP. Same scouts, same tower, half as many winning builds.');
  report(tr(count+' 种组合能守住',count+' winning '+(count===1?'pair':'pairs')),insight);
 }
 slider.oninput=update;update();
}
(()=>{
 const canvas=$('#weather'),g=canvas.getContext('2d');
 const seeds=Array.from({length:74},()=>[Math.random(),Math.random(),Math.random()]);
 let raf=0,last=0,visible=false;
 function draw(t){
  raf=requestAnimationFrame(draw);
  if(t-last<33)return;last=t;
  const w=canvas.width,h=canvas.height;
  g.clearRect(0,0,w,h);
  g.fillStyle=['#fff','#ffe3a2','#77ffdc','#ffa042'][active];
  for(const [x,y,r] of seeds){
   const u=(x*w+t*(.01+r*.022)+w)%w, v=(y*h+t*(.012+r*.027))%h;
   g.globalAlpha=(.2+r*.6)*Math.sin(Math.PI*v/h);
   g.beginPath();g.arc(w-u,active===0?v:h-v,active===0 ? .65+r*1.9 : 1+r,0,2*Math.PI);g.fill();
  }
 }
 function sync(){
  cancelAnimationFrame(raf);
  if(visible&&!motion.matches&&!document.hidden&&cinema.hidden)raf=requestAnimationFrame(draw);
  else g.clearRect(0,0,canvas.width,canvas.height);
 }
 new ResizeObserver(()=>{canvas.width=canvas.clientWidth;canvas.height=canvas.clientHeight}).observe(canvas);
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(canvas);
 new MutationObserver(sync).observe(cinema,{attributes:true,attributeFilter:['hidden']});
 motion.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
})();
