const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
let en=false,active=0;
const tr=(cn,us)=>en?us:cn, tx=p=>p[en?1:0], icon=k=>'<svg aria-hidden="true"><use href="#i-'+k+'"/></svg>';
const tdLink='https://www.bilibili.com/video/BV1aJNhzBE6q/';
const works=[
 {title:['滑雪全靠脸','Faceplant'], art:'snow', category:['3D 单板滑雪 / 个人开发 / 键盘与触屏','3D snowboarding / Solo / Keyboard & touch'],
  pitch:['雪板负责滑，脸负责刹。你会先冲过终点，还是先集齐十种摔法？','Race to the finish or collect all ten ways to wipe out. Your board does the riding. Your face does the braking.'],
  video:'faceplant.mp4',poster:'media/trailer.jpg',hover:'glide.mp4',
  note:['摔倒之后，为什么还想再滑一趟？','Why take another run after a wipeout?'],
  parts:[['我给自己定了三个目标。新手摔倒会觉得好笑，熟手能在失控前救回来，高手能把一道弯滑得漂亮。所以我把摔倒也做成了进度。第一次被追尾、飞出雪道或撞上学员，都会留下一枚印章。','I wanted beginners to laugh at a fall, regulars to enjoy a last-second save, and experts to chase the perfect carve. So a fall can be progress too. Each new kind of wipeout leaves a stamp.'],'media/stamps.jpg',
  ['第一个坑就能暴露一个问题。按早了和完全没按，看起来都像是同一次摔倒。玩家看得出自己摔了，却不知道下次要改什么。','An early tuck and a missed tuck can look like the same mistake. You could tell you’d fallen, but not what to change.'],'media/carve.jpg',
  ['我把吸震单独拆出来练。先慢速，再原速。按早、按晚、按住太久和没按各有一条提示，失败后可以只重练这一小段。想看完整动作，滑行时按 V 就能回放最近一次摔倒。','I isolated the dip in a drill, first slow, then at full speed. Early, late, held and missed inputs each get a different hint. You can retry just that section, or press V during a run to replay the last fall.']]},
 {title:['梁山泊','Liangshan'],art:'fort',category:['3D 策略战棋 / 个人开发 / 电脑端','3D tactics / Solo / Desktop'],
  pitch:['修一座桥，救一位好汉。你给粮车铺的近路，可能也给敌军开了门。','Build a bridge. Rescue an outlaw. A shortcut for your supply carts could let the enemy in.'],
  video:'charge.mp4',hover:'charge.mp4',
  note:['一座桥，能改变一场仗吗？','Can one bridge change a battle?'],
  parts:[['我想让玩家第一次改地图时，就能看见自己做的决定会怎样影响战斗。打开「山寨试建」，在西洲和主岛间搭一座桥，观察敌军路线，再撤销比较。','I wanted the first edit to a map to have a visible tactical consequence. In the builder, add a bridge from the western bank to the island. Watch the enemy route change, then undo it.'],'media/defend.jpg',
  ['试防直接读取这张草图的副本。可以搭桥、设渡，也可以在二龙山两峰间架索桥。打完发现不对，回去改就好，正式战役的存档会保留。','A defense test uses a copy of your draft. Add a ferry or link two peaks with a rope bridge. Return and revise after a bad fight without touching your campaign save.'],'media/quest.jpg',
  ['在战役里，屋舍、山水与江湖人物都参与选择。限时救人时，是分兵去取证，还是先把人救出来？','In the campaign, terrain meets character choices. With a rescue deadline looming, do you split the party to find evidence, or save the prisoner first?']]},
 {title:['终场哨协议','Final Whistle Protocol'],art:'whistle',category:['足球经营 / 肉鸽构筑 / 电脑端','Football management / Roguelite / Desktop'],
  pitch:['签下一份危险的世界杯合约。选球队、开黑箱，让一届大赛成为一局冒险。','Sign a dangerous World Cup contract. Pick a team, open the black box and build your way through the tournament.'],
  note:['把一届世界杯压缩成一局肉鸽','A World Cup in one roguelite run'],
  parts:[['足球经理游戏常常要花许多赛季经营一支球队。我把时间缩到一届世界杯，把开局的第一道选择变成一份有代价的合约。','I wanted one tournament to be a complete run. It starts with a contract that comes at a price.'], 'media/whistle.webp',
  ['我用 Cursor 和 Codex 辅助开发了这个 React 原型。球队、能力构筑、比赛和结算串成一局，浏览器会记住解锁记录。输掉一场比赛之后，也可以带着新的选择再开始。','I prototyped the React game with Cursor and Codex. Team selection, abilities, fixtures and settlement form a run. The browser remembers unlocks, so even a lost tournament can change the next one.']]},
 {title:['火力全开','Full Barrage'],art:'tower',category:['多人塔防 / Y3 编辑器 / 上架测试','Co-op defense / Y3 Editor / Beta'],
  pitch:['守住阵地，击杀升级。和队友一起，把一局局随机选择拼成自己的流派。','Defend the line with friends. Turn kills into upgrades and find a build in each run.'],
  link:tdLink,note:['从做编辑器，到用它做一款游戏','From building an editor to shipping with it'],
  parts:[['参与 Y3 编辑器设计后，我又以个人创作者的身份打开了它。换到创作者这一侧，我要解决的是第一波敌人从哪里来，玩家什么时候第一次得到升级，以及队友之间怎么配合。','After working on the Y3 editor, I used it as an independent creator. This time my questions were about the first wave, the first upgrade and how players could help each other.'],'media/td.jpg',
  ['从敌人配置、击杀升级到流派构筑，我独立完成了这款多人塔防。2025 年 5 月作品在 KK 对战平台上架测试。B 站留存的 35 秒实机片段标题为《龙城飞将》。','I built the waves, upgrade choices and build system for this multiplayer defense game. It reached beta on KK in May 2025. The 35-second gameplay clip is titled 龙城飞将 on Bilibili.']]}
];
const career=[
 ['字节跳动 · Zero36','ByteDance · Zero36','2025.08','2026.12','负责卡牌编辑器的产品规划和版本推进，设计 AI 配卡与多轮改卡的使用流程。','Card editor product planning, AI-assisted configuration and iterative editing.'],
 ['昆仑万维 · Isla Party','Kunlun · Isla Party','2024.03','2025.06','负责 3D 派对游戏的地图发布、更新和存档流程，参与创作者等级与关卡工具设计。','Map publishing, updates, saves and creator tools for a 3D party game.'],
 ['网易 · Y3 编辑器','NetEase · Y3 Editor','2022.10','2023.10','参与 AI 创作专区建设，设计文本转语音、资源消耗与创作者等级相关功能。','Built creator workflows for text-to-speech, resource costs and creator progression.'],
 ['狂热网络 · Whispers','Whispers','2021.03','2022.10','负责七个互动故事的设计和上线推进，主导 UGC 剧情编辑器前期策划。','Designed and shipped seven interactive stories and led early planning for a UGC narrative editor.']
];
const viewer=$('#viewer'),stage=$('#stage');
function button(k,name,action,style='dark'){
 let b=document.createElement(action==='link'?'a':'button');b.className='btn '+style;b.title=name;b.setAttribute("aria-label",name);b.innerHTML=icon(k)+name;
 if(action==='link'){b.href=tdLink;b.target='_blank';b.rel='noopener noreferrer'}else b.onclick=()=>openWork(action);
 return b
}
function actions(root,notes=true){
 const w=works[active];root.replaceChildren();
 if(w.link)root.append(button('play',tr('B 站实机 · 35 秒','Watch on Bilibili'),'link','hot'));
 if(w.video)root.append(button('play',active===0?tr('实机预告','Trailer'):tr('战斗演示','Combat clip'),'video','hot'));
 if(notes)root.append(button('book',tr('设计手记','Design notes'),'notes',w.link||w.video?'dark':'hot'));
 if(active===0&&notes)root.append(button('film',tr('互动回放','Replay lab'),'lab','more'));
}
function select(i,update=true){
 const w=works[i];active=i;
 if($('#art').lastElementChild.getAttribute('src')!=='media/'+w.art+'.webp'){
  const img=new Image();img.alt='';img.className='hide';img.onload=()=>{if(active!==i)return;const box=$('#art');box.append(img);img.getBoundingClientRect();img.classList.remove('hide');setTimeout(()=>{if(img.parentElement)while(img.previousElementSibling)img.previousElementSibling.remove()},560)};img.src='media/'+w.art+'.webp'
 }
 $('#title').textContent=tx(w.title);$('#title').classList.toggle('long',i===2);$('#kicker').textContent=w.title[en?0:1].toUpperCase();
 $('#tags').innerHTML=tx(w.category).split(' / ').map(v=>'<span>'+v+'</span>').join('<i></i>');
 $('#pitch').textContent=tx(w.pitch);
 actions($('#go'));
 $$('.tile').forEach((t,k)=>t.setAttribute('aria-pressed',k===i));
 if(update){
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('.copy').animate([{opacity:.3,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:320});
  if(scrollY>35)window.scrollTo({top:0,behavior:'instant'});
  setQuery('game',w.art,'games');
 }
}
function setQuery(k,v,hash){try{const u=new URL(location.href);u.searchParams.set(k,v);if(hash)u.hash=hash;history.replaceState(null,'',u.href)}catch{}}
function shelf(){
 $('#shelf').replaceChildren();
 works.forEach((w,i)=>{
 const b=document.createElement('button');b.className='tile';b.innerHTML='<img alt="" src="media/'+w.art+'.webp"><strong>'+tx(w.title)+'</strong>'+icon(w.link||w.video?'film':'book');
 b.onclick=()=>select(i);b.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const k=(i+(e.key==='ArrowRight'?1:3))%4;select(k);$$('.tile')[k].focus({preventScroll:true})}};
 if(w.hover&&matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches&&!navigator.connection?.saveData){
 let v,wait;b.onmouseenter=()=>{wait=setTimeout(()=>{if(!v){v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.src='media/'+w.hover;v.onplaying=()=>v.classList.add('ready');b.append(v)}v.play().catch(()=>{})},380)};
 b.onmouseleave=()=>{clearTimeout(wait);if(v){v.pause();v.classList.remove('ready')}}}
 $('#shelf').append(b)
 })
}
function openWork(mode){
 if(mode==='lab'){location.hash='lab';$('#lab').scrollIntoView();return}
 const w=works[active],name=tx(w.title);
 stage.replaceChildren();viewer.className=mode;
 $('#modalTitle').textContent=name+'   /   '+(mode==='notes'?tr('设计手记','Design notes'):tr('游戏实机','Gameplay'));
 if(mode==='notes'){
 stage.innerHTML='<div class="eyebrow">'+w.title[1].toUpperCase()+'</div><h2>'+tx(w.note)+'</h2>'+w.parts.map(p=>typeof p==='string'?'<img src="'+p+'" alt="'+name+'">':'<p>'+tx(p)+'</p>').join('')+'<div class="actions"></div>';
 actions(stage.lastElementChild,false);
 }else if(mode==='video'){
 const v=document.createElement('video');v.src='media/'+w.video;v.controls=true;v.playsInline=true;if(w.poster)v.poster=w.poster;stage.append(v);v.play().catch(()=>{});
 }
 if(!viewer.open)viewer.showModal();stage.scrollTop=0
}
viewer.onclose=()=>stage.replaceChildren();
$('#close').onclick=()=>viewer.close();
viewer.addEventListener('click',e=>{if(e.target===viewer) viewer.close()});
const q=new URL(location.href).searchParams;active=Math.max(0,works.findIndex(w=>w.art===q.get('game')));
function lang(v){
 en=v;document.documentElement.lang=v?'en':'zh-CN';document.body.classList.toggle('en',en);
 $$('[data-en]').forEach(n=>{if(!n.dataset.zh)n.dataset.zh=n.textContent;n.textContent=tr(n.dataset.zh,n.dataset.en)});
 $('#locale span').textContent=tr('EN','中文');$('#locale').ariaLabel=tr('Switch to English','切换到中文');
 $('#career').innerHTML=career.map(c=>'<div class="job"><div><b>'+tx(c)+'</b><time>'+c[2]+' – '+c[3]+'</time></div><p>'+tr(c[4],c[5])+'</p></div>').join('');
 shelf();select(active,false);window.refreshLab?.()
}
lang(q.get('lang')==='en');$('#locale').onclick=()=>{lang(!en);setQuery('lang',tr('zh','en'))};
function track(){ $('#top').classList.toggle('filled',scrollY>27||$('#nav').classList.contains('open'));let n=scrollY+innerHeight>=document.documentElement.scrollHeight-4?2:$('#about').getBoundingClientRect().top<innerHeight*.45?2:$('#lab').getBoundingClientRect().top<innerHeight*.45?1:0;$$('nav a').forEach((a,i)=>a.classList.toggle('on',n===i)) }
function menu(open){$('#nav').classList.toggle('open',open);$('#burger').setAttribute('aria-expanded',open);track()}
$('#burger').onclick=()=>menu(!$('#nav').classList.contains('open'));$$('header a').forEach(a=>a.addEventListener('click',()=>menu(false)));
addEventListener('scroll',track,{passive:true});addEventListener('resize',track);addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});track()
