const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
let en=false,active=0;
const tr=(cn,us)=>en?us:cn, tx=p=>p[en?1:0], icon=k=>'<svg aria-hidden="true"><use href="#i-'+k+'"/></svg>';
const asset=key=>key;

const tdLink='https://www.bilibili.com/video/BV1aJNhzBE6q/';
const works=[
 {title:['滑雪全靠脸','Faceplant'], art:'snow', category:['3D 单板滑雪 / 个人开发 / 键盘与触屏','3D snowboarding / Solo / Keyboard & touch'],
  pitch:['我特别喜欢滑雪，虽然滑得不怎么样。做完前叉韧带手术，这个雪季上不了山，实在想滑，就给自己做了条雪道。','I’m not much of a snowboarder, but I love it. ACL surgery put me out for the season, so I made a snowboarding game.'],
  play:'https://tagoretan.github.io/faceplant/',video:'faceplant.mp4',poster:'media/trailer.jpg',hover:'glide.mp4',
  note:['我为什么做了两套操作','Why I made two sets of controls'],
  story:[
   ['我滑雪最开心的时候，就是一个弯接一个弯，越滑越顺。简化版里，左右两个键就能滑出一串 S 弯。我想让从没踩过雪板的人也能体会到这种快乐。','My favorite part of snowboarding is finding a rhythm, when one turn leads right into the next. In simple mode, two keys let you link turns. I wanted people who’ve never ridden a board to get a taste of that feeling.'],
   ['写实版是我给自己解馋的。滑雪时我得全神贯注，脚下这个弯还没转完，眼睛已经在看下一个弯了。重心一挪，板就跟着走，像是身体的一部分。我做这个游戏，也想试试能不能把这种感觉带到电脑前。','Realistic mode was for me. Riding takes all my attention. Before I finish one turn, I’m already looking into the next. I shift my weight and the board follows, like part of my body. One reason I made this game was to see if I could feel that again at my desk.'],
   ['板刃有没有咬住雪，在雪道上靠脚底就知道。在游戏里，就得看雪痕、听声音了。走刃时，身后只留下一道细细的弧线。一旦开始侧滑，板尾就会扬起一片雪雾，刮雪声也更响了。','On a slope I can feel the edge grip through my boots. In the game I used the trail and the sound of the board to give you that same cue. A clean carve leaves a thin arc. As the board slips sideways, snow fans out behind the tail and the scrape gets louder.'],
   ['至于摔跤，我故意做得很滑稽。眼看就要到终点了，结果一头扎进雪里，换谁都得郁闷。要是看回放能把自己逗笑，顺便还解锁了一种新摔法，这一跤就没白摔。','I deliberately made the falls ridiculous. Face-planting in sight of the finish is frustrating. But if the replay makes you laugh and you’ve added a new fall to your collection, at least you got something out of it.']
  ],
  still:'media/carve.jpg',caption:['北脊野雪道','North Ridge'],
  parts:[
   ['两套操作的区别，过一个弯就能试出来。简化版里，想往左转就按左，按久一点就能走出一道弧线。换到写实版，左右键管的是两只脚各踩多重。往脚尖压还是往脚跟压，也得自己控制。','Try the same turn twice. In simple mode, hold left to turn left. In realistic mode those same keys control how much weight you put on each foot. You also choose how far to lean toward your toes or heels.'],
   ['这个弯要是转得有点大，我会往前脚多压一点，把弧线收回来。可前面要是有一片松软的粉雪，我又得把重心往后移，免得板头扎进去。我想念的就是滑雪时脚底下这些细微的变化。','When a turn runs wide, I put a little more weight on my front foot to tighten it. If I see deep powder ahead, I shift back to keep the nose up. Those tiny adjustments under my feet are what I missed.'],
   ['说到摔跤，室内雪场就有现成的笑料。我把坐在雪道中间的学员叫作「地雷」。撞上他，自己也一屁股坐下，图鉴里就多了一枚「地雷加一」。','For the comedy, I borrowed a sight familiar to anyone who rides indoors. I call the learners sitting in the middle of the run “landmines.” Hit one and you’re sitting there too. The stamp you get is called “One more landmine.”'],
   'media/stamps.jpg',
   ['我一共做了十种摔法。每摔一次，照样罚三秒。不过，只要摔出新花样，哪怕这趟没滑到终点，图鉴里那枚章也会留下来。','There are ten falls to collect. A fall still costs three seconds, but a new one goes straight into your album, even if you never finish the run.']
  ]},
 {title:['梁山泊','Liangshan'],art:'fort',category:['角色扮演 / 山寨经营 / 3D 战棋','Role-playing / Stronghold management / 3D tactics'],
  pitch:['我一直很喜欢《水浒传》，也一直纳闷，三国能做出那么多游戏，水浒怎么就这么少？我最想试的，是自己去梁山当一回大当家。','I’ve always loved Water Margin. There are so many games about the Three Kingdoms, yet so few about these outlaws. I wanted to go back to the Northern Song and run Liangshan myself.'],
  video:'liangshan.mp4',poster:'media/liangshan.jpg',hover:'charge.mp4',
  note:['我认识宋江，宋江可不认识我','I know Song Jiang. He’s never heard of me.'],
  story:[
   ['要是今天的我回到北宋，读过《水浒传》能帮上什么忙？阮小七被抓了，最直接的办法是带人去劫囚车。可我记得宋江和花荣是老相识，所以在游戏里，也可以去郓城请宋江写封信，托花荣帮忙。','How far would knowing Water Margin get me in the Northern Song? When Ruan Xiaoqi is arrested, I could ambush the prison cart. But I remember that Song Jiang and Hua Rong are friends, so I built in another way to free him. Ask Song Jiang for a letter and take it to Hua Rong.'],
   ['照我这个水浒迷的想法，人救出来，案子也结了，当然得请阮小七上山带队。可真当了大当家，还得管一寨人吃饭。他留在外头掌船，每趟能多装两舱货。这么一算，我又犹豫了。','As a fan, I’d love to bring Ruan to Liangshan to lead a crew once the case is settled. As chief, I have a whole stronghold to feed. Leave him in charge of the boats and we can carry two extra holds of cargo each trip. Now I’m torn.'],
   ['造寨子和修城池的乐趣也不一样。梁山四面是水，我得沿着岸边挑个地方设渡。换到二龙山，就得琢磨哪片坡能开成梯田，两个山头之间怎么架索桥。','Building an outlaw hideout feels different from running a walled city. At Liangshan I scout the shore for a ferry landing. On Mount Erlong I look for slopes to terrace and a place to sling a rope bridge between the peaks.']
  ],
  still:'media/quest.jpg',caption:['阮小七案，和林冲去清风寨截囚车','Riding out with Lin Chong to intercept the prison cart'],
  parts:[
   ['阮小七水性那么好，一座水牢怎么关得住他？写这段故事的时候，我干脆让他逃了出去，又自己游了回来。替他画押的四户船家还在，他跑了，这几家就得赔粮。','Ruan is a phenomenal swimmer. What could keep him in a water prison? I gave him a reason to swim back. Four boat families stood surety for him. If he runs, they owe the missing grain.'],
   ['所以救人和替船家销案，我分开做了。你可以去找宋江，也可以自己核对三船粮食的账。要是决定跟林冲去劫囚车，只有三轮时间。一个人去救阮小七，另一个人去拿证据。只来得及办成一件，故事也能往下走。','I split freeing Ruan and clearing the families into two jobs. You can ask Song Jiang for help or check three grain shipments against the warehouse records. If you go with Lin Chong to intercept the cart, you have three turns to free Ruan and grab the evidence. The story goes on even if you only manage one.'],
   ['回到寨子里，我想让人认得出自己住的地方。酒馆可以走进去，营房后面通着医馆。真有人打上门来，守的也是自己平时走的那些路。','Back at the stronghold I wanted a place you’d know your way around. You can walk into the tavern or take the back door of the barracks to the infirmary. When an attack comes, you defend the very paths you use every day.'],
   'media/defend.jpg',
   ['为此，我让营建和守寨共用一张地图。想知道这套布局守不守得住，点「试防」就能拿草图打一仗。打完接着改，战役存档不受影响。','Building and fighting use the same map. You can play out a defense on a copy of your draft, then get back to building without touching your campaign save.']
  ]},
 {title:['终场哨协议','Final Whistle Protocol'],art:'whistle',play:'https://tagoretan.github.io/worldcup-website/',category:['足球经营 / 肉鸽构筑 / 个人开发','Football management / Roguelite / Solo'],
  pitch:['这届世界杯，看完葡萄牙的比赛我挺不甘心的。要是能回到开赛前一天，让我自己带着葡萄牙再踢一届呢？','Watching Portugal at this World Cup left me wishing we could do it all over again. What if I could go back to the night before kickoff and manage the team myself?'],
  note:['想看葡萄牙捧一次杯','One more chance for Portugal'],
  story:[
   ['看球的时候，谁没在电视机前当过几回主教练？我就想在另一个世界里，亲手带葡萄牙拿一次世界杯。喜欢别的队也一样，开局选自己的主队就行。','I’ve made plenty of substitutions from my sofa. I wanted a parallel World Cup where I could actually take Portugal all the way, and other fans could do the same for their teams.'],
   ['我把一届世界杯做成了一局肉鸽游戏。赛前选的牌能不能派上用场，有时得等到伤停补时才知道。哪怕小组赛就出局，也可以马上重开一届，试试另一种带队的办法。','One World Cup is one roguelite run. Sometimes a card you picked before kickoff only pays off in stoppage time. Go out in the group stage and you can start another tournament right away.']
  ],
  still:'media/contract.webp',caption:['回溯合同 · 序章插画','Prologue art'],
  parts:[
   ['足球经理游戏里，带一支队伍往往要花上好几个赛季。我想重踢的偏偏就是眼前这一届，所以把开局放在了世界杯前夜。选好主队，签下回溯合同，赛程从头开始。','Football management games often take several seasons. I wanted another shot at this particular tournament, so the game opens on the eve of the World Cup. Pick a side and sign the rewind contract.'],
   ['第一场球还没踢，光是热身就有得选。轻量热身从三张牌里挑一张，标准热身至少有一张稀有牌。高强度能多看一张，还保底出一张史诗牌，可主力也更容易受伤。要是好不容易抽到的牌只能给他用，就尴尬了。','A light warm-up offers three cards. Standard guarantees a rare or better. An intense session adds a fourth card and guarantees at least one epic, but your starter is more likely to get hurt. Tough luck if the best card needs him on the pitch.'],
   ['我用 React 做了这个原型，开发时用到了 Cursor 和 Codex。小组出线后，成长类卡牌会加入后续卡池。浏览器会记住已经解锁的牌，下届世界杯还能抽到。','I built the prototype in React with help from Cursor and Codex. Reaching the knockout stage unlocks growth cards. Your browser remembers them for future tournaments.']
  ]},
 {title:['火力全开','Full Barrage'],art:'tower',category:['多人塔防 / Y3 编辑器 / 上架测试','Co-op defense / Y3 Editor / Beta'],
  pitch:['在网易时，我参与设计了 Y3 编辑器。后来我也用它独立做了一款多人塔防，叫《火力全开》。','I helped design the Y3 editor at NetEase. Later I used it to build my own co-op tower defense game, Full Barrage.'],
  link:tdLink,note:['这波重甲谁来打？','Who’s taking care of the armor?'],
  story:[
   ['两个人一起玩塔防，最怕自己这边清小兵清得挺痛快，一看队友也在清小兵，后面那队重甲却没人打。','You’re happily mowing down the little guys, then you notice your teammate is doing the same and the armored wave is getting through.'],
   ['所以我让玩家一边守一边选升级。每次能选的几项都是随机的，拿哪一个，得看看下一波来什么怪，也得看看队友已经选了什么。','Players pick upgrades as they defend. The options are random, so a good pick depends on the next wave and on what your teammate already has.']
  ],
  still:'media/td.jpg',caption:['多人塔防实机','Co-op gameplay'],
  parts:[
   ['光是安排第一波小兵，我就得算两件事。玩家打到第几只才能升第一级？选完升级，还来不来得及准备下一波？','Even the first wave took some arithmetic. How many kills until the first upgrade? How much time would players have to choose one and prepare for the next wave?'],
   ['从配置每波敌人到击杀升级、随机选牌，我都在 Y3 里独立完成。游戏在 2025 年 5 月上了 KK 对战平台测试。B 站那段 35 秒的实机视频用的是《龙城飞将》这个名字。','I built the waves, leveling and randomized upgrade choices in Y3. The game went into beta on KK in May 2025. The 35-second Bilibili clip is listed under the title 龙城飞将.']
  ]}
];
const career=[
 ['字节跳动 · Zero36','ByteDance · Zero36','2025.08','2026.12','从零规划卡牌编辑器，负责效果引用、保存同步和对战预览。用实际卡牌反复测试 AI 改卡，把容易读错的字段整理成测试用例。','Card editor product planning, AI-assisted configuration and iterative editing.'],
 ['昆仑万维 · Isla Party','Kunlun · Isla Party','2024.03','2025.06','负责 3D 派对游戏的地图存档、发布与更新，改进剧情对话、碰撞编辑和创作者等级功能，参与跑酷地形标注。','Map publishing, updates, saves and creator tools for a 3D party game.'],
 ['网易 · Y3 编辑器','NetEase · Y3 Editor','2022.10','2023.10','参与 AI 创作专区建设，设计文本转语音及资源消耗规则。后来用 Y3 独立制作《火力全开》，在 KK 对战平台上架测试。','Built creator workflows for text-to-speech, resource costs and creator progression.'],
 ['狂热网络 · Whispers','Whispers','2021.03','2022.10','负责七个互动故事的设计和上线推进，主导 UGC 剧情编辑器前期策划。','Designed and shipped seven interactive stories and led early planning for a UGC narrative editor.']
];

const guides=[
 ['我用 AI 辅助开发了这款单板游戏。手机可以触屏玩。电脑上选简化版，按 Enter 出发，A 和 D 换刃，S 减速。两种模式都可以按 H 查操作。','I built the game with AI assistance. Play by touch or keyboard. In simple mode, press Enter to start, A and D to turn, S to brake. Press H for controls in either mode.'],
 ['《梁山泊 · 诸寨聚义》是我用 AI 辅助开发的个人作品。主页上可以看一分钟的实机预告，完整战役可以在面试时用电脑演示。','I designed Liangshan and built it with AI assistance. The one-minute trailer is on this page. I can show the full offline campaign in an interview.'],
 ['推荐在电脑上试玩。可以跳过序章，直接选队、签合同、安排热身。','Best on a desktop browser. Skip the prologue to pick a team, sign the contract and warm up.'],
 ['点「B 站实机」可以看 35 秒的游戏录像。','The Bilibili link opens a 35-second gameplay clip.']
];
const q=new URL(location.href).searchParams;
const number=i=>String(i+1).padStart(2,'0');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let sound=false,ctx;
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
function setQuery(k,v){
 try{const u=new URL(location.href);u.searchParams.set(k,v);history.replaceState(null,'',u.href)}catch{}
}
const reels=[
 [
  [0,['滑雪全靠脸','Faceplant'],['这游戏叫《滑雪全靠脸》。板没刹住的时候，你就知道名字是怎么来的了。','If the board won’t stop you, your face will. That’s where the name came from.']],
  [4,['连着滑几个弯','Linking turns'],['简化版只用左右键就能连着转弯。写实版里，我还得自己控制两只脚各踩多重。','Two keys link turns in simple mode. In realistic mode I also have to shift my weight between my feet.']],
  [13,['室内雪场','Indoor slope'],['坐着不动的学员好躲，左右来回飘的就难说了。尤其是两个人都想给对方让路的时候。','A seated learner is easy to dodge. The one drifting across the slope is trickier, especially if you both try to give way.']],
  [25,['再看一遍怎么摔的','Wipeout replay'],['有些跤摔得太快，当时根本没看清。放慢了再看，有时比滑下来的那一趟还好笑。','Some falls are over before you can tell what happened. In slow motion they can be the funniest part of the run.']]
 ],
 [
  [0,['上梁山','Joining the outlaws'],['要是我也活在《水浒传》里，跟这帮好汉一起住在梁山，日子会怎么过？','If I lived on Liangshan with the outlaws from Water Margin, what would an ordinary day look like?']],
  [14,['出门办事','On the road'],['阮小七要被押走了。可以带人去截囚车，也可以先跑一趟郓城，请宋江写封荐书。','Ruan is about to be moved. Intercept his prison cart or head to Yuncheng for a letter from Song Jiang.']],
  [24,['选地方造寨子','Building a home'],['梁山四面是水，可以设渡、搭木桥。到了二龙山，两座山头之间就得靠索桥了。','At Liangshan you can set up a ferry or build a wooden bridge. Mount Erlong calls for a rope bridge between the peaks.']],
  [42,['回寨守粮','Defending the grain'],['平时运粮走的路，打起仗来敌人也能走。刚才建的寨子，现在就能自己带人守一回。','The enemy can take the same roads as your supply carts. Now you get to lead the defense of the place you built.']]
 ]
];
const hero=$('#hero'),cinema=$('#cinema'),movie=$('.movie video'),preview=$('#preview');
const pad=n=>String(n).padStart(2,'0');
const clockLabel=t=>pad(Math.floor(t/60))+':'+pad(Math.floor(t%60));
const ease='cubic-bezier(.17,.8,.26,1)';
function entrance(el,delay=0,y=18){
 if(!motion.matches)el.animate([{opacity:0,translate:'0 '+y+'px'},{opacity:1,translate:'0 0'}],{duration:520,delay,easing:ease,fill:'backwards'});
}
function glide(el,from,to,back=false){
 if(motion.matches||!from.width||!to.width)return;
 const transform=`translate(${from.left-to.left}px,${from.top-to.top}px) scale(${from.width/to.width},${from.height/to.height})`;
 const frames=[{transform,borderRadius:'18px',opacity:.45},{transform:'none',borderRadius:'12px',opacity:1}];
 el.animate(back?frames.reverse():frames,{duration:back?300:600,easing:ease});
}
let coverVisible=true;
function clipState(){
 const v=$('#preview video');
 if(v){
  if(coverVisible&&cinema.hidden&&!motion.matches&&!document.hidden)v.play().catch(()=>{});
  else v.pause();
 }
 if(!coverVisible||document.hidden)movie.pause();
}
new IntersectionObserver(([e])=>{coverVisible=e.isIntersecting;clipState()},{threshold:.16}).observe(hero);
document.addEventListener('visibilitychange',clipState);
motion.addEventListener('change',clipState);
function showPreview(w){
 preview.hidden=!w.video;
 preview.replaceChildren();
 if(!w.video)return;
 const v=document.createElement('video');
 v.muted=true;v.loop=true;v.playsInline=true;v.poster=asset(w.poster);v.setAttribute('aria-hidden','true');
 if(!navigator.connection?.saveData&&!motion.matches)v.src=asset('media/'+w.hover);
 preview.append(v);
 preview.insertAdjacentHTML('beforeend',`<i>${icon('play')}</i><span>${tr('实机预告','Trailer')}<time>${active?'01:00':'00:38'}</time></span>`);
 preview.ariaLabel=tr('播放实机预告','Watch trailer')+' · '+tx(w.title);
 clipState();
}
let playingChapter=-1;
function syncChapter(){
 if(cinema.hidden)return;
 const list=reels[active],t=movie.currentTime;
 let i=0;
 while(i+1<list.length&&list[i+1][0]<=t)i++;
 if(playingChapter!==i){
  playingChapter=i;
  $$('#scenes button').forEach((b,j)=>b.setAttribute('aria-current',i===j));
  $('#caption').textContent=tx(list[i][2]);entrance($('#caption'),0,7);
 }
 const [start,end]=[list[i][0],list[i+1]?.[0]||movie.duration||60];
 $('#scenes button[aria-current=true]').style.setProperty('--played',Math.min(100,100*(t-start)/(end-start))+'%');
}
movie.ontimeupdate=syncChapter;
function watch(){
 const w=works[active];if(!w.video||!cinema.hidden)return;
 if(scrollY>1)window.scrollTo({top:0,behavior:'instant'});
 const start=preview.getBoundingClientRect();
 cinema.hidden=false;$('.heroInner').inert=true;hero.classList.add('watching');
 $('.movieTitle b').textContent=tx(w.title);
 $('#tryScene').innerHTML=icon('cube')+(active?tr('亲手搭桥试试','Build the crossing'):tr('对比三种滑雪动作','Compare three moves'))+icon('go');
 movie.ariaLabel=tx(w.title)+' · '+tr('实机预告','Gameplay trailer');
 movie.poster=asset(w.poster);movie.src=asset('media/'+w.video);
 $('#scenes').replaceChildren(...reels[active].map(([t,title],i)=>{
  const b=document.createElement('button');
  b.innerHTML=`<time>${clockLabel(t)}</time><strong>${tx(title)}</strong>${icon('play')}`;
  b.onclick=()=>{movie.currentTime=t;syncChapter();movie.play().catch(()=>{})};
  entrance(b,130+i*54);return b;
 }));
 syncChapter();clipState();
 movie.play().catch(()=>{});
 glide($('.movie'),start,$('.movie').getBoundingClientRect());$('#back').focus({preventScroll:true});
}
function closeMovie(animate=false){
 if(cinema.hidden)return;
 movie.pause();playingChapter=-1;
 $('.heroInner').inert=false;
 const end=$('.movie').getBoundingClientRect();
 hero.classList.remove('watching');cinema.hidden=true;
 movie.removeAttribute('src');movie.load();
 if(animate){
  glide(preview,end,preview.getBoundingClientRect());
  entrance($('#spot'));preview.focus({preventScroll:true});
 }
 clipState();
}
$('#back').onclick=()=>closeMovie(true);preview.onclick=watch;
$('#tryScene').onclick=()=>closeMovie();
function mainAction(w){
 if(w.play)return button('pad',tr('在线试玩','Play online')+icon('out'),w.play,'hot');
 if(w.link)return button('play',tr('B 站实机','Gameplay')+icon('out'),w.link,'hot');
 return button('play',tr('观看预告','Watch trailer'),watch,'hot');
}
function notes(w,i){
 $('#storyTitle').textContent=tx(w.note);
 $('#story').replaceChildren(...w.story.map(line=>{
  const p=document.createElement('p');p.textContent=tx(line);return p;
 }));
 $('#detail img').src=asset(w.still);
 $('#detail img').alt=tx(w.caption);
 $('figcaption').textContent=tx(w.title)+'  /  '+tx(w.caption);
 const essay=$('#essay');essay.hidden=true;essay.replaceChildren();
 const more=button('book',tr('展开手记','Read notes'),()=>{
  if(!essay.hasChildNodes()){
   essay.innerHTML=w.parts.map(p=>typeof p==='string'?'<img loading="lazy" src="'+asset(p)+'" alt="'+tx(w.title)+'">':'<p>'+tx(p)+'</p>').join('')+'<aside>'+tx(guides[i])+'</aside>';
  }
  essay.hidden=!essay.hidden;
  more.setAttribute('aria-expanded',!essay.hidden);
  more.lastElementChild.textContent=essay.hidden?tr('展开手记','Read notes'):tr('收起手记','Collapse');
  if(!essay.hidden){entrance(essay);essay.scrollIntoView({block:'start'})}
 },'ink');
 more.setAttribute('aria-expanded',false);more.setAttribute('aria-controls','essay');
 $('#detail .actions').replaceChildren(more,mainAction(w));
}
function select(i,source='init'){
 const w=works[i],art=$('#art'),dir=i>active?1:-1;
 closeMovie();active=i;
 const src=asset('media/'+w.art+'.webp');
 if(art.lastElementChild.getAttribute('src')!==src){
  const img=new Image();img.alt='';
  img.onload=()=>{
   if(active!==i||art.lastElementChild.getAttribute('src')===src)return;
   art.append(img);
   const clear=()=>{while(img.previousElementSibling)img.previousElementSibling.remove()};
   if(motion.matches)clear();
   else img.animate([{clipPath:'inset(0 '+(dir>0?'0 0 100%':'100% 0 0')+')',transform:'scale(1.13)'},{clipPath:'inset(0 0 0 0)',transform:'scale(1)'}],{duration:760,easing:ease}).onfinish=clear;
  };img.src=src;
 }
 hero.dataset.game=w.art;
 document.body.dataset.game=w.art;
 $('#page').textContent=number(i);$('#level').textContent='PROJECT '+number(i);
 $('#title').textContent=tx(w.title);$('#kicker').textContent=w.title[1].toUpperCase();
 $('#tags').innerHTML=icon(w.art)+tx(w.category).split(' / ').map(v=>'<span>'+v+'</span>').join('<i></i>');
 $('#pitch').textContent=tx(w.pitch);
 const dive=document.createElement('a');dive.href='#lab';dive.className='btn ghost';
 dive.innerHTML=icon(i<2?'cube':w.art)+tx([['拆解滑雪动作','Explore poses'],['推演攻防','Test a bridge'],['赛前选牌','Draft cards'],['调整难度','Tune a wave']][i]);
 $('#go').replaceChildren(mainAction(w),dive);
 showPreview(w);notes(w,i);
 ['.tile','#switcher button'].forEach(s=>$$(s).forEach((t,k)=>t.setAttribute('aria-pressed',k===i)));
 experiment(i);
 if(source!=='init'){
  tone(392,523);setQuery('game',w.art);
  if(source==='shelf'){
   if(scrollY>1)window.scrollTo({top:0,behavior:'instant'});
   if(location.hash)history.replaceState(null,'',location.href.split('#')[0]);
  }
  entrance($('#experiment'));
 }
 $$('.copy>*,#go,#preview').forEach((e,n)=>entrance(e,36*n,24));
}
function shelf(){
 $('#shelf').replaceChildren();$('#switcher').replaceChildren();
 works.forEach((w,i)=>{
  const card=document.createElement('div'),b=document.createElement('button');
  card.className='card';b.className='tile';
  b.innerHTML=`<img alt="" src="${asset('media/'+w.art+'.webp')}"><span class="badge">${number(i)}</span><strong>${tx(w.title)}</strong>`;
  b.onclick=()=>select(i,'shelf');
  b.onpointermove=e=>{
   if(motion.matches||e.pointerType!=='mouse')return;
   const r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   b.style.transform=`perspective(820px) translateY(-5px) rotateX(${(y-.5)*-12}deg) rotateY(${(x-.5)*13}deg)`;
   b.style.setProperty('--shine',x*100+'% '+y*100+'%');
  };
  b.onpointerleave=()=>b.style.transform='';
  card.append(b);
  if(w.play){
   const play=button('out',tr('试玩','Play'),w.play,'shortcut');
   play.classList.remove('btn');
   play.ariaLabel=tr('在线试玩','Play')+' · '+tx(w.title);card.append(play);
  }
  $('#shelf').append(card);
  const tab=document.createElement('button');tab.innerHTML=icon(w.art)+'<span>'+tx(w.title)+'</span>';
  tab.title=tab.ariaLabel=tx(w.title);tab.onclick=()=>select(i,'lab');$('#switcher').append(tab);
 });
}
function turn(d){select((active+d+works.length)%works.length,'shelf')}
$('#prev').onclick=()=>turn(-1);$('#next').onclick=()=>turn(1);
active=Math.max(0,works.findIndex(w=>w.art===q.get('game')));
function lang(v){
 en=v;document.documentElement.lang=en?'en':'zh-CN';document.body.classList.toggle('en',en);
 document.title=tr('谭宁远 · TAGORE | 游戏策划作品集','Ningyuan Tan · TAGORE | Game Design Portfolio');
 $$('[data-en]').forEach(n=>{if(!n.dataset.zh)n.dataset.zh=n.innerHTML;n.innerHTML=tr(n.dataset.zh,n.dataset.en)});
 $('#locale span').textContent=tr('EN','中文');$('#locale').ariaLabel=tr('Switch to English','切换到中文');
 $('#career').innerHTML=career.map(c=>'<div class="job"><div><b>'+tx(c)+'</b><time>'+c[2]+' – '+c[3]+'</time></div><p>'+tr(c[4],c[5])+'</p></div>').join('');
 audioLabel();shelf();select(active);
}
$('#locale').onclick=()=>{lang(!en);setQuery('lang',tr('zh','en'))};
function track(){
 $('#top').classList.toggle('filled',scrollY>27||$('#nav').classList.contains('open'));
 const links=$$('#nav a');
 let here=links.filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.35).pop()||links[0];
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)here=links.at(-1);
 links.forEach(a=>a.classList.toggle('on',here===a));
}
function menu(open){$('#nav').classList.toggle('open',open);$('#burger').setAttribute('aria-expanded',open);track()}
$('#burger').onclick=()=>menu(!$('#nav').classList.contains('open'));
$$('header a').forEach(a=>a.addEventListener('click',()=>{menu(false);closeMovie()}));
addEventListener('click',e=>{if(!e.target.closest('header')&&$('#nav').classList.contains('open'))menu(false)});
addEventListener('scroll',track,{passive:true});addEventListener('resize',track);
addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey)return;
 if(e.key==='Escape'){menu(false);closeMovie(true)}
 if(!cinema.hidden||e.target.closest('input,video,#lab'))return;
 if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&hero.getBoundingClientRect().bottom>0){
  e.preventDefault();turn(e.key==='ArrowRight'?1:-1);
  if(e.target.closest('#shelf'))$$('.tile')[active].focus({preventScroll:true});
 }
});
let touch;
hero.addEventListener('touchstart',e=>{touch=e.touches.length===1&&cinema.hidden?e.touches[0]:null},{passive:true});
hero.addEventListener('touchend',e=>{
 if(!touch)return;
 const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
 if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*2)turn(dx<0?1:-1);
 touch=null;
},{passive:true});
addEventListener('DOMContentLoaded',()=>{
 lang(q.get('lang')==='en');track();
 if(['#lab','#detail','#about'].includes(location.hash))$(location.hash).scrollIntoView({behavior:'instant'});
});
