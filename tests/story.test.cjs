const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const context=vm.createContext({});
const scripts=[...read('index.html').matchAll(/script src="([^"]+)"/g)].map(m=>m[1].split('?')[0]);
for(const file of scripts){
  const code=new vm.Script(read(file),{filename:file});
  if(file!=='src/game.js')code.runInContext(context)
}
const {Book,STORY,FIGURES,SCENES,Lab,Art,Sound,experiment,Reading}=vm.runInContext('({Book,STORY,FIGURES,SCENES,Lab,Art,Sound,experiment,Reading})',context);
const {pages,starts,gates}=Book;
function play(i){
  const s=Book.fresh(gates[i]);
  assert.ok(Book.enter(s));assert.equal(s.active,i);
  return s
}
function round(s){const copy=JSON.parse(JSON.stringify(s));assert.ok(Book.valid(copy));return copy}
test('4,491 paragraphs survive page breaks with every punctuation mark in order',()=>{
  let c=0,p=0,built=[],s=Book.fresh(),anchors=0;
  do{
    const f=pages[s.pos];c=f.c;
    if(!f.fig){
      const cuts=Reading.split(f.text,text=>text.length<=42);
      const screens=Array.from(cuts,(start,i)=>f.text.slice(start,cuts[i+1]));
      assert.ok(screens.every(t=>t.length>0&&t.length<=42));
      for(let i=1;i<screens.length;i++){
        assert.doesNotMatch(screens[i],/^[。、！？」』）】]/);
        assert.doesNotMatch(screens[i-1],/[「『（【]$/)
      }
      built.push(screens.join(''));p++
    }
    if(f.gate)anchors++;
    assert.ok(Book.stageOf(f)>0&&Book.stageOf(f)<=51)
  }while(Book.step(s));
  assert.equal(c,48);assert.equal(STORY.length,49);assert.equal(p,4491);assert.equal(anchors,26);
  assert.deepEqual(built,Array.from(STORY.slice(1).flat()));assert.ok(s.ended);
  assert.equal(built.at(-1),'心臓島の殺人　了');
  assert.ok(pages[starts[0]]===undefined);assert.ok(Book.valid(s));
});
test('edition 12 opens in the Pacific and reaches the deck before the first message',()=>{
  assert.equal(STORY[1].length,171);
  assert.match(STORY[1][0],/流れ込んできた。$/);
  assert.match(STORY[1][1],/^世界がそのまま/);
  assert.equal(STORY[1][3],'見渡す限りの太平洋。最後は海と、おんなじ色。');
  assert.equal(pages[gates[1]-1].text,'心臓島。');
  assert.equal(pages[gates[1]].fig.key,'G01');
  assert.match(pages[gates[1]+1].text,/透子のスマホにアンテナ/);
  assert.equal(pages[starts[2]-1].text,'桐島さゆ子さんが、僕を見つけた。');
});
test('edition 11 positions and bookmarks migrate once, retaining active explorations',()=>{
  const old=play(1);
  Book.speak(old,0);
  old.format=1;delete old.edition;delete old.offset;
  old.pos=119;old.best=128;old.seen={119:true,128:true};
  old.notes=[{at:119,kind:'見た',title:'青い幌',body:'手すり',key:'look1.1'}];
  const migrated=Book.upgrade(old);
  assert.ok(Book.valid(migrated));assert.equal(migrated.active,1);
  assert.equal(migrated.pos,gates[1]);assert.equal(migrated.best,starts[2]);
  assert.equal(migrated.progress[1].panel,null);assert.equal(old.progress[1].panel.type,'talk');
  assert.equal(migrated.notes[0].at,gates[1]);assert.ok(migrated.seen[gates[1]]&&migrated.seen[starts[2]]);
  assert.equal(Book.upgrade(migrated),migrated);
  const legacy={...old,active:0,notes:[],seen:{},progress:{}};
  let last=-1;
  for(let i=0;i<4772;i++){
    const s=Book.upgrade({...legacy,pos:i,best:i});
    assert.ok(Book.valid(s));assert.ok(s.pos>=last);
    if(i>=128){
      const next=Book.upgrade({...legacy,edition:12,pos:i+41,best:i+41});
      assert.equal(s.pos,next.pos);assert.equal(s.offset,next.offset)
    }
    last=s.pos
  }
  assert.equal(last,pages.length-1);
  assert.ok(!Book.valid(Book.upgrade({...legacy,pos:4772,best:4772})));
  const previousGates=[null,145,319,371,492,676,780,863,1030,1190,1396,1608,1734,1825,2009,2094,2299,2372,2659,2902,2987,3116,3223,3463,3630,3749,3873];
  for(let i=1;i<gates.length;i++){
    const prior=play(i);prior.format=1;delete prior.offset;
    prior.pos=prior.best=previousGates[i];
    const from18=Book.upgrade(prior);
    assert.ok(Book.valid(from18));assert.equal(from18.pos,gates[i]);assert.equal(from18.active,i);
    delete prior.edition;prior.pos=prior.best=i===1?119:previousGates[i]-41;
    const moved=Book.upgrade(prior);
    assert.ok(Book.valid(moved));assert.equal(moved.pos,gates[i]);assert.equal(moved.active,i)
  }
});
test('saved character positions survive the old mid-sentence break and font changes',()=>{
  const prior={...Book.fresh(),format:1,pos:16,best:16};
  delete prior.offset;
  const s=Book.upgrade(prior),para=STORY[1][18];
  assert.ok(Book.valid(s));assert.equal(s.pos,Book.parts.get('1.19'));
  assert.match(para.slice(s.offset),/^明確なコンプラ違反/);
  const copy={clientWidth:1,scrollWidth:1,clientHeight:104,get scrollHeight(){return this.textContent.length}};
  const a=Reading.layout(para,copy,s.offset);
  assert.match(copy.textContent,/^あれは現代なら虐待で、明確なコンプラ違反/);
  assert.ok(a.start>0);
  for(const cap of [24,48,96,180]){
    copy.clientHeight=cap;
    const b=Reading.layout(para,copy,s.offset);
    assert.ok(b.start<=s.offset&&s.offset<b.end&&copy.textContent.length<=cap)
  }
  assert.ok(!Book.valid({...s,offset:para.length}));assert.ok(!Book.valid({...s,offset:-1}));
  assert.equal(Book.step(s),true);assert.equal(s.offset,0)
});
test('the unopened cola stays with Toko until the lighthouse puzzle',()=>{
  const a=STORY[1];
  assert.match(a[14],/開けて自分で飲んだ。$/);
  assert.equal(a[15],'「残念アタシ用でしたー」');
  assert.equal(a[16],'カンカンを握っていた手のひらはそのまま僕の額に。冷たい。');
  assert.match(a[17],/カンカン照り/);
  assert.match(a[119],/ポケットからもう一本のコーラ/);
  assert.match(a[120],/透子の手からそいつをひったくる/);
  assert.equal(a[122],'「コーラくれって」');
  assert.match(Sound.cues['1.15'][0],/透子/);assert.match(Sound.cues['1.121'][0],/玉麻呂/)
});
test('the scholar exchange and the unspoken dictionary rebuttal stay in order',()=>{
  const a=STORY[1];
  assert.deepEqual(Array.from(a.slice(64,68)),['「あれ？　このへんにおっさんいなかった？」','「おっさん？」','「そう。これ見よがしに怪しい紳士服のおっさん」','「殺した」']);
  assert.match(a[138],/吐き出せない/);
  assert.match(a[139],/^辞書は別に、.*条件は一緒.*いやはや。$/);
  assert.equal(a[140],'愛ゆえに。');
  assert.match(a[141],/慈愛の精神/);
  assert.match(a[142],/島に着いていた/);
});
test('1.8.1 saves follow revised paragraphs, split openings, illustrations and active scenes',()=>{
  const old=(pos,offset=0)=>({...Book.fresh(pos),format:2,offset});
  for(const [from,to] of [[0,1],[1,3],[13,15],[14,18],[61,65],[62,67],[134,139],[135,142],[141,148],[143,149],[165,171]]){
    const s=Book.upgrade(old(from));
    assert.ok(Book.valid(s));assert.equal(s.pos,Book.parts.get('1.'+to));assert.equal(s.best,s.pos);
    assert.equal(Book.upgrade(s),s)
  }
  const opening=Book.upgrade(old(0,STORY[1][0].length+2));
  assert.ok(Book.valid(opening));assert.equal(opening.pos,1);assert.equal(opening.offset,2);
  const cola=Book.upgrade(old(13,STORY[1][14].length));
  assert.ok(Book.valid(cola));assert.equal(cola.pos,Book.parts.get('1.16'));assert.equal(cola.offset,0);
  for(let id=1;id<gates.length;id++){
    const prior=play(id);
    prior.format=2;prior.pos=prior.best=gates[id]-6;
    Book.visit(prior,0);prior.seen={[prior.pos]:true};
    const s=Book.upgrade(prior);
    assert.ok(Book.valid(s));assert.equal(s.pos,gates[id]);assert.equal(s.active,id);
    assert.equal(s.notes[0].at,s.pos);assert.ok(s.seen[s.pos])
  }
  const resume=Book.upgrade({...old(166),best:pages.length-7});
  assert.ok(Book.valid(resume));assert.equal(resume.pos,starts[2]);assert.equal(resume.best,pages.length-1)
});
test('54 in-story figures and seven epilogue figures, no unsafe image links',()=>{
  assert.equal(FIGURES.length,61);assert.equal(new Set(FIGURES.map(f=>f.key)).size,61);
  const body=pages.filter(f=>f.fig);
  assert.equal(body.length,54);assert.equal(Book.pdf.length,7);
  assert.deepEqual(Array.from(Book.pdf,f=>f.key),['G49','G50','G51','G52','G53','G54','G55']);
  for(const f of FIGURES){
    assert.ok(f.alt&&f.svg.startsWith('<svg'));assert.doesNotMatch(f.svg,/<script|href=|onload=/i);
    assert.ok(STORY[f.c][f.p-1])
  }
  assert.equal(pages[gates[2]].fig.key,'G03');assert.equal(pages[gates[23]].fig.key,'G42')
});
test('26 entry and return anchors, chapter 11 crosses to chapter 12 only',()=>{
  assert.equal(gates.length,27);
  for(let i=1;i<=26;i++){
    const z=SCENES[i],s=play(i),r=pages[s.pos+1];
    assert.equal(pages[s.pos].c,z.c);assert.equal(pages[s.pos].p,z.p);
    assert.equal(r.c,i===10?12:z.c);assert.equal(r.p,i===10?1:z.p+1);assert.equal(s.offset,0);
    assert.equal(Book.step(round(s)),true);assert.ok(z.c<=39)
  }
  assert.equal(pages[gates[2]+1].text,'「船長さん、ほかのも取ってある？」')
});
test('94 observations, 80 conversations and all movable diagrams can be saved',()=>{
  let looks=0,talks=0,walks=0;
  for(let n=1;n<=26;n++){
    let s=play(n),z=SCENES[n];
    if(z.kind==='歩く'){
      walks++;assert.equal(Art.maps[n].length,z.spots.length+z.people.length);
      for(const [x,y] of Art.maps[n])assert.ok(x>=47&&x<=464&&y>=120&&y<=237)
    }else assert.ok(!Art.maps[n]);
    z.people.forEach((t,i)=>{
      assert.ok(!Book.speak(s,i,'extra'));assert.ok(Book.speak(s,i));
      s=round(s);Book.reply(s);s=round(s);talks++;
      assert.equal(s.progress[n].panel.a,t.a);
    });
    z.spots.forEach((pair,k)=>{
      assert.equal(pair.length,2);Book.visit(s,k);Book.visit(s,k);looks++;s=round(s);
    });
    z.people.forEach((t,i)=>{
      assert.ok(Book.speak(s,i,'extra'));s=round(s);Book.reply(s);talks++;
      assert.equal(s.progress[n].panel.a,t.a2)
    });
    assert.equal(s.notes.length,z.people.length*2+z.spots.length);
    for(let j=0;j<Lab.size(n);j++){
      assert.ok(Lab.heading(n,j)&&Lab.caption(n,j));
      Lab.run(s,j-s.progress[n].act);s=round(s);
      const svg=experiment(n,j,s.flags);assert.ok(svg.includes('<svg'));assert.doesNotMatch(svg,/NaN|undefined/)
    }
  }
  assert.deepEqual([looks,talks,walks],[94,80,7]);
});
test('pier physical progress uses the longitudinal axis and stops at the rail',()=>{
  let s=play(2),r=s.progress[2];
  for(const y of [134,230,167])Book.track(s,193,y);
  assert.equal(r.step,0);Book.track(s,999,154);assert.equal(r.step,5);assert.equal(r.x,393);
  Book.track(s,193,154);assert.ok(!r.returned);
  Lab.run(s,1);for(let i=0;i<6;i++){Book.track(s,193+40*i,185);assert.equal(r.step,i)}
  Book.track(s,193,199);assert.equal(r.high,5);assert.ok(r.returned);assert.equal(Book.special(s,0),0)
});
test('eight conditional scenes and their echoes remain independent of the ending',()=>{
  const actions=[
    s=>{Lab.run(s,2);Lab.run(s,1)},
    s=>{Book.visit(s,3);Book.speak(s,0);Book.reply(s)},
    s=>{Book.visit(s,3);Book.visit(s,0)},
    s=>{Book.speak(s,1);Book.reply(s)},
    s=>Lab.run(s,2),s=>Lab.run(s,1),s=>Lab.run(s,1),
    s=>{Book.visit(s,2);Lab.run(s,2)}
  ];
  Book.extras.forEach(([n,k,to],i)=>{
    const s=play(n);assert.equal(Book.special(s,k),-1);
    actions[i](s);assert.equal(Book.special(round(s),k),i);assert.ok(Book.speak(s,k,'bonus'));Book.reply(s);
    Book.jump(s,gates[to]);Book.enter(s);
    if(to===26)Book.visit(s,2);
    if(to===18){Book.visit(s,0);Book.speak(s,2);Book.reply(s)}
    assert.equal(Book.echo(round(s)).length,1);Book.jump(s,pages.length-1);Book.step(s);assert.ok(s.ended)
  })
});
test('replay cannot read later records or mutate the parent run',()=>{
  const s=play(2);Book.visit(s,0);Book.jump(s,gates[23]);Book.enter(s);Book.visit(s,2);
  const original=JSON.stringify(s),r=Book.replay(s,2);
  assert.ok(!r.progress[23]&&!r.ended);assert.equal(r.notes.length,1);assert.equal(r.best,gates[2]);
  Book.visit(r,1);assert.equal(JSON.stringify(s),original);assert.equal(Book.replay(r,23),null);
  assert.equal(Book.replay(s,26),null)
});
test('present people and preserved clues',()=>{
  assert.deepEqual(Array.from(SCENES[17].people,x=>x.name),['透子']);
  assert.equal(SCENES[25].people[0].name,'修');
  assert.equal(SCENES[13].people[0].name,'透子');assert.match(SCENES[13].people[0].a,/【/);
  assert.match(STORY[20][24],/まだ放さない/);assert.doesNotMatch(STORY[20][24],/もう一度引/);
  assert.match(STORY[30][90],/爪/);assert.match(STORY[43][94],/いつ息/);
  assert.equal(Lab.size(21),11);assert.match(Lab.caption(21,4),/写真/);assert.match(Lab.caption(21,10),/透子/);
  assert.equal(Sound.cues['9.32'][1][1][0],12);
  assert.equal(Sound.cues['47.1'][1].length,1);assert.equal(Sound.cues['47.88'][1].length,16);
  assert.equal(Sound.cues['48.51'][1].length,2);
  for(const id of Object.keys(Sound.cues))assert.ok(Book.parts.has(id));
});
test('reject invalid saves',()=>{
  assert.ok(!Book.valid(null));assert.ok(!Book.valid({}));assert.ok(!Book.valid(Book.fresh(120000)));
  const s=Book.fresh();s.active=2;assert.ok(!Book.valid(s))
});

test('Pages loads the same release for the UI, stylesheet, and all scripts',()=>{
  const version=JSON.parse(read('package.json')).version;
  const resources=[...read('index.html').matchAll(/(?:src|href)="([^"]+)"/g)].map(m=>m[1]);
  assert.ok(resources.includes('src/game.js?v='+version));
  assert.ok(resources.includes('src/style.css?v='+version));
  for(const url of resources){
    assert.ok(url.endsWith('?v='+version),url);
    assert.ok(read(url.split('?')[0]).length)
  }
});
test('the portable copy embeds all scripts and styles verbatim in order',()=>{
  const html=require('../tools/pack.cjs')();
  const embedded=[...html.matchAll(/<script>\n([\s\S]*?)\n<\/script>/g)].map(m=>m[1]);
  assert.deepEqual(embedded,scripts.map(read));
  assert.ok(html.includes('<style>\n'+read('src/style.css')+'\n</style>'));
  assert.doesNotMatch(html,/<(?:link|script|img)\b[^>]*(?:href|src)=/i);
  for(const code of embedded)new vm.Script(code)
});
test('editorial copy is in sync with the game and each of the 31 revisions',()=>{
  assert.equal(require('../tools/dialogue.cjs')(),read('docs/dialogue.md'));
  const revisions=[...read('docs/edits.md').matchAll(/^## 第(\d+)章　第(\d+)段落\n\n(.+)$/gm)];
  assert.equal(revisions.length,31);
  for(const [,c,p,text] of revisions)assert.equal(STORY[c][p-1],text,c+'.'+p);
});
test('the island simulation is a hypothesis and Wataru’s slip is number two',()=>{
  const s=play(17);SCENES[17].spots.forEach((_,k)=>Book.visit(s,k));
  assert.ok(s.notes.every(n=>n.kind==='僕の仮説'));
  assert.match(STORY[22][72],/二枚目/);assert.match(Lab.caption(16,2),/二枚目/);
  assert.match(experiment(16,2,{}),/x="63"[^>]*fill="#a34930"/);
});
test('a missing startup dependency retries once, without looping on a reload or offline',()=>{
  for(const file of [read('index.html'),require('../tools/pack.cjs')()]){
    const recovery=file.match(/<script data-recovery>([\s\S]+?)<\/script>/)[1];
    function boot(type,protocol,ready){
      let attempts=0,button;
      const status={append(b){button=b}};
      vm.runInNewContext(recovery,{
        location:{protocol,reload(){attempts++}},performance:{getEntriesByType:()=>[{type}]},
        document:{getElementById:()=>ready?null:status,createElement:()=>({})}
      });
      return {attempts:()=>attempts,button}
    }
    assert.equal(boot('navigate','https:',true).attempts(),0);
    assert.equal(boot('navigate','https:',false).attempts(),1);
    for(const check of [boot('reload','https:',false),boot('navigate','file:',false)]){
      assert.equal(check.attempts(),0);
      check.button.onclick();assert.equal(check.attempts(),1)
    }
  }
});

test('all 48 chapters label dialogue at quotation boundaries, excluding quoted glyphs and titles',()=>{
 const {cues}=vm.runInContext('Speakers',context);
 let count=0;
 for(const [n,chapter] of STORY.entries()){
   if(!n)continue;
   for(const [i,t] of chapter.entries()){
     const id=n+'.'+(i+1),labels=cues(n,i+1);
     if(t.startsWith('「')&&!['19.74','20.33'].includes(id)){
       assert.equal(labels[0]?.[0],0,id);count++
     }
     for(const [offset,who] of labels){
       assert.match(t[offset],/[「『〈]/,id);
       assert.ok(who&&(!who.includes('？')||who==='？？？'),id)
     }
   }
 }
 assert.equal(count,2096);
 assert.equal(cues(18,23)[0][1],'さゆ子');
 assert.equal(cues(25,43)[0][1],'ユマ');
 assert.equal(cues(1,52).length,0);
 assert.equal(cues(48,87)[0][1],'玉麻呂とさゆ子');
});
test('pre-1.9 deck surveys reopen on deck without losing discoveries',()=>{
 for(const act of [0,1,2]){
   const s=play(1);Book.visit(s,2);Object.assign(s.progress[1],{act,panel:{type:'lab'}});
   const current=Book.upgrade(s);
   assert.ok(Book.valid(current));assert.equal(current.active,1);
   assert.equal(current.progress[1].act,0);assert.equal(current.progress[1].panel,null);
   assert.equal(current.progress[1].look[0],2);assert.equal(s.progress[1].panel.type,'lab');
 }
});
test('every later inspection has a view and never references a future plate',()=>{
 const details=vm.runInContext('Details',context);
 let count=0;
 for(const z of SCENES.slice(2)){
   for(let k=0;k<z.spots.length;k++){
     const out=details.focus(z.id,k,fig=>pages.slice(0,gates[z.id]+1).some(f=>f.fig===fig));
     assert.match(out,/class="(lens|sketch|excerpt)"/,z.id+'.'+k);
     assert.doesNotMatch(out,/undefined|NaN/);
     if(out.includes('class="sketch"'))assert.match(out,/<(ellipse|text|path) /);
     count++
   }
 }
 assert.equal(count,91)
});

test('revised paragraphs restart once for old readers without moving their notes or later progress',()=>{
  const pos=Book.parts.get('2.4'),legacy=Book.fresh(pos);
  delete legacy.revision;
  legacy.offset=126;legacy.best=starts[44];
  legacy.notes.push({at:pos,body:'玄関',kind:'僕の仮説',key:'k',title:'手紙'});
  const s=Book.upgrade(legacy);
  assert.ok(Book.valid(s));assert.equal(s.offset,0);assert.equal(s.pos,pos);
  assert.equal(s.notes[0].at,pos);assert.equal(s.best,legacy.best);assert.equal(legacy.offset,126);
  s.offset=10;assert.equal(Book.upgrade(s).offset,10);
  assert.equal(Book.upgrade({...legacy,pos:Book.parts.get('2.1'),offset:3}).offset,3);
  assert.ok(!Book.valid(Book.upgrade({...legacy,offset:10000})));
});
