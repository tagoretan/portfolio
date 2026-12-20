const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
let en=false,active=0;
const tr=(cn,us)=>en?us:cn, tx=p=>p[en?1:0], icon=k=>'<svg aria-hidden="true"><use href="#i-'+k+'"/></svg>';
const asset=key=>key;

const tdLink='https://www.bilibili.com/video/BV1aJNhzBE6q/';
const works=[
 {title:['滑雪全靠脸','Faceplant'], art:'snow', category:['3D 单板滑雪 / 个人开发 / 键盘与触屏','3D snowboarding / Solo / Keyboard & touch'],
  pitch:['我很爱滑雪，虽然滑得不怎么样。做完前叉韧带手术，这个雪季上不了山，我就给自己做了一条雪道。','I love snowboarding, even if I’m not very good at it. After ACL surgery kept me off the mountain for a season, I built a slope of my own.'],
  feeling:['我最想还原的是快要摔倒的那一秒。板刃开始打滑，心里一紧，接着竟然把这个弯救回来了。','I wanted that split second when the edge slips, your stomach drops, and somehow you pull out of the turn.'],
  craft:['我把十种摔法做成图鉴，用慢动作回放帮玩家找原因。再把最容易摔的坑拆成一段练习，让按早了、按晚了和没按的人得到不同的提示。','I turned ten wipeouts into collectibles, added slow-motion replays, and isolated the hardest dip in a drill with separate hints for early, late and missed inputs.'],
  play:'https://tagoretan.github.io/faceplant/',video:'faceplant.mp4',poster:'media/trailer.jpg',hover:'glide.mp4',
  note:['摔倒之后，为什么还想再滑一趟？','Why take another run after a wipeout?'],
  parts:[['我给自己定了三个目标。新手摔倒会觉得好笑，熟手能在失控前救回来，高手能把一道弯滑得漂亮。所以我把摔倒也做成了进度。第一次被追尾、飞出雪道或撞上学员，都会留下一枚印章。','I wanted beginners to laugh at a fall, regulars to enjoy a last-second save, and experts to chase the perfect carve. So a fall can be progress too. Each new kind of wipeout leaves a stamp.'],'media/stamps.jpg',
  ['第一个坑就能暴露一个问题。按早了和完全没按，看起来都像是同一次摔倒。玩家看得出自己摔了，却不知道下次要改什么。','An early tuck and a missed tuck can look like the same mistake. You could tell you’d fallen, but not what to change.'],'media/carve.jpg',
  ['我把吸震单独拆出来练。先慢速，再原速。按早、按晚、按住太久和没按各有一条提示，失败后可以只重练这一小段。想看完整动作，滑行时按 V 就能回放最近一次摔倒。','I isolated the dip in a drill, first slow, then at full speed. Early, late, held and missed inputs each get a different hint. You can retry just that section, or press V during a run to replay the last fall.']]},
 {title:['梁山泊','Liangshan'],art:'fort',category:['3D 策略战棋 / 个人开发 / 电脑端','3D tactics / Solo / Desktop'],
  pitch:['我一直喜欢《水浒传》。三国题材的游戏随手就能数出一串，水浒却少得多。要是梁山由我来建呢？','I’ve always loved Water Margin. Games explore the Three Kingdoms so often, but what if I could build the outlaws’ stronghold at Liangshan myself?'],
  feeling:['我想让玩家为自己修的一座桥捏把汗。昨天还在为粮车抄了近路而得意，今天就在桥头看见了敌军。','I wanted the pride of finding a shortcut for your carts to turn to dread when enemy banners appear on the same bridge.'],
  craft:['我把山寨试建和试防接在一起。搭桥或设渡后，敌军会重新选路。玩家拿草图的副本打一仗，战后回去改图，正式战役存档不受影响。','I linked the map builder to a defense test. A new crossing changes enemy routes. Test a copy, then revise the draft without changing the campaign save.'],
  video:'liangshan.mp4',poster:'media/liangshan.jpg',hover:'charge.mp4',
  note:['一座桥，能改变一场仗吗？','Can one bridge change a battle?'],
  parts:[['我想让玩家第一次改地图时，就能看见自己做的决定会怎样影响战斗。在原型的「山寨试建」中，玩家可以在西洲和主岛间搭桥，观察敌军路线，再撤销比较。','I wanted the first edit to a map to have a visible tactical consequence. In the builder, add a bridge from the western bank to the island. Watch the enemy route change, then undo it.'],'media/defend.jpg',
  ['试防直接读取这张草图的副本。可以搭桥、设渡，也可以在二龙山两峰间架索桥。打完发现不对，回去改就好，正式战役的存档会保留。','A defense test uses a copy of your draft. Add a ferry or link two peaks with a rope bridge. Return and revise after a bad fight without touching your campaign save.'],'media/quest.jpg',
  ['在战役里，屋舍、山水与江湖人物都参与选择。限时救人时，是分兵去取证，还是先把人救出来？','In the campaign, terrain meets character choices. With a rescue deadline looming, do you split the party to find evidence, or save the prisoner first?']]},
 {title:['终场哨协议','Final Whistle Protocol'],art:'whistle',play:'https://tagoretan.github.io/worldcup-website/',category:['足球经营 / 肉鸽构筑 / 个人开发','Football management / Roguelite / Solo'],
  pitch:['这届世界杯，葡萄牙的表现让我很不甘心。要是能回到开幕前夜，亲手带着我的主队再踢一次呢？','Portugal is my team. After a disappointing World Cup, I wanted to give fans a way back to the night before kickoff and a chance to lift the trophy themselves.'],
  feeling:['我猜很多球迷都和我一样，赛后会反复想「要是当时……」。我想让每个人都能在平行世界里带主队捧杯，还能说清楚，是哪一次换人、哪一张牌改变了结局。','I wanted a parallel World Cup where fans can make up for a real disappointment. The risky deal you sign on the way to the final can matter just as much as lifting the cup.'],
  craft:['我用 React 把一届世界杯做成一局肉鸽。选队、签合同、赛前开黑箱，再用比赛验证构筑。即使出局，解锁的卡牌也能改变下一届的故事。','I built a one-tournament React roguelite. Pick a team, sign a contract, draft powers and see the build play out. Even a loss can add cards to the next run.'],
  note:['把一届世界杯压缩成一局肉鸽','A World Cup in one roguelite run'],
  parts:[['足球经理游戏常常要花许多赛季经营一支球队。我把时间缩到一届世界杯。选队时签下回溯合同，从这一刻起，球迷就能改写自己熟悉的赛程。','I wanted one tournament to be a complete run. It starts with a contract that comes at a price.'], 'media/contract.webp',
  ['第一场球还没踢，热身就要做取舍。轻量热身从三张牌里挑一张，标准热身保证至少一张稀有牌。选高强度能看四张，至少一张达到史诗品质，但主力也更容易受伤。','Before kickoff, a light warm-up offers three cards. Standard guarantees at least one rare. Elite offers four with an epic or better, at a higher injury risk.'],
  ['我用 Cursor 和 Codex 辅助开发了这个 React 原型。小组出线后，成长类卡牌会加入后续卡池。即使倒在淘汰赛，浏览器也会记住解锁记录，下一局就有了新的构筑方向。','I prototyped the React game with Cursor and Codex. Team selection, abilities, fixtures and settlement form a run. The browser remembers unlocks, so even a lost tournament can change the next one.']]},
 {title:['火力全开','Full Barrage'],art:'tower',category:['多人塔防 / Y3 编辑器 / 上架测试','Co-op defense / Y3 Editor / Beta'],
  pitch:['在网易做 Y3 编辑器时，我关心创作者怎么做游戏。后来我也成了创作者，用 Y3 独立做了一款多人塔防。','After helping design the Y3 editor at NetEase, I switched seats. I wanted to use the tool myself and ship a co-op tower defense game.'],
  feeling:['我想让升级时多一个念头。眼前这张牌够强，可队友已经在清小兵了，我是不是该留一手对付重甲？','I wanted a second thought at every upgrade. This card looks powerful, but my teammate is already clearing the swarm. Who is going to stop the armor?'],
  craft:['我用 Y3 配置敌人波次，把击杀、升级和随机选项串在一起，让玩家边守边搭配流派。2025 年 5 月，作品在 KK 对战平台上架测试。','I set up waves in Y3 and linked kills to randomized upgrades so players can shape a build as they defend. The game went into beta on KK in May 2025.'],
  link:tdLink,note:['从做编辑器，到用它做一款游戏','From building an editor to shipping with it'],
  parts:[['参与 Y3 编辑器设计后，我又以个人创作者的身份打开了它。换到创作者这一侧，我要解决的是第一波敌人从哪里来，玩家什么时候第一次得到升级，以及队友之间怎么配合。','After working on the Y3 editor, I used it as an independent creator. This time my questions were about the first wave, the first upgrade and how players could help each other.'],'media/td.jpg',
  ['从敌人配置、击杀升级到流派构筑，我独立完成了这款多人塔防。2025 年 5 月作品在 KK 对战平台上架测试。B 站留存的 35 秒实机片段标题为《龙城飞将》。','I built the waves, upgrade choices and build system for this multiplayer defense game. It reached beta on KK in May 2025. The 35-second gameplay clip is titled 龙城飞将 on Bilibili.']]}
];
const career=[
 ['字节跳动 · Zero36','ByteDance · Zero36','2025.08','2026.12','从零规划卡牌编辑器，把效果引用、保存同步和对战预览串成一条流程。用真实卡牌测试 AI 多轮改卡，整理误读字段的回归用例。','Card editor product planning, AI-assisted configuration and iterative editing.'],
 ['昆仑万维 · Isla Party','Kunlun · Isla Party','2024.03','2025.06','负责 3D 派对游戏的地图存档、发布与更新。迭代剧情对话、碰撞编辑和创作者等级，参与跑酷地形标注。','Map publishing, updates, saves and creator tools for a 3D party game.'],
 ['网易 · Y3 编辑器','NetEase · Y3 Editor','2022.10','2023.10','参与 AI 创作专区建设，设计文本转语音及资源消耗规则。后来用 Y3 独立制作《火力全开》，在 KK 对战平台上架测试。','Built creator workflows for text-to-speech, resource costs and creator progression.'],
 ['狂热网络 · Whispers','Whispers','2021.03','2022.10','负责七个互动故事的设计和上线推进，主导 UGC 剧情编辑器前期策划。','Designed and shipped seven interactive stories and led early planning for a UGC narrative editor.']
];

// A stamp records a decision, even when the run ends badly.
const chapters=[
 {pin:['摔倒也有奖励？','A reward for falling?'], task:['挑战这一弯','Save the turn'], stamp:['雪道留痕','Snow tracks'],
  guide:['个人设计与 AI 辅助开发。点「在线试玩」进入原版，手机可触屏操作。电脑建议先选简化版，按 Enter 出发，A / D 换刃，S 减速，H 看操作指南。','Solo browser game built with AI assistance. Play online with touch or keyboard. In simple mode, press Enter to start, A / D to turn, S to slow down and H for help.']},
 {pin:['这座桥帮了谁？','Who gains a shortcut?'],task:['山寨试防','Test defenses'],stamp:['山河落子','Trail builder'],
  guide:['《梁山泊 · 诸寨聚义》由我个人设计，使用 AI 辅助开发。可先看 60 秒实机预告，再亲手搭桥试防。完整离线版可在面试时演示。','Solo tactics prototype built with AI assistance. Watch the 60-second gameplay trailer and test a route here. Full offline demo available in interviews.']},
 {pin:['黑箱的代价？','The cost of a card?'],task:['热身挑战','Try the draft'],stamp:['回溯合同','Rewind contract'],
  guide:['电脑浏览器体验最佳。进入原版可跳过序章，选择球队，签署回溯合同，再安排热身。解锁进度保存在当前浏览器。','Best on a desktop browser. Skip the prologue, pick a team, sign the rewind contract and warm up. Unlocks stay in that browser.']},
 {pin:['先升级哪一项？','What to upgrade?'],task:['守住城门','Hold the gate'],stamp:['烽火连城','Gatekeeper'],
  guide:['个人使用 Y3 编辑器独立制作，2025 年 5 月上架测试。可在本站试配升级，或到 B 站看 35 秒实机。','Solo Y3 project, released in beta in May 2025. Try a build here or watch 35 seconds of gameplay on Bilibili.']}
];
const viewer=$('#viewer'),stage=$('#stage'),q=new URL(location.href).searchParams;
const number=i=>String(i+1).padStart(2,'0');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const saveKey='tagore:passport:1';
let records={},sound=false,ctx,cleanUp,origin,canSave=true;
try{
 const raw=JSON.parse(localStorage.getItem(saveKey)||'{}');
 for(const w of works){
  const row=raw?.[w.art];
  if(Array.isArray(row)&&row.length===2&&row.every(s=>typeof s==='string'))records[w.art]=row;
 }
}catch{canSave=false}
function tone(...notes){
 if(!sound||!ctx)return;
 if(ctx.state==='suspended')ctx.resume().catch(()=>{});
 notes.forEach((hz,i)=>{
  const at=ctx.currentTime+i*.085,o=ctx.createOscillator(),gain=ctx.createGain();
  o.frequency.value=hz;o.type='sine';o.connect(gain).connect(ctx.destination);
  gain.gain.setValueAtTime(.001,at);gain.gain.exponentialRampToValueAtTime(.065,at+.012);
  gain.gain.exponentialRampToValueAtTime(.001,at+.24);
  o.start(at);o.stop(at+.25);
 });
}
function audioLabel(){
 const b=$('#audio');
 b.innerHTML=icon(sound?'audio':'mute');b.setAttribute('aria-pressed',sound);
 b.title=b.ariaLabel=sound?tr('关闭音效','Mute sound'):tr('开启音效','Enable sound');
}
$('#audio').onclick=()=>{
 try{ctx??=new (window.AudioContext||window.webkitAudioContext)();sound=!sound;tone(493,659)}catch{$('#audio').hidden=true}
 audioLabel()
};
function button(k,name,action,style='ghost'){
 const link=typeof action==='string',b=document.createElement(link?'a':'button');
 b.className='btn '+style;b.innerHTML=icon(k)+'<span>'+name+'</span>';
 if(link){b.href=action;b.target='_blank';b.rel='noopener noreferrer'}
 else b.onclick=action;
 return b;
}
function actions(root,i,mode='hero'){
 const w=works[i],c=chapters[i],hero=mode==='hero';
 root.replaceChildren();
 const secondary=hero?'ghost':'ink';
 if(w.play)root.append(button('pad',tr('在线试玩','Play online')+icon('out'),w.play,'hot'));
 if(i===1)root.append(button('play',tr('实机预告','Trailer'),()=>video(i),'hot'));
 if(mode!=='challenge')root.append(button(w.play?w.art:'pad',tx(c.task),()=>challenge(i),w.play||i===1?secondary:'hot'));
 if(i===0)root.append(button('play',tr('实机预告','Trailer'),()=>video(i),hero?'plain':'ink'));
 if(w.link)root.append(button('play',tr('B 站实机','Bilibili'),w.link,secondary));
 if(mode!=='notes'&&!(hero&&i===0))root.append(button('book',tr('创作手记','Notes'),()=>notes(i),'plain'));
}
function setQuery(k,v){
 try{const u=new URL(location.href);u.searchParams.set(k,v);history.replaceState(null,'',u.href)}catch{}
}
function select(i,update=true){
 const w=works[i],art=$('#art');active=i;
 $('#hero').dataset.game=w.art;
 const src=asset('media/'+w.art+'.webp');
 if(art.lastElementChild.getAttribute('src')!==src){
  const img=new Image();img.alt='';
  img.onload=()=>{
   if(active!==i||art.lastElementChild.getAttribute('src')===src)return;
   art.append(img);
   if(update&&!motion.matches)img.animate([{opacity:0},{opacity:1}],{duration:440});
   setTimeout(()=>{if(img.isConnected)while(img.previousElementSibling)img.previousElementSibling.remove()},460);
  };img.src=src;
 }
 $('#page').textContent=number(i);$('#level').textContent='LEVEL '+number(i);
 $('#title').textContent=tx(w.title);$('#kicker').textContent=w.title[1].toUpperCase();
 $('#tags').innerHTML=icon(w.art)+tx(w.category).split(' / ').map(v=>'<span>'+v+'</span>').join('<i></i>');
 $('#pitch').textContent=tx(w.pitch);renderFeature(i);$('#pin span').textContent=tx(chapters[i].pin);$('#pin').title=tr('打开创作手记','Open design notes');
 actions($('#go'),i);
 $$('.tile').forEach((t,k)=>t.setAttribute('aria-pressed',k===i));
 if(update){
  tone(392,523);setQuery('game',w.art);
  if(!motion.matches)$('.copy').animate([{opacity:.3,transform:'translateX(-16px)'},{opacity:1,transform:'none'}],{duration:320});
  if(scrollY>0)window.scrollTo({top:0,behavior:'instant'});
 }
}
function turn(delta){select((active+delta+works.length)%works.length)}
$('#prev').onclick=()=>turn(-1);$('#next').onclick=()=>turn(1);
$('#pin').onclick=()=>notes(active);
function progress(){
 $('#total').textContent=Object.keys(records).length+' / 4';
 $$('.card').forEach((b,i)=>{
  const done=!!records[works[i].art];b.classList.toggle('done',done);
  b.querySelector('.badge').innerHTML=done?icon('check')+number(i):number(i);
 });
}
function shelf(){
 const root=$('#shelf');root.replaceChildren();
 works.forEach((w,i)=>{
  const card=document.createElement('div'),b=document.createElement('button');
  card.className='card';b.className='tile';
  b.innerHTML='<img alt="" src="'+asset('media/'+w.art+'.webp')+'"><span class="badge"></span><strong>'+tx(w.title)+'</strong>';
  b.onclick=()=>select(i);card.append(b);
  if(w.play){
   const play=button('out',tr('<span>在线</span>试玩','Play'),w.play,'shortcut');
   play.ariaLabel=tr('在线试玩','Play')+' · '+tx(w.title);
   card.append(play);
  }
  if(w.hover&&matchMedia('(hover:hover)').matches&&!navigator.connection?.saveData){
   let v,wait;
   b.onmouseenter=()=>{if(!motion.matches)wait=setTimeout(()=>{
    if(!v){v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.src=asset('media/'+w.hover);b.append(v)}
    v.play().then(()=>{if(!v.paused)v.classList.add('ready')}).catch(()=>{});
   },430)};
   b.onmouseleave=()=>{clearTimeout(wait);if(v){v.pause();v.classList.remove('ready')}};
  }
  root.append(card);
 });progress();
}
function display(mode,title,html){
 cleanUp?.();cleanUp=null;
 if(!viewer.open)origin=document.activeElement;
 viewer.className=mode;$('#modalTitle').textContent=title;stage.innerHTML=html;
 if(!viewer.open)viewer.showModal();
 $('#close').focus({preventScroll:true});stage.scrollTop=0;
}
function dismiss(){
 if(viewer.open)return;
 cleanUp?.();cleanUp=null;stage.replaceChildren();if(origin?.isConnected)origin.focus({preventScroll:true});else $$('.tile')[active].focus({preventScroll:true});
}
viewer.onclose=dismiss;$('#close').onclick=()=>viewer.close();
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
function video(i){
 const w=works[i];
 display('video',(i===1?tr('梁山泊 · 诸寨聚义','Liangshan'):tx(w.title))+'  /  '+tr('实机预告','Gameplay trailer'),'<video playsinline controls></video><div class="actions"></div>');
 const v=stage.querySelector('video');if(w.poster)v.poster=asset(w.poster);
 v.src=asset('media/'+w.video);v.play().catch(()=>{});
 const row=stage.querySelector('.actions');
 if(w.play)row.append(button('pad',tr('在线试玩','Play online')+icon('out'),w.play,'hot'));
 row.append(button(w.play?w.art:'pad',tx(chapters[i].task),()=>challenge(i),w.play?'ink':'hot'),button('book',tr('创作手记','Notes'),()=>notes(i),'plain'));
}
function renderFeature(i){
 const w=works[i];
 $('#storyTitle').textContent=tx(w.note);
 $('#intent').textContent=tx(w.feeling);$('#craft').textContent=tx(w.craft);
 $('#detail img').src=asset(['media/carve.jpg','media/defend.jpg','media/contract.webp','media/td.jpg'][i]);
 $('#detail img').alt=tx(w.title);
 $('#detail figcaption').textContent=tx(w.title)+'  /  '+tx([
   ['单板滑行','Carving'],['山寨试防','Defense test'],['回溯合同 · 序章插画','Prologue art'],['多人塔防','Co-op defense']
 ][i]);
 $('#detail .actions').replaceChildren(button('book',tr('完整手记','Read the story'),()=>notes(i),'ink'));
 if(w.play)$('#detail .actions').append(button('out',tr('在线试玩','Play online'),w.play,'hot'));
 if(i===1)$('#detail .actions').append(button('play',tr('实机预告 · 60 秒','Trailer · 60s'),()=>video(i),'hot'));
}
function notes(i){
 const w=works[i];
 display('notes',tx(w.title)+'   /   '+tr('创作手记','Design notes'),
  '<article><div class="kicker"><b>NOTE '+number(i)+'</b>'+w.title[1].toUpperCase()+'</div><h2>'+tx(w.note)+'</h2><p>'+tx(w.pitch)+'</p><h3>'+tr('我想让玩家感受到什么','The experience')+'</h3><p>'+tx(w.feeling)+'</p><aside>'+tx(chapters[i].guide)+'</aside><div class="actions"></div><h3>'+tr('设计与制作','How I built it')+'</h3>'+
  w.parts.map(p=>typeof p==='string'?'<img loading="lazy" src="'+asset(p)+'" alt="'+tx(w.title)+'">':'<p>'+tx(p)+'</p>').join('')+
  '<div class="actions"></div></article>');
 stage.querySelectorAll('.actions').forEach(row=>actions(row,i,'notes'));
}
function journal(pass=false){
 const n=Object.keys(records).length;
 display('journal',pass?tr('我的印章','My stamps'):tr('创作手记','Design notes'),
  '<article><div class="kicker"><b>'+(pass?'FIELD PASS':'DESIGN LOG')+'</b> TAGORE</div><h2>'+
  (pass?(n===4?tr('四关走完了！','All four stamped!'):tr('你的试玩记录','Your play log'))+' · '+n+' / 4':tr('从一个问题开始','Start with a question'))+'</h2><div id="rows"></div><p class="footnote"></p></article>');
 works.forEach((w,i)=>{
  const row=document.createElement('button'),rec=records[w.art];
  row.className='entry'+(pass&&rec?' earned':'');
  row.innerHTML=(pass?'<span class="seal">'+icon(w.art)+'</span>':'<img alt="" src="'+asset('media/'+w.art+'.webp')+'">')+
   '<span><b>'+tx(w.title)+(pass&&rec?' · '+tx(chapters[i].stamp):'')+'</b><span></span></span>'+icon('next');
  row.querySelector('b+span').textContent=pass?(rec?tx(rec):tr('待挑战 · ','Try it · ')+tx(chapters[i].task)):tx(w.note);
  row.onclick=()=>pass?challenge(i):notes(i);$('#rows').append(row);
 });
 if(pass&&n===4)$('#rows').after(bonusButton());
 $('.footnote').textContent=pass?(n===4?tr('收齐四枚印章，轮到你设计关卡了。试着只改一个数值，看看有几种打法能过关。','You collected all four. Change one number and see which builds survive.'):tr('每玩一关盖一枚章，摔倒也算。集齐四枚就能解锁隐藏关。点任意一行开始或重玩。','Finish a challenge for a stamp. Wipeouts count. Collect all four to unlock a bonus level.'))+' '+(canSave?tr('记录仅保存在本机浏览器。','Saved in this browser only.'):tr('本次记录将在刷新后清除。','Records last until refresh.')):'';
}
function stamp(i,summary){
 const key=works[i].art,fresh=!records[key];records[key]=summary;
 try{localStorage.setItem(saveKey,JSON.stringify(records))}catch{canSave=false}
 progress();if(fresh)tone(523,659,784,1046);else tone(440,659);
 return fresh;
}
$('#passport').onclick=()=>journal(true);
$('#journal').onclick=()=>{menu(false);journal()};
active=Math.max(0,works.findIndex(w=>w.art===q.get('game')));
function lang(v){
 en=v;document.documentElement.lang=en?'en':'zh-CN';document.body.classList.toggle('en',en);
 document.title=tr('谭宁远 · TAGORE | 游戏策划作品集','Ningyuan Tan · TAGORE | Game Design Portfolio');
 $$('[data-en]').forEach(n=>{if(!n.dataset.zh)n.dataset.zh=n.innerHTML;n.innerHTML=tr(n.dataset.zh,n.dataset.en)});
 $('#locale span').textContent=tr('EN','中文');$('#locale').ariaLabel=tr('Switch to English','切换到中文');
 $('#career').innerHTML=career.map(c=>'<div class="job"><div><b>'+tx(c)+'</b><time>'+c[2]+' – '+c[3]+'</time></div><p>'+tr(c[4],c[5])+'</p></div>').join('');
 audioLabel();shelf();select(active,false);
}
lang(q.get('lang')==='en');$('#locale').onclick=()=>{lang(!en);setQuery('lang',tr('zh','en'))};
function track(){
 $('#top').classList.toggle('filled',scrollY>27||$('#nav').classList.contains('open'));
 const bio=scrollY+innerHeight>=document.documentElement.scrollHeight-4||$('#about').getBoundingClientRect().top<innerHeight*.45;
 $$('#nav a').forEach((a,i)=>a.classList.toggle('on',i===+bio));
}
function menu(open){$('#nav').classList.toggle('open',open);$('#burger').setAttribute('aria-expanded',open);track()}
$('#burger').onclick=()=>menu(!$('#nav').classList.contains('open'));
$$('header a').forEach(a=>a.addEventListener('click',()=>menu(false)));
addEventListener('click',e=>{if(!e.target.closest('header')&&$('#nav').classList.contains('open'))menu(false)});
addEventListener('scroll',track,{passive:true});addEventListener('resize',track);
addEventListener('keydown',e=>{
 if(viewer.open||e.altKey||e.metaKey||e.ctrlKey)return;
 if(e.key==='Escape')menu(false);
 if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&($('#hero').getBoundingClientRect().bottom>0||e.target.closest('#shelf'))){
  e.preventDefault();turn(e.key==='ArrowRight'?1:-1);
  if(e.target.closest('#shelf'))$$('.tile')[active].focus({preventScroll:true});
 }
});track();
let touch;
$('#hero').addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
$('#hero').addEventListener('touchend',e=>{
 if(!touch)return;
 const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
 if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*2)turn(dx<0?1:-1);
 touch=null;
},{passive:true});
