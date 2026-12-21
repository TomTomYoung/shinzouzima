// Run the actual controller with a small DOM adapter. No network, browser or test dependencies.
// Set DRAW=1 with @napi-rs/canvas installed to exercise the 2-D renderer as well.
const fs=require('node:fs'),path=require('node:path'),test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const scripts=[...read('index.html').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1].split('?')[0]);
function run(capacity=0,transitions=false){
  let time=0,raf,store={},handlers={},serial=0;
  const pending=new Map();
  function runTimer(){
    assert.equal(pending.size,1);
    const [id,t]=pending.entries().next().value;
    pending.delete(id);time+=t.delay;t.fn()
  }
  const mocks=new Proxy({createLinearGradient(){return {addColorStop(){}}}},{get:(o,k)=>o[k]||(()=>{})});
  const canvas=(width,height)=>process.env.DRAW?require('@napi-rs/canvas').createCanvas(width,height):{getContext:()=>mocks};
  const element=()=>({
    innerHTML:'',open:false,style:{setProperty(){}},dataset:{},classList:{add(){},remove(){},toggle(){}},
    showModal(){this.open=true},close(){this.open=false},addEventListener(){},querySelectorAll(){return []}
  });
  const nodes=Object.fromEntries(['screen','stage','scenery','targets','modal','mapinfo','notice','memo'].map(k=>[k,element()]));
  if(transitions)for(const id of ['curtain','chapter-card','chapter-no','chapter-title'])nodes[id]={...element(),hidden:id==='curtain'};
  nodes.world=canvas(512,288);nodes.world.addEventListener=()=>{};
  const players=new Map();
  const copy={clientHeight:capacity,clientWidth:1,scrollWidth:1,get scrollHeight(){return this.textContent.length}};
  const select=selector=>{
    if(selector==='.copy')return copy;
    if(!selector.includes('listen:'))return element();
    if(!players.has(selector))players.set(selector,{...element(),getAttribute(k){return this[k]},setAttribute(k,v){this[k]=v}});
    return players.get(selector)
  };
  const document={getElementById:k=>nodes[k]||null,documentElement:element(),querySelector:select,
    createElement:k=>k==='canvas'?canvas(512,288):element(),addEventListener(k,h){handlers[k]=h}};
  const window=element();
  window.addEventListener=(k,h)=>handlers[k]=h;
  const env=vm.createContext({document,window,performance:{now:()=>time},localStorage:{
    setItem:(k,v)=>store[k]=v,getItem:k=>store[k]||null
  },requestAnimationFrame:f=>{raf=f},setInterval(){},clearInterval(){},setTimeout(fn,delay){pending.set(++serial,{fn,delay});return serial},
    clearTimeout(k){pending.delete(k)},console});
  function tick(dt=50){time+=dt;raf(time)}
  function boot(){for(const f of scripts)vm.runInContext(read(f),env,{filename:f})}
  boot();
  const state=()=>JSON.parse(store['shinzouzima.1.auto']);
  const text=()=>nodes.modal.open?nodes.modal.innerHTML:nodes.screen.innerHTML+nodes.targets.innerHTML;
  const button=(match)=>[...text().matchAll(/data-action="([^"]+)"/g)].map(m=>m[1]).find(k=>match.test(k));
  const click=(k,skip=false)=>{
    if(!skip)assert.ok(text().includes('data-action="'+k+'"'),k+' missing in '+text().slice(0,430));
    time+=280;handlers.click({target:{closest:()=>({dataset:{action:k}})}})
  };
  const step=(...cmds)=>cmds.forEach(k=>click(k));
  const choose=(id)=>{click(id);for(let i=0;i<77&&nodes.targets.innerHTML;i++)tick()};
  return {nodes,state,click,button,text,step,tick,choose,env,handlers,pending,runTimer,copy}
}
test('auto reads the preceding text or figure, enters each of the 26 scenes and waits for an explicit exit',()=>{
  const {step,tick,click,env,state,text,button,pending,runTimer}=run();
  const {gates}=vm.runInContext('Book',env);
  assert.equal(gates.length-1,26);
  for(const [id,pos] of gates.entries()){
    if(!id)continue;
    click('jump:'+(pos-1),true);
    step('auto');runTimer();
    assert.equal(state().pos,pos);
    assert.match(text(),/探索へ/);
    assert.doesNotMatch(text(),/この辺を見る/);
    runTimer();
    assert.equal(state().active,id);
    assert.equal(pending.size,0);
    assert.equal(button(/^(auto|fast|next)$/),undefined);
    tick(60000);assert.equal(state().pos,pos);
    step('advance');assert.equal(state().active,0);assert.equal(state().pos,pos+1);
    assert.equal(pending.size,0)
  }
});
test('review and resume keep the exploration state, including new topics',()=>{
  const {step,click,env,state,text,runTimer,handlers,pending}=run();
  const pos=vm.runInContext('Book.gates[1]',env);
  click('jump:'+pos,true);
  step('next','person:1','talk:1:base','reply','endpanel');
  assert.doesNotMatch(text(),/新しい話題/);
  step('object:1','endpanel');
  assert.match(text(),/新しい話題/);
  handlers.keydown({key:'Escape',preventDefault(){}});
  assert.equal(state().active,0);assert.equal(state().pos,pos);
  step('auto');runTimer();
  assert.equal(state().active,1);assert.equal(pending.size,0);
  step('menu','home','resume');assert.match(text(),/新しい話題/);
  step('person:1','talk:1:extra','reply','endpanel');
  assert.doesNotMatch(text(),/新しい話題/);
  step('advance');assert.equal(state().pos,pos+1)
});
test('fast forward enters all 26 scenes and stops at chapter starts and the final screen',()=>{
  const {step,tick,click,env,state,button,nodes}=run();
  const {gates,starts,pages}=vm.runInContext('Book',env);
  for(const pos of [...gates.slice(1),...starts.slice(2),pages.length-1]){
    click('jump:'+(pos-1),true);
    step('fast');tick(101);tick(500);
    if(pages[pos-1].gate){ // 第11章末の図18からは、探索を終えて第12章へ移る
      assert.equal(state().active,pages[pos-1].gate);
      step('advance');tick(500)
    }
    assert.equal(state().pos,pos);
    assert.equal(state().best,pos);
    assert.equal(state().ended,false);
    if(pages[pos].gate){
      assert.equal(state().active,pages[pos].gate);
      assert.equal(button(/^fast$/),undefined);
      step('leave');assert.equal(state().pos,pos);
      step('fast');tick(110);assert.equal(state().active,pages[pos].gate);
      step('advance');assert.equal(state().pos,pos+1);continue
    }
    if(pos!==pages.length-1){
      step('fast');tick(110);assert.equal(state().pos,pos+1)
    }
  }
  assert.ok(!nodes.modal.open);
  step('next');assert.ok(state().ended&&nodes.modal.open)
});
test('fast forward is silent, interruptible, and mutually exclusive with auto',()=>{
  const {step,tick,state,text,env,handlers}=run(),sources=audio(env);
  step('new','volume','auto','fast');
  assert.match(text(),/data-action="fast"[^>]*class="playing"/);
  assert.doesNotMatch(text(),/class="playing" data-action="auto"/);
  for(let i=0;i<14;i++)tick(110);
  assert.equal(state().pos,14);assert.equal(sources.length,0);
  handlers.pointerdown();tick(600);assert.equal(state().pos,14);
  handlers.pointerup();step('fast');tick(600);assert.equal(state().pos,14);
  step('fast');tick(120);step('next');tick(500);assert.equal(state().pos,15);
  step('fast','history');tick(900);assert.equal(state().pos,15);
  assert.match(text(),/listen:1\.15/);
  step('close','fast','auto');tick(150);assert.equal(state().pos,15);
  assert.match(text(),/class="playing" data-action="auto"/);
  step('fast');handlers.blur();tick(600);assert.equal(state().pos,15);
  step('fast');env.document.hidden=true;handlers.visibilitychange();
  env.document.hidden=false;handlers.visibilitychange();tick(600);assert.equal(state().pos,15)
});
test('hold Ctrl to advance, release to stop, ignore shortcuts and repeats at an entrance',()=>{
  const {step,tick,state,env,handlers,click}=run();
  const ctrl={key:'Control',ctrlKey:true};
  step('new');handlers.keydown(ctrl);tick(180);handlers.keyup(ctrl);tick(500);
  handlers.keydown(ctrl);handlers.keydown({key:'s',ctrlKey:true});tick(600);handlers.keyup(ctrl);
  assert.equal(state().pos,0);
  handlers.keydown(ctrl);tick(310);tick(120);tick(120);handlers.keyup(ctrl);tick(300);
  assert.equal(state().pos,2);
  const pier=vm.runInContext('Book.gates[2]',env);
  click('jump:'+(pier-1),true);handlers.keydown(ctrl);tick(310);tick(120);
  handlers.keydown({...ctrl,repeat:true});tick(600);tick(200);handlers.keyup(ctrl);
  assert.equal(state().pos,pier);
  assert.equal(state().active,2);handlers.keydown(ctrl);tick(600);tick(500);handlers.keyup(ctrl);
  assert.equal(state().active,2)
});
test('cover, save/load, walking through five steps, dialogue, notebook, replay and return',()=>{
  const {step,text,state,click,choose,nodes,tick}=run();
  step('new');assert.match(text(),/空と海/);step('next','back','menu','save','store:1','menu','shelf','sample:2');
  assert.equal(nodes.stage.dataset.mode,'field');
  step('lab','seek:1','seek:2');
  for(let i=1;i<=5;i++){
    for(let t=0;t<8;t++)tick();
    assert.ok(nodes.mapinfo.textContent.includes(i+' 歩'));
  }
  assert.equal(state().progress[2].step,5);
  step('lab','seek:3');for(let t=0;t<41;t++)tick();assert.equal(state().progress[2].step,0);
  choose('person:0');step('talk:0:bonus');assert.match(text(),/おかえり/);
  step('menu','save','store:2','reply');assert.match(text(),/ただいま/);
  step('menu','load','restore:2');assert.match(text(),/おかえり/);
  step('reply','endpanel','notes','notes:1');assert.match(text(),/ただいま/);
  step('close','advance');assert.match(text(),/ほかのも取って/);
  const before=state();step('menu','visits','replay:2');choose('object:0');step('endpanel','leave');
  assert.deepEqual(state(),before);
  step('menu','load','restore:1');assert.match(text(),/空と海/);
  click('menu');click('home');assert.match(text(),/つづきから/);step('resume');assert.match(text(),/空と海/)
});
test('all chapters reached by advancing from the opening to the end, then all 26 scenes replayed',()=>{
 const {step,text,state,click,choose,nodes,button,env,tick}=run();
 const pages=vm.runInContext('Book.pages',env);
 step('new');let n=0,seen=0,art=0,count=0,budget=6000;
 do{
   let f=state();assert.ok(--budget>0,"controller did not advance at page "+f.pos);
   if(nodes.modal.open)break;
   if(button(/^fig:/))art++;
   if(pages[f.pos].gate){
     assert.match(text(),/探索へ/);
     n++;step('next');assert.equal(state().active,n);
     const who=vm.runInContext('SCENES['+n+']',env);
     const labs=vm.runInContext('Lab.size('+n+')',env);
     if(labs){
       step('lab');for(let j=0;j<labs;j++){step('seek:'+j);if(!button(/^endpanel$/)){for(let t=0;t<41;t++)tick();step('lab')}}
       step('endpanel')
     }else{
       assert.equal(n,1);assert.equal(button(/^lab$/),undefined)
     }
     for(let i=0;i<who.spots.length;i++){
       choose('object:'+i);step('endpanel');seen++;
     }
     for(let i=0;i<who.people.length;i++){
       choose('person:'+i);step('talk:'+i+':base','reply','person:'+i,'talk:'+i+':extra','reply','endpanel');count+=2;
     }
     step('advance');assert.equal(state().pos,f.pos+1);continue
   }
   click('next')
 }while(!nodes.modal.open);
 assert.equal(n,26);assert.equal(art,54);assert.equal(count,80);assert.equal(seen,94);
 assert.equal(state().ended,true);assert.match(text(),/fig:G55/);
 step('visits');for(let i=1;i<=26;i++){step('replay:'+i,'leave','menu','visits')}
 step('close','next','fig:G55');assert.match(text(),/巻末へ/)
});
test('paper experiments, all cue references and 52 background definitions draw without invalid inputs',()=>{
 const {env}=run();
 vm.runInContext('for(let i=0;i<=51;i++) Art.draw(document.getElementById("world"),i,1,120,.5,0);for(let s of SCENES.slice(1)) for(let p of s.people) Art.icon(document.createElement("canvas"),p.name,s.id);',env)
});

// Check Web Audio scheduling and routing without requiring a sound card.
function audio(env){
  const sources=[];
  const parameter={setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}};
  const node=()=>({
    connect(dest){this.dest=dest},disconnect(){this.dest=null},
    start(time){this.time=time;sources.push(this)},stop(end){this.end=end},
    frequency:parameter,gain:{...parameter,value:1}
  });
  env.window.AudioContext=class{
    currentTime=0;sampleRate=8000;destination={};state='running';
    createGain=node;createOscillator=node;createBufferSource=node;
    resume(){return Promise.resolve()}
    createBuffer(channels,n){return {getChannelData(){return new Float32Array(n)}}}
  };
  return sources
}
test('can sound plays only on request while muted, and only from history',()=>{
  const {step,env,state,text,click}=run(),sources=audio(env);
  step('new');
  for(let i=0;i<13;i++)step('next');
  step('history');assert.doesNotMatch(text(),/listen:|音の履歴/);
  step('close','next');
  const before=state();
  assert.match(text(),/それを開けて自分で飲んだ/);
  assert.doesNotMatch(text(),/もう一度|地の文|class="cue"|<footer>|listen:|音を聞く|プシュッ/);
  click('listen:1.15',true);
  assert.equal(sources.length,0);
  step('history','listen:1.15');
  assert.equal(sources.length,1);
  assert.ok(Math.abs(sources[0].end-.21)<1e-6);
  const route=sources[0].dest.dest;
  assert.ok(route.gain.value>0&&route.gain.value<.5);
  sources[0].onended();assert.equal(route.dest,null);
  step('sounds');
  assert.match(text(),/プシュッ。透子が右の缶を開けた。/);
  assert.doesNotMatch(text(),/listen:3\.42|四つ目の音/);
  click('listen:3.42',true);assert.equal(sources.length,1);
  step('listen:1.15','close');
  assert.equal(sources[1].dest.dest.dest,null);
  assert.deepEqual(state(),before);assert.match(text(),/音なし/);
  step('back','next');assert.equal(sources.length,2);
  step('volume','back','next');assert.equal(sources.length,3);
  assert.doesNotMatch(text(),/聞き直す|listen:/);
  step('history');
  assert.match(text(),/聞き直す/);
  step('listen:1.15','close','next');assert.equal(sources[3].dest.dest.dest,null)
});
test('all sounds are available in history without signalling clues during reading',()=>{
  const {env,click,step,text,state}=run(),sources=audio(env);
  const ids=vm.runInContext('Object.keys(Sound.cues)',env);
  for(const id of ids){
    const at=vm.runInContext('Book.parts.get("'+id+'")',env);
    click('jump:'+at,true);
    assert.doesNotMatch(text(),/listen:|<footer>|聞き直す|音を聞く/);
    const reading=text().split('<section id="reading">')[1];
    assert.match(reading,/class="copy"/);
    assert.doesNotMatch(reading,/data-action="(?:auto|back|volume|history)"/);
    step('history');
    assert.ok(text().includes('data-action="listen:'+id+'"'));
    step('sounds');
    assert.equal((text().match(/data-action="listen:/g)||[]).length,ids.indexOf(id)+1);
    step('close')
  }
  const before=state();
  step('history','sounds','listen:9.32');
  assert.equal(sources[1].time-sources[0].time,12);
  const last=sources.at(-1);
  step('listen:19.41');
  assert.equal(last.dest.dest.dest,null);
  last.onended(); // The previous sound must not stop the new one.
  assert.ok(sources.at(-1).dest.dest.dest);
  const count=sources.length;
  step('listen:19.41');
  assert.equal(sources.length,count);assert.equal(sources.at(-1).dest.dest.dest,null);
  step('close');
  assert.deepEqual(state(),before)
});
test('sound history uses the revisited scene and preview ends before returning to the current day',()=>{
  const {env,step,state,text,click}=run(),sources=audio(env);
  click('jump:'+vm.runInContext('Book.parts.get("48.51")',env),true);
  const before=state();
  step('menu','visits','replay:1','menu','history','sounds');
  assert.match(text(),/listen:1\.15/);
  assert.doesNotMatch(text(),/listen:3\.42|listen:48\.51/);
  step('listen:1.15','close','leave');assert.equal(sources[0].dest.dest.dest,null);
  assert.deepEqual(state(),before);
  step('history','sounds');assert.match(text(),/listen:48\.51/)
});

test('small windows retain the visible fragment across save, history, reverse and auto',()=>{
  const {step,state,copy,env,text,runTimer,handlers}=run(18);
  const first=vm.runInContext('STORY[1][0]',env);
  step('new');const a=copy.textContent;assert.ok(a.length<first.length);
  step('history');assert.ok(text().includes(a));assert.ok(!text().includes(first));step('close');
  step('next');const b=copy.textContent;
  assert.equal(state().pos,0);assert.equal(state().offset,a.length);
  step('menu','save','store:1');runTimer();step('back');assert.equal(copy.textContent,a);
  step('menu','load','restore:1');assert.equal(copy.textContent,b);
  copy.clientHeight=180;handlers.resize();assert.equal(copy.textContent,first);
  copy.clientHeight=18;handlers.resize();assert.equal(copy.textContent,b);
  let shown=a+b,last=b;step('auto');
  do{runTimer();if(state().pos===0){last=copy.textContent;shown+=last}}while(!state().pos);
  assert.equal(shown,first);
  step('back');assert.equal(copy.textContent,last);
});
test('a multi-screen exploration entrance is available only after the last fragment',()=>{
  const {click,step,env,copy,state,runTimer,text,pending}=run(23);
  const {gates,pages}=vm.runInContext('Book',env);
  const anchor=gates[3];
  click('jump:'+anchor,true);
  let seen=copy.textContent;
  step('history');assert.doesNotMatch(text(),/replay:3"/);step('close');
  step('auto');
  for(let i=0;i<12&&!state().active;i++){
    runTimer();
    if(!state().active)seen+=copy.textContent
  }
  assert.equal(seen,pages[anchor].text);assert.equal(state().active,3);assert.equal(pending.size,0);
  step('leave');assert.ok(seen.endsWith(copy.textContent));step('next');assert.equal(state().active,3);
  step('advance');assert.equal(state().pos,anchor+1);
});

test('fast forward displays the first fragment before stopping at a split entrance',()=>{
  const {click,step,env,copy,state,tick}=run(22);
  const {gates,pages}=vm.runInContext('Book',env);
  const pos=gates[3];
  click('jump:'+(pos-1),true);step('fast');
  for(let j=0;j<32&&state().pos<pos;j++)tick(105);
  assert.equal(state().pos,pos);assert.equal(state().active,0);
  assert.ok(pages[pos].text.startsWith(copy.textContent));
  for(let j=0;j<32&&!state().active;j++)tick(105);
  assert.equal(state().active,3);assert.equal(state().pos,pos)
});

test('inline names follow the reveal in reading and history, keeping raw offsets and staging anonymous voices',()=>{
  const {click,text,step,env}=run();
  const jump=id=>click('jump:'+vm.runInContext('Book.parts',env).get(id),true);
  jump('1.12');
  assert.match(text(),/class="speaker">？？？<\/b>「たままろー、どっちがいい？」/);
  assert.doesNotMatch(text(),/透子|data-cast="toko"/);
  step('next');
  assert.match(text(),/内藤透子/);assert.doesNotMatch(text(),/class="speaker"/);
  jump('1.16');
  assert.match(text(),/class="speaker">透子<\/b>「残念アタシ用でしたー」/);
  step('history');
  assert.match(text(),/？？？<\/b>「たままろー/);
  assert.match(text(),/透子<\/b>「残念/);
  step('close');jump('29.60');
  assert.match(text(),/透子<\/b>「拾うよ」.*さゆ子<\/b>「私が」/);
  jump('20.33');assert.doesNotMatch(text(),/class="speaker"/);
});
test('chapter one illustrations follow the writing and the deck postcard turns over',()=>{
  const {click,text,step,state,env}=run();
  const parts=vm.runInContext('Book.parts',env);
  for(const [p,key] of [[37,null],[38,'postcard'],[39,'postcard'],[40,null],[113,'address'],[114,'notes'],[118,'notes'],[119,null]]){
    click('jump:'+parts.get('1.'+p),true);
    assert.equal(text().match(/data-event="(\w+)"/)?.[1]||null,key)
  }
  step('menu','shelf','sample:1');
  assert.doesNotMatch(text(),/遠くを見る|data-action="lab"/);
  step('object:0');assert.match(text(),/class="vantage hills"/);
  step('endpanel','object:1');assert.match(text(),/data-event="canopy"/);
  step('endpanel','object:2');assert.match(text(),/data-event="notes"/);
  step('flip');assert.ok(state().progress[1].panel.reverse);assert.match(text(),/data-event="address"/);
  assert.ok(vm.runInContext('Book',env).valid(state()));
  step('flip','endpanel','person:0');
  assert.match(text(),/topic-stage/);assert.match(text(),/data-cast="tsukuko"/);
  assert.doesNotMatch(text(),/data-cast="tamamaro"|talk:0:extra/);
  step('talk:0:base');assert.match(text(),/玉麻呂<\/b>「お姉ちゃん、切手持ってる？/);
  step('reply');assert.match(text(),/憑子<\/b>「持ってるけど。/);
  step('person:0');assert.match(text(),/topic base heard/);assert.match(text(),/talk:0:extra/);
});
test('music and effects share the raised master gain and still respect mute',()=>{
  const {env}=run(),sources=audio(env),sound=vm.runInContext('Sound',env);
  sound.set(.45);sound.play(sound.cues['1.15'][1]);
  const mix=sources[0].dest.dest.dest;
  assert.ok(Math.abs(mix.gain.value-.63)<1e-6);
  sound.set(0);assert.equal(mix.gain.value,0);
  sound.play(sound.cues['1.15'][1]);assert.equal(sources.length,1)
});

test('47 chapter changes fade out before committing and show the next chapter exactly once',()=>{
  const {click,step,tick,nodes,state,env,pending}=run(0,true);
  const {starts,pages,titles}=vm.runInContext('Book',env);
  assert.equal(titles.length,49);
  for(let c=2;c<=48;c++){
    const pos=starts[c];
    click('jump:'+(pos-1),true);
    step('next');
    if(pages[pos-1].gate){
      assert.equal(state().active,pages[pos-1].gate);
      assert.ok(nodes.curtain.hidden);
      step('advance')
    }
    assert.ok(nodes.screen.inert&&!nodes.curtain.hidden);
    assert.ok(titles[c]);assert.equal(nodes['chapter-title'].textContent,titles[c]);
    tick(230);assert.ok(nodes.curtain.style.opacity>0&&nodes.curtain.style.opacity<1);
    assert.equal(state().pos,pos-1);
    tick(210);assert.equal(state().pos,pos);assert.equal(nodes.curtain.style.opacity,1);
    tick(600);assert.equal(nodes['chapter-card'].style.opacity,1);
    tick(1000);assert.equal(nodes['chapter-card'].style.opacity,0);
    assert.ok(nodes.curtain.style.opacity>0&&nodes.curtain.style.opacity<1);
    tick(400);assert.ok(nodes.curtain.hidden&&!nodes.screen.inert);
    assert.equal(state().pos,pos);assert.equal(state().active,0);
    assert.equal(pending.size,0)
  }
});
test('chapter cards hold auto, stop fast and consume the skip even before the cut',()=>{
  const {click,step,tick,handlers,nodes,state,env,pending,runTimer}=run(0,true);
  const pos=vm.runInContext('Book.starts[2]',env);
  click('jump:'+(pos-1),true);
  step('auto');runTimer();tick(900);
  assert.equal(state().pos,pos);assert.equal(pending.size,0);
  handlers.resize();assert.equal(pending.size,0);
  tick(1500);assert.equal(pending.size,1);runTimer();
  assert.equal(state().pos,pos+1);
  step('back','back');tick(120);
  handlers.keydown({key:'Enter',preventDefault(){}});
  assert.equal(state().pos,pos-1);assert.ok(nodes.curtain.hidden);
  step('fast');tick(110);tick(130);
  click('next',true);tick(4000);
  assert.equal(state().pos,pos);assert.ok(nodes.curtain.hidden);assert.equal(pending.size,0);
  step('back');env.document.hidden=true;handlers.visibilitychange();
  assert.equal(state().pos,pos-1);assert.ok(nodes.curtain.hidden);
  env.document.hidden=false;handlers.visibilitychange();
  env.window.matchMedia=()=>({matches:true});step('next');
  assert.ok(nodes.curtain.hidden);assert.equal(state().pos,pos)
});
