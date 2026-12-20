// Self-contained short challenges. Only the snow results use actual recorded play.
function challenge(i){
 if(i!==active)select(i,false);
 setQuery('game',works[i].art);
 const title='LEVEL '+number(i)+'   /   '+tx(works[i].title)+'   ·   '+tr('站内挑战','Mini challenge');
 display('challenge',title,`<article class="experiment">
   <h2></h2><p id="brief"></p><div id="field"></div><div id="controls"></div>
   <div id="result" aria-live="polite"></div><div id="sources" class="actions"></div>
 </article>`);
 actions($('#sources'),i,'challenge');
 tone(392,523);
 [snow,fort,cup,tower][i]();
}
function brief(title,description){
 $('.experiment h2').textContent=title;$('#brief').textContent=description;
}
function choice(label,help,fn){
 const b=document.createElement('button');b.className='choice';
 b.innerHTML='<strong>'+label+'</strong>'+(help?'<small>'+help+'</small>':'');
 b.onclick=fn;return b;
}
function finish(i,summary,reason,retry=()=>challenge(i)){
 const fresh=stamp(i,summary),n=Object.keys(records).length;
 const next=[1,2,3,4].map(d=>(i+d)%4).find(k=>!records[works[k].art]);
 const out=$('#result');
 out.innerHTML=`<div class="verdict"><div class="seal earned">${icon(works[i].art)}</div><div>
  <b>${tx(summary)}</b><p>${reason}</p>
  <button class="log">${icon('stamp')}${fresh?tr('获得印章','Stamped'):tr('已记录','Recorded')} · ${tx(chapters[i].stamp)}　${n}/4 ${icon('next')}</button>
 </div></div><div class="actions"></div>`;
 out.querySelector('.log').onclick=()=>journal(true);
 out.lastElementChild.append(button('repeat',tr('再试一次','Try again'),retry,'ink'),
  next==null?button('stamp',tr('查看四关记录','See your run'),()=>journal(true),'hot'):
   button('go',tr('下一关 · ','Next · ')+tx(works[next].title),()=>challenge(next),'hot'));
 if(n===4)out.lastElementChild.append(bonusButton());
 if(out.getBoundingClientRect().bottom>stage.getBoundingClientRect().bottom)
  stage.scrollTo({top:stage.scrollTop+out.getBoundingClientRect().bottom-stage.getBoundingClientRect().bottom+12,behavior:motion.matches?'instant':'smooth'});
}

function snow(){
 const moves=[
  {cut:'catch',action:['反向拧板','Twist back'],result:['反向拧板 · 卡刃翻车','Twisted back · Edge caught'],tip:['板还在横滑，另一侧板刃先咬住了雪。板停了，人还在往前。下一趟，晚一点换刃。','The other edge bit into the snow before the board finished sliding. Your board stopped but you didn’t. Wait a beat next time.']},
  {cut:'save',action:['松刃收腿','Ease off'],result:['松刃收腿 · 极限救回','Released · Turn saved'],tip:['在失控前短暂松刃，重心回到了板上。我把这个瞬间单独做成反馈，让玩家知道这一弯是自己救回来的。','Easing off let you get back over the board. A recovery cue singles out the instant you saved the turn.']},
  {cut:'slip',action:['继续压弯','Keep leaning'],result:['继续压弯 · 脱刃侧摔','Kept leaning · Slipped'],tip:['这一弯压得太久，雪板越滑越远。下次早点卸力。原版里第一次这样摔，还能给摔法图鉴添一枚章。','You held the turn too long. Release sooner next time. In the full game a new kind of wipeout also adds a stamp.']}
 ];
 let loop=0,position=0,running=false,manual=motion.matches;
 const field=$('#field'),controls=$('#controls');
 field.innerHTML='<video muted playsinline preload="none" poster="'+asset('media/turn.jpg')+'" aria-label="'+tr('北脊雪道实机回放','North Ridge gameplay replay')+'"></video>';
 const clip=field.firstElementChild;
 function play(k){
  running=false;cancelAnimationFrame(loop);
  const move=moves[k];clip.controls=true;clip.loop=false;
  clip.src=asset('media/'+move.cut+'.mp4');clip.play().catch(()=>{});
  controls.replaceChildren(...moves.map((m,j)=>{
   const b=choice(tx(m.action),'',()=>play(j));b.setAttribute('aria-pressed',j===k);return b;
  }));
  brief(tr('北脊雪道 · 实机回放','North Ridge · Gameplay'),tr('换一个动作，比较同一道弯的三种结果。','Compare three moves on the same turn.'));
  finish(0,move.result,tx(move.tip));
 }
 function start(){
  if(manual){
   brief(tr('这一弯，怎么救？','Can you save the turn?'),tr('雪板开始向外滑。选一个动作，看对应的实机回放。','Your board is sliding out. Choose a move to see the replay.'));
   controls.replaceChildren(...moves.map((m,j)=>choice(tx(m.action),'',()=>play(j))));
   return;
  }
  brief(tr('这一弯，怎么救？','Can you save the turn?'),tr('在白线进入黄色区域时按下「救场」或空格。早了会反拧卡刃，晚了会压弯侧摔。','Press Save or Space when the white line reaches yellow. Too early catches an edge. Too late, you slide out.'));
  controls.innerHTML='<div class="meter"><i></i><b></b></div>';
  const cursor=$('.meter b');
  const save=button('pad',tr('救场','Save'),stop,'hot');
  controls.append(save,button('play',tr('直接选动作','Pick a move'),()=>{manual=true;running=false;cancelAnimationFrame(loop);start()},'ink'));
  save.focus({preventScroll:true});const at=performance.now();running=true;
  function frame(t){
   position=1-Math.abs(((t-at)/1550)%2-1);
   cursor.style.left=(position*100)+'%';
   loop=requestAnimationFrame(frame);
  }
  frame(at);
 }
 function stop(){if(running)play(position<.48?0:position<=.7?1:2)}
 function key(e){
  if(e.code==='Space'&&running&&e.target.tagName!=='VIDEO'&&(!e.target.closest('button')||e.target.closest('.hot'))){
   e.preventDefault();if(!e.repeat)stop();
  }
 }
 cleanUp=()=>{cancelAnimationFrame(loop);document.removeEventListener('keydown',key);clip.pause()};
 document.addEventListener('keydown',key);start();
}

function fort(){
 brief(tr('粮车要过河，桥修不修？','Build the shortcut?'),tr('粮车得在第 5 日前进寨。敌军也会抄近路，你只能守一处渡口。先改路、布防，再推演。','Get supplies home before day 5. The enemy takes shortcuts too. Change the crossing, post one guard and run the test.'));
 const field=$('#field'),controls=$('#controls');
 let bridge=false,west=false;
 function draw(){
  const grain=bridge?2:6,army=bridge?3:7;
  const pass=bridge===west;
  const outcome=!pass?['山门失守','Gate breached']:grain>=5?['守住了，粮断了','Safe but hungry']:['人粮俱安','Supplies secured'];
  const path=(east)=>bridge?(east?'M75 185L162 133L370 133L466 119':'M75 60L162 113L370 113L466 119'):
   (east?'M75 185L176 185L213 61L347 61L394 111L466 119':'M75 60L204 40L356 40L400 94L466 119');
  const fed=tr('粮车','Cart'),enemy=tr('敌军','Army'),guard=tr('守','G');
  field.innerHTML=`<svg class="map" viewBox="0 0 550 240" role="img" aria-label="${tr('蓝线为粮车路线，红线为敌军路线','Blue cart route. Red army route.')}">
   <rect width="550" height="240" fill="#e8dcb9" stroke="none"/>
   <path d="M236 -4Q273 42 230 140T259 245H331Q282 186 326 97T321 -4" fill="#87bec1"/>
   <g stroke="#fff" stroke-width="2" opacity=".7"><path d="M268 79h25m-32 89h14m-5 25h20M253 15h22"/></g>
   <path d="M202 51H369" stroke="#a3845b" stroke-width="24" stroke-dasharray="6 2"/>
   <path d="M200 123H350" stroke="#936840" stroke-width="26" stroke-dasharray="7 2" opacity="${bridge?1:0}"/>
   <g fill="#254137" font-size="17" font-weight="700" stroke="none" text-anchor="middle">
    <text x="194" y="23">${tr('北渡','North')}</text>
    <text x="164" y="101">${tr('西洲','West')}</text>
    <text x="472" y="165">${tr('梁山泊','Fort')}</text>
    <text x="75" y="36" fill="#ae341b">${enemy}</text><text x="75" y="219" fill="#14589a">${fed}</text>
   </g>
   <g stroke-width="4" stroke-dasharray="9 7" class="route"><path d="${path(true)}" stroke="#116fbd"/><path d="${path(false)}" stroke="#c03b22"/></g>
   <path stroke="#13253c" fill="#fcf0d5" stroke-width="4" d="M441 136h62V94h-12v9h-12v-9h-14v9h-12v-9h-12Z"/>
   <g transform="translate(${west?'365 124':'371 50'})"><circle r="19" fill="#177256" stroke="#fff" stroke-width="3"/><text text-anchor="middle" y="6" stroke="none" fill="white" font-size="17" font-weight="700">${guard}</text></g>
   <circle class="unit" cx="75" cy="185" fill="#116fbd" r="9"/><circle class="unit" cx="75" cy="60" fill="#c03b22" r="9"/>
   </svg><div class="status"><b>${fed} · ${tr('第 '+grain+' 日','Day '+grain)}</b><b>${enemy} · ${tr('第 '+army+' 日','Day '+army)}</b></div>`;
  controls.replaceChildren(
   choice(bridge?tr('拆掉西桥','Remove bridge'):tr('搭建西桥','Build bridge'),bridge?tr('已通车','Open'):tr('未通车','Closed'),()=>{bridge=!bridge;tone(392);draw()}),
   choice(west?tr('调往北渡','Guard north'):tr('调往西桥','Guard west'),west?tr('当前守西桥','At west'):tr('当前守北渡','At north'),()=>{west=!west;tone(440);draw()}),
   button('flag',tr('开始试防','Simulate'),()=>{
    controls.querySelectorAll('button').forEach(b=>b.disabled=true);
    const duration=motion.matches?0:1550;
    $$('.unit').forEach((u,j)=>{
     u.setAttribute('cx','0');u.setAttribute('cy','0');
     u.style.offsetPath='path("'+path(j===0)+'")';
     const end=j&&pass?(bridge?'74%':'64%'):'100%';
     u.animate([{offsetDistance:'0%'},{offsetDistance:end}],{duration:duration*(j?1:.78),fill:'forwards',easing:'ease-in-out'});
    });
    const timer=setTimeout(()=>{
     const report=(bridge?'搭桥':'绕行')+' · '+(west?'守西桥':'守北渡')+' · '+outcome[0];
     const summary=[report,(bridge?'Bridge':'Detour')+' · '+(west?'West':'North')+' · '+outcome[1]];
     const reason=!pass?tr('敌军绕开了守军。路变了，防线也得跟着动。','The enemy bypassed your guard. Rethink the defense after changing a route.'):
      grain>=5?tr('守住了北渡，但粮车绕到第六天才到。试试给粮车修桥，再把守军移到桥头。','You held the ford, but the cart took six days. Build the bridge and cover it.'):
      tr('第二天粮车入寨，第三天敌军撞上守军。给粮车省下的四天，敌军也省下了。','The cart arrived on day two. The guard stopped the enemy on day three. Both sides saved four days.');
     controls.replaceChildren();finish(1,summary,reason,()=>{$('#result').replaceChildren();draw()});
    },duration);
    cleanUp=()=>clearTimeout(timer);
   },'hot'));
 }
 draw();
}

function cup(){
 const field=$('#field'),controls=$('#controls');
 brief(tr('葡萄牙的另一个夏天','Another summer for Portugal'),tr('淘汰赛前，热身越狠，黑箱里的选择越多。主力刚踢满全场，你要他继续练吗？','The knockout round is next. A harder warm-up means better cards. Your starter just played 90 minutes. Push him?'));
 const plans=[
  [['轻量热身','Light'],['三选一 · 低负荷','3 cards · Low load']],
  [['标准热身','Standard'],['三选一 · 保底稀有','3 · Rare or better']],
  [['高强度热身','Elite'],['四选一 · 保底史诗','4 · Epic or better']]
 ];
 const cards=[
  [['抢点','Poacher'],['射门 +1','Shot +1'],1],
  [['守住平局','Hold the line'],['拖入点球','Force penalties'],0],
  [['绝境替补','Super sub'],['主力受伤时 +3','+3 if injured'],3],
  [['边路突破','Overlap'],['射门 +2','Shot +2'],2],
  [['最后一舞','Last dance'],['主力在场时 +4','+4 with starter'],4]
 ];
 const board=(line,score)=>{field.innerHTML='<div class="match" style="background-image:linear-gradient(90deg,#031626d9,#0820308a),url('+asset('media/whistle.webp')+')"><small>PORTUGAL　/　'+tr('平行赛程','ALTERNATE RUN')+'</small><b>'+score+'</b><span>'+line+'</span></div>'};
 board(tr('更衣室 · 开球前','Locker room · Pre-match'),'POR　–　OPP');
 function draft(plan){
  tone(523,622);
  const hurt=plan===2,baseline=hurt?0:1;
  const roster=hurt?tr('主力拉伤，替补上场','Starter injured, sub on'):tr('主力留在场上','Starter on the pitch');
  brief(tr('伤停补时，最后一个机会','Stoppage time. One chance left.'),roster+tr('。当前射门 '+baseline+'，达到 3 就能绝杀。选一张黑箱卡。',' · Shot '+baseline+'. Reach 3 to score. Pick one card.'));
  board(tx(plans[plan][0])+'  /  '+roster,'POR　1 : 1　OPP');
  const options=[[0,1,2],[0,1,3],[0,2,3,4]][plan];
  controls.replaceChildren(...options.map(k=>{
   const c=cards[k];
   return choice(tx(c[0]),(k===4?tr('史诗 · ','Epic · '):k===3?tr('稀有 · ','Rare · '):'')+tx(c[1]),()=>{
    const value=k===2&&!hurt||k===4&&hurt?0:c[2];
    const win=baseline+value>=3;
    const title=win?['补时绝杀','Late winner']:k===1?['进入点球大战','Penalty shootout']:['射门被扑，进入加时','Saved · Extra time'];
    board(tx(c[0]),win?'POR　2 : 1　OPP':'POR　1 : 1　OPP');
    const recap=[0,1].map(j=>[plans[plan][0][j],c[0][j],title[j]].join(' · '));
    const advice=k===1?tr('你放弃了最后一攻，留下点球决胜的机会。','You traded the last attack for a shootout.'):
     tr('射门 '+baseline+' + '+value+'。','Shot '+baseline+' + '+value+'. ')+(hurt?tr('高强度多给一张牌，但主力受伤后，史诗牌也可能没有替补牌好用。','An extra pick cost you a starter. Even an epic can lose out to a sub.'):tr('这次主力保持健康。换一种热身强度，会改写可选的牌。','Your starter stayed fit. A different load would change your hand.'));
    brief(tx(title),roster+' · '+tx(plans[plan][0]));
    controls.replaceChildren();finish(2,recap,advice);
   });
  }));
 }
 controls.replaceChildren(...plans.map(([name,help],i)=>choice(tx(name),tx(help),()=>draft(i))));
 $('#sources').before(Object.assign(document.createElement('p'),{className:'footnote',textContent:tr('这是为主页写的固定情境，卡牌和数值经过简化。原版中高强度热身有概率受伤。','Scripted sample with simplified cards and stats. Injury in the full game is a risk, not a certainty.')}));
}

const upgrades=[
  [['连射','Volley'],['多射 2 轮','2 more volleys']],
  [['分裂','Split'],['每轮多打 2 人','2 more targets']],
  [['重弩','Heavy'],['每箭伤害 +2','+2 per hit']]
 ];
 let build=[];
// The bonus editor and the challenge run the exact same combat rule.
function volley(hp,targets,damage){
 const hits=[];
 for(let j=0;j<hp.length&&hits.length<targets;j++)if(hp[j]>0){hp[j]-=damage;hits.push(j)}
 return hits;
}
function stats(build){
 const bonus=k=>build.filter(v=>v===k).length*2;
 return [4+bonus(0),1+bonus(1),1+bonus(2)];
}
function tower(){
 const field=$('#field'),controls=$('#controls');
 brief(tr('城门前的两次升级','Two upgrades at the gate'),tr('前排四个小兵各有 2 点生命，后方重甲有 9 点。弩塔每轮优先打前排。选两次升级，可以叠加。','Four scouts have 2 HP each. The armored unit behind has 9. The tower targets the front first. Pick two upgrades. Stacking is allowed.'));
 const hp=[2,2,2,2,9];
 let rounds=4,targets=1,damage=1;
 function draw(fired=0,hit=[]){
  field.innerHTML=`<svg class="map siege" viewBox="0 0 550 174" role="img" aria-label="${tr('弩塔守城','Tower defense')}">
   <path d="M0 100H550" stroke="#baa681" opacity=".45" stroke-width="65"/>
   <path d="M0 61H550M0 139H550" stroke="#b19e77" stroke-width="2" stroke-dasharray="9 8"/>
   <path d="M19 134 26 82 16 74V51h15v10h12V51h15v10h12V51h15v23L75 82l7 52Z" stroke="#f2ba4e" fill="#15283c" stroke-width="4"/>
   <path d="M51 82v23" stroke="#ffc554" stroke-width="9"/>
   ${hp.map((health,j)=>{
    if(health<=0&&!hit.includes(j))return '';
    const x=149+86*j;
    return `<g transform="translate(${x} 99)">
     ${hit.includes(j)?'<path d="M'+(64-x)+' -9L0 0" class="bolt" stroke="#ffdf79" stroke-width="4"/>':''}
     <circle r="${j===4?31:23}" fill="${health<=0?'#334055':j===4?'#9c3033':'#c55e28'}" stroke="#ffdf9c" stroke-width="2"/>
     <text text-anchor="middle" y="7" stroke="none" fill="#fff" font-size="22" font-weight="800">${Math.max(0,health)}</text></g>`;
   }).join('')}
   <text x="20" y="29" stroke="none" fill="white" font-size="17" font-weight="700">${tr('第 ','Round ')+fired+' / '+rounds+tr(' 轮','')}　·　${tr('打 ','Targets ')+targets+tr(' 人','')}　·　${tr('伤害 ','Damage ')+damage}</text>
   </svg><div class="status"><b>${[0,1].map(i=>build[i]===undefined?tr('待升级','Open slot'):tx(upgrades[build[i]][0])).join('　+　')}</b></div>`;
 }
 function fire(){
  let fired=0,timer;
  cleanUp=()=>clearTimeout(timer);
  function shoot(){
   const hit=volley(hp,targets,damage);
   draw(++fired,hit);tone(247+fired*24);
   const alive=hp.filter(v=>v>0).length;
   if(fired<rounds&&alive){timer=setTimeout(shoot,motion.matches?0:450);return}
   const title=alive?['漏过 '+alive+' 人',alive+' through']:['全数拦截','Gate held'];
   const summary=[0,1].map(j=>build.map(k=>upgrades[k][0][j]).join(' + ')+' · '+title[j]);
   const lesson=!alive?tr('分裂让弩箭越过前排，重弩让每一箭更疼。两个升级解决了不同的问题。','Split reaches beyond the front line and Heavy makes each hit count. They solve different problems.'):
    targets===1?tr('单体伤害再高，每轮也只能打一个目标。试试分裂，让箭越过前排。','Excess damage is wasted on a single scout. Try Split to reach past the front line.'):
    tr('小兵清掉了，重甲还在。用重弩提高每次命中的伤害。','The scouts are gone but the armor held. Heavy adds damage per hit.');
   timer=setTimeout(()=>{draw(fired);finish(3,summary,lesson)},motion.matches?0:350);
  }
  shoot();
 }
 function choose(k){
  build.push(k);tone(392+build.length*64);
  [rounds,targets,damage]=stats(build);draw();
  if(build.length===2){controls.replaceChildren();fire()}
 }
 controls.replaceChildren(...upgrades.map(([name,help],k)=>choice(tx(name),tx(help),()=>choose(k))));
 draw();
}

if(location.hash==='#lab')challenge(0);
addEventListener('hashchange',()=>{if(location.hash==='#lab'&&!viewer.open)challenge(0)});

// Scene particles pause when the cover is off screen or a dialog is active.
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
  if(visible&&!motion.matches&&!document.hidden&&!viewer.open)raf=requestAnimationFrame(draw);
  else g.clearRect(0,0,canvas.width,canvas.height);
 }
 new ResizeObserver(()=>{canvas.width=canvas.clientWidth;canvas.height=canvas.clientHeight}).observe(canvas);
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(canvas);
 new MutationObserver(sync).observe(viewer,{attributes:true,attributeFilter:['open']});
 motion.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
})();

function bonusButton(){
 return button('pad',tr('隐藏关 · 换你当策划','Bonus · Balance the wave'),balance,'bonus');
}
function balance(){
 display('journal',tr('隐藏关  /  火力全开 · 数值实验','Bonus  /  Full Barrage · Balance lab'),
  `<article><div class="kicker"><b>EXTRA</b> 04 / 04</div>
  <h2>${tr('给新手留几种解法？','How many builds should win?')}</h2>
  <p>${tr('刚才的塔防有六种升级组合。假设这是教学关，你想让恰好两种能守住城门。只能改重甲的生命值，试着找到临界点。','There are six upgrade pairs. Tune this tutorial so exactly two can hold the gate. You can change only the armored unit’s HP.')}</p>
  <label class="slider">${tr('重甲生命','Armor HP')} <input type="range" min="1" max="12" step="1" value="9"><output></output></label>
  <div id="builds"></div><p id="analysis" aria-live="polite"></p>
  <div class="actions"></div></article>`);
 const slider=$('.slider input');
 function preview(){
  let count=0;
  $('output').textContent=slider.value;
  $('#builds').replaceChildren();
  for(let i=0;i<3;i++)for(let j=i;j<3;j++){
   const hp=[2,2,2,2,Number(slider.value)], [rounds,targets,damage]=stats([i,j]);
   for(let r=0;r<rounds;r++)volley(hp,targets,damage);
   const win=hp.every(v=>v<=0),row=document.createElement('div');
   row.innerHTML=tx(upgrades[i][0])+' + '+tx(upgrades[j][0])+'<b>'+icon(win?'check':'x')+(win?tr('守住','Held'):tr('失守','Lost'))+'</b>';
   if(win){count++;row.className='win'}
   $('#builds').append(row);
  }
  $('#analysis').textContent=count+' / 6 '+tr('种组合守住了城门。','builds held. ')+(count===2?
   tr('血量从 4 调到 5，「双分裂」和「连射 + 分裂」就同时失效了。只差 1 点血，通关的解法就少了一半。','At 5 HP, both double Split and Volley + Split fail. One point of HP cuts the winning builds in half.'):
   count>2?tr('重甲倒得太快，试着让它多扛一箭。','The armor falls too quickly. Make it tougher.'):tr('有些组合来不及打穿重甲。降低生命值，再看哪些组合先过关。','Some builds run out of time. Lower HP and see which one survives first.'));
  if(count===2)tone(523,659,784);
 }
 slider.oninput=preview;preview();
 $('#stage .actions').append(button('repeat',tr('恢复原值','Reset'),()=>{slider.value=9;preview()},'ink'),button('stamp',tr('回到印章册','My stamps'),()=>journal(true),'plain'));
}
