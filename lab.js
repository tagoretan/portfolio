(()=>{
  const moves={
    slip:[['脱刃侧摔','Lost the edge'],['越往弯里压，板反而越往外滑。回放里，人和板分别朝两个方向摔出去。','Your body leans in as the board slides out. Watch the rider and board go in opposite directions.']],
    save:[['极限救回','Recovered'],['短暂松开板刃、收腿，再把重心带回板上。我给这个瞬间单独做了反馈，让玩家知道自己救回了这一弯。','Ease off and tuck briefly to get back over the board. A recovery cue makes that small victory visible.']],
    catch:[['反向卡刃','Caught an edge'],['雪板还在横滑就急着反拧，另一侧板刃突然咬住雪面。板停了，人还在往前。','Twist while the board is slipping and the other edge bites into the snow. The board stops. You don’t.']]
  };
  const clip=$('#clip'),seen=new Set(),options=$$('#decisions button');
  let current='',error=false;
  function render(){
    options.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cut===current)));
    $('#count').textContent=String(seen.size).padStart(2,'0')+' / 03';
    $('#outcome').textContent=error?tr('加载失败，请重试','Could not load clip'):current?tx(moves[current][0]):tr('选择动作，看看结果','Choose a move');
    clip.controls=Boolean(current);
    $('#lesson').textContent=current?tx(moves[current][1]):tr('我想让玩家看懂自己为什么摔倒，下一趟就有机会把这个弯救回来。','A fall should tell you what went wrong, so you can save the same turn next time.');
    $('#edit span').textContent=error?tr('重试','Retry'):current?tr('再看一次','Replay'):tr('看第一段','Play first clip');
  }
  function play(k){
    if(current!==k||error){clip.src='media/'+k+'.mp4';current=k;error=false}
    clip.currentTime=0;
    render();
    clip.play().catch(e=>{if(e.name!=='AbortError'&&current===k&&clip.error){error=true;render()}});
  }
  clip.onplaying=()=>{seen.add(current);render()};
  clip.onerror=()=>{error=true;render()};
  options.forEach(b=>b.onclick=()=>play(b.dataset.cut));
  $('#edit').onclick=()=>play(current||'slip');
  window.refreshLab=render;
  render();
})();
