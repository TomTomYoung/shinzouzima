'use strict';
const Game=(()=>{
 const el=id=>document.getElementById(id),stage=el('stage'),screen=el('screen'),world=el('world'),targets=el('targets'),modal=el('modal');
 const $=s=>document.querySelector(s);
 const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const btn=(key,t,c='',disabled=false)=>'<button type="button" class="'+c+'" data-action="'+key+'" '+(disabled?'disabled':'')+'>'+t+'</button>';
 const icons={
   island:'M2 15l5-6 4 3 5-7 6 10M2 18q2-2 5 0t5 0 5 0 5 0M4 21h16',
   history:'M3 5v5h5M3.2 9.5a9 9 0 1 1 .6 6M12 7v5l3 2',
   notes:'M6 2.5h14v19H6a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2ZM8 3v18M12 3v8l2.5-2 2.5 2V3',
   sound:'M3 9h4l5-4v14l-5-4H3zM15.7 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13',
   mute:'M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5',
   wave:'M2 10v4m4-7v10m4-14v18m4-13v8m4-11v14m4-9v4',
   menu:'M3 6h18M3 12h18M3 18h18',close:'M5 5l14 14M5 19 19 5',
   back:'M14.5 5l-7 7 7 7',next:'M9.5 5l7 7-7 7',
   play:'M7 4.5v15l12-7.5Z',pause:'M8 5v14m8-14v14',stop:'M6 6h12v12H6z',
   fast:'M3 5v14l9-7zM12 5v14l9-7z',
   chat:'M20.8 10.7c0 4.2-3.8 7.5-8.8 7.5-.9 0-1.8-.1-2.6-.3L4 21l1.1-5.4a6.9 6.9 0 0 1-2-4.9C3.1 6.5 7 3 12 3s8.8 3.5 8.8 7.7ZM8 11h.3m3.6 0h.3m3.6 0h.3',
   search:'M17.7 10.2a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM15.6 15.6l5.7 5.7',
   tick:'M5 12l4.5 4.6L19 7',
   view:'M2 12Q12-3 22 12 12 27 2 12ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z',
   compass:'M20.5 12a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0ZM12 1v3m0 16v3M1 12h3m16 0h3M6.5 6.5l1 1m9 9 1 1M16.5 5.5 14 14l-6.5 4.5L10 10zM10 10l4 4',
   hills:'M1 18l7-10 4 5 4-7 7 12M2 21q3-1 5 0t5 0 5 0 5 0M5 6a2 2 0 1 1 4 0',
   shade:'M2 12l4-7h12l4 7a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0ZM4 15v5h16v-5M7 12l2-7m3 7V5m5 7-2-7',
   water:'M4 4h16l-2 17H6L4 4ZM5 11q3-2 7 0t7 0M10 3l2-2h3',
   clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 6v6l4 2',
   sheet:'M5 2h9l5 5v15H5zM14 2v6h5M8 12h8m-8 4h6',
   photo:'M2 4h20v16H2zM3 17l5-6 5 4 3-3 5 5M17 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z',
   box:'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
   door:'M4 21h16M6 21V3h12v18M14 13h1',
   shoe:'M3 6l4 2 4-3q3 6 8 7 3 1 3 4v2H2V9zM2 15h20m-8-6-2 2m5 0-2 2',
   ticket:'M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4zM15 5v2m0 4v2m0 4v2M6 10h5m-5 4h3',
   bowl:'M2 10h20c-1 6-5 9-10 9S3 16 2 10ZM8 21h8M8 7q2-1 0-4m5 4q2-1 0-4m5 4q2-1 0-4',
   ear:'M4 11a8 8 0 1 1 14 5q-2 1-3 3a4 4 0 0 1-7-1M8 11a4 4 0 1 1 6 3l-2 2',
   explore:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM16 8l-2 6-6 2 2-6Z',
   visits:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16',
   shelf:'M3 4v16M7 4v16M11 4v16M15 5l6 14M3 8h8M3 16h8',
   save:'M6 3h12v18l-6-4-6 4z',load:'M2 18V5h7l2 2h9v4M2 19l3-8h17l-3 8z',
   settings:'M3 7h4m4 0h10M3 17h10m4 0h4M7 4v6h4V4zM13 14v6h4v-6z',
   help:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM9 9a3 3 0 1 1 4 2.8q-1 .4-1 2.2M12 17v.3',
   home:'M2 11l10-8 10 8M5 9v12h14V9M10 21v-7h4v7'
 };
 const icon=name=>'<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[name]+'"/></svg>';
 const arrow='<svg class="icon arrow" aria-hidden="true" viewBox="0 0 38 20"><path d="M1 10h35l-9-7M36 10l-9 7"/></svg>';
 const label=(id,t)=>icon(id)+'<span>'+t+'</span>';
 const closeBtn=()=>btn('close',label('close','閉じる'),'flat');
 const nav=(key,id,t)=>'<button type="button" data-action="'+key+'" title="'+t+'" aria-label="'+t+'">'+label(id,t)+'</button>';
 const PREFIX='shinzouzima.1.';
 let memory={},unavailable=false;
 function get(k){
   if(unavailable&&Object.hasOwn(memory,k))return memory[k];
   try{return Book.upgrade(JSON.parse(localStorage.getItem(PREFIX+k))||memory[k])}catch{return memory[k]}
 }
 function put(k,v){
   const text=JSON.stringify(v);
   try{localStorage.setItem(PREFIX+k,text);if(unavailable)delete memory[k]}catch{unavailable=true;memory[k]=JSON.parse(text)}
 }
 let leaf={};
 let opts={scale:1,vol:0,still:false,speed:1,...get('options')};
 let s=Book.fresh(),cover=true,base=null,auto=false,timer=0,lastStep=-1000,toastTimer;
 const fastInterval=100;
 let fast='',fastAt=0,ctrlAt=0,pressing=false;
 let currentBg=0,previousTick=0,phase=0,dir=0,walk=null,keys=new Set(),near=-1;
 const page=()=>Book.pages[s.pos], zone=()=>SCENES[s.active], prog=()=>s.progress[s.active], isMap=()=>!!Art.maps[s.active], valid=()=>Book.valid(get('auto'));
 function message(txt){
   const n=el('notice');n.textContent=txt;n.classList.add('active');clearTimeout(toastTimer);
   toastTimer=setTimeout(()=>n.classList.remove('active'),2300)
 }
 function save(){if(!cover&&!base)put('auto',s)}
 function start(st){
   s=st;cover=false;base=null;Sound.set(opts.vol);render();
   if(unavailable)message('保存領域を使えません。閉じる前に記録を書き出してください。')
 }
 function pause(){
   clearTimeout(timer);auto=false;fast='';ctrlAt=0;keys.clear();walk=null;
   const button=$('[data-action="auto"].playing');
   if(button){button.innerHTML=autoLabel();button.classList.remove('playing')}
   const skip=$('[data-action="fast"].playing');
   if(skip){skip.innerHTML=fastLabel();skip.classList.remove('playing');skip.title=fastTitle()}
 }
 function dialog(title,body,wide=false){
   pause();if(previewing)Sound.stop();modal.className=wide?'wide':'';
   modal.innerHTML='<div class="modal-head"><h2 id="modalTitle">'+title+'</h2>'+closeBtn()+'</div><div class="modal-body">'+body+'</div>';
   if(!modal.open)modal.showModal();
   $('.modal-body').scrollTop=0
 }
 function dismiss(){if(previewing)Sound.stop();if(modal.open)modal.close()}
 const scenery=el('scenery');
 const artGroups={};
 for(const group of ['cast','expressions','backdrops','field','events']){
   const data=el(group+'-data');
   if(data)artGroups[group]=JSON.parse(data.textContent)
 }
 function asset(group,key){
   const revised=group==='expressions'&&(key==='yuma'||key==='yuma_window');
   return artGroups[group]?.[key]||'art/'+group+'/'+key+'.webp'+(revised?'?v=1.6.0':'')
 }
 let actors=[],faces={};
 function loadArt(root=screen){
   const id=String(!cover&&isMap()&&!actors.length?'map-'+s.active:currentBg);
   if(scenery.dataset.scene!==id){
     scenery.dataset.scene=id;
     scenery.src=asset('backdrops',id)
   }
   root.querySelectorAll('img[data-cast]').forEach(img=>{
     img.src=asset('cast',img.dataset.cast)
   });
   root.querySelectorAll('img[data-lens]').forEach(img=>{img.src=scenery.src});
   root.querySelectorAll('img[data-event]').forEach(img=>{
     img.src=asset('events',img.dataset.event)
   });
   root.querySelectorAll('img[data-sheet]').forEach(img=>{
     img.src=asset('expressions',img.dataset.sheet)
   })
 }
 function photo(key){
   const i=faces[key]||0;
   const [cols,rows,x,y,w,h,width,height]=Direction.sheets[key];
   // 顔だけを抜いた同一原画座標のセル。立ち絵と話者欄で同じものを使う。
   const frame='left:'+x*100/width+'%;top:'+y*100/height+'%;width:'+w*100/width+'%;height:'+h*100/height+'%';
   const sheet='width:'+cols*100+'%;height:'+rows*100+'%;left:'+(-100*(i%cols))+'%;top:'+(-100*Math.floor(i/cols))+'%';
   const overlay=i?'<span class="expression" style="'+frame+'"><img data-sheet="'+key+'" alt="" draggable="false" style="'+sheet+'"></span>':'';
   return '<span class="cel" data-cast="'+key+'" data-mood="'+i+'" style="aspect-ratio:'+width+'/'+height+'">'+
     '<img data-cast="'+key+'" alt="" draggable="false">'+overlay+'</span>'
 }
 function badge(name){
   return '<span class="face" aria-hidden="true">'+photo(Cast.key(name,page().c))+'</span>'
 }
 function closeup(){
   if(!actors.length)return '';
   return '<div class="portraits" aria-hidden="true">'+actors.map(id=>
     '<div class="actor">'+photo(id)+'</div>').join('')+'</div>'
 }
 function coverScreen(){
   const last=get('auto'),has=Book.valid(last);
   return '<div id="cover"><div class="stamp">'+icon('island')+'長編推理アドベンチャー</div>'+
    '<h1>心臓島<em>の</em>殺人</h1><div class="intro">玉麻呂と過ごす、島の五日間。</div><div class="start">'+
    (has?btn('resume','つづきから <small>第'+Book.pages[last.pos].c+'章</small>'+arrow,'go'):'')+
    btn('new','はじめから'+arrow,has?'':'go')+btn('shelf','章から読む'+arrow)+
    '</div><div class="minor">'+btn('load',label('load','読込'),'flat')+btn('help',label('help','遊び方'),'flat')+btn('settings',label('settings','設定'),'flat')+'</div>'+
    '<small class="edition">ゲーム版 1.10.0　／　原作 第十二版</small></div>'
 }
 const autoLabel=()=>auto?label('pause','停止'):label('play','自動');
 const fastLabel=()=>fast?label('pause','停止'):label('fast','早送り');
 const fastTitle=()=>fast?'早送りを停止':'早送り（Ctrl 長押しでも操作できます）';
 const sceneDay=f=>f.c===2||f.c===18?'回想':f.c===43&&f.p>=93&&f.p<=95?'後日':Book.weekday(f.c);
 function header(){
   const f=page(),e=zone();
   const tools=nav('notes','notes','手帳')+nav('volume',opts.vol?'sound':'mute',opts.vol?'音あり':'音なし')+nav('menu','menu','メニュー');
   if(e)return '<header class="scene-head"><div class="location">'+icon('compass')+
     '<div><div class="place"><strong>'+(base?'再訪':'探索')+'</strong>'+esc(e.place)+'</div>'+
     '<h2>'+esc(e.title)+'</h2></div></div><div class="bar">'+tools+'</div></header>';
   const day=sceneDay(f);
   const position='<small class="folio" aria-label="第'+f.p+'段落、全'+STORY[f.c].length+'段落">'+
     f.p+' <i>/</i> '+STORY[f.c].length+'</small>';
   const reading=btn('back',label('back','戻る'),'',s.pos===0&&!s.offset)+
     btn('auto',autoLabel(),auto?'playing':'')+
     '<button type="button" data-action="fast" title="'+fastTitle()+'" class="'+(fast?'playing':'')+'" '+
     (s.pos===Book.pages.length-1?'disabled':'')+'>'+fastLabel()+'</button>'+nav('history','history','履歴');
   return '<header><div class="meta">'+icon('island')+'<b>第'+f.c+'章</b><span>'+esc(day)+'</span>'+position+'</div>'+
     '<div class="bar">'+reading+tools+'</div></header>'
 }
 // The displayed name is part of line fitting, but never part of the saved text offset.
 function dialogue(f,text,offset=0){
   let html='',last=0;
   for(const [at,who] of Speakers.cues(f.c,f.p)){
     const pos=at-offset;
     if(pos<0||pos>=text.length)continue;
     html+=esc(text.slice(last,pos))+'<b class="speaker'+(at?' inline':'')+'">'+esc(who)+'</b>';
     last=pos
   }
   return html+esc(text.slice(last))
 }
 const eventArt=(key,alt)=>'<img data-event="'+key+'" alt="'+alt+'" draggable="false">';
 function postcard(side){
   const alt={postcard:'真っ青な海に白い船。航跡がハートを描いている。',notes:'マウの文字と数字で埋まった絵葉書',address:'宛名面。切手を貼る場所にも玉麻呂の名前がある。'};
   return '<span class="postcard">'+eventArt(side,alt[side])+'</span>'
 }
 function insertArt(f){
   if(f.c!==1)return '';
   if(f.p===38||f.p===39)return 'postcard';
   if(f.p===113)return 'address';
   return f.p>=114&&f.p<=118?'notes':''
 }
 function adv(){
   const f=page(),last=s.pos===Book.pages.length-1;
   const explore=f.gate?btn('next',label('explore','探索へ')+arrow,'discover'):'';
   if(f.fig)return '<div class="plate box"><div class="figure" data-action="fig:'+f.fig.key+'">'+f.fig.svg+
     '</div><div class="figure-nav"><span class="prompt">図を押すと拡大できます</span>'+
     (explore||btn('next',(last?'読了へ':'次へ')+arrow,'flat next'))+'</div></div>';
   const first=STORY[f.c][f.p-1][0];
   const source=Speakers.name(f.c,f.p)?'':first==='『'?'声・記録':first==='〈'?'表示':f.c===31?'手紙':'';
   const card=insertArt(f);
   return '<div id="surface" data-action="next"'+(card?' class="insert"':'')+'>'+(card?postcard(card):closeup())+'</div>'+
     '<section id="reading">'+(source?'<small class="source">'+source+'</small>':'')+
     '<p class="copy" tabindex="0" data-action="next"><span>'+dialogue(f,f.text)+'</span></p>'+
     explore+btn('next',label('next',last?'読了へ':'進む'),'turn'+(last?' finish':''))+'</section>'
 }
 function fitReading(){
   const f=page();
   leaf={};
   if(cover||s.active||f.fig)return;
   const copy=$('.copy');
   leaf=Reading.layout(f.text,copy,s.offset,(chunk,at)=>dialogue(f,chunk,at));
   if(!copy?.clientHeight)return;
   if(f.gate){
     $('#reading .discover').hidden=leaf.next!==undefined;
     $('#reading .turn').hidden=leaf.next===undefined
   }
   if(!s.pos)$('[data-action="back"]').disabled=leaf.previous===undefined
 }
 const reached=i=>i<s.pos||i===s.pos&&leaf.next===undefined;
 function labButton(style){
   return Lab.size(s.active)?btn('lab',label('view',esc(Lab.trials[s.active][0])),style):''
 }
 function controls(){
   const action=labButton('trial');
   const review=(page().fig?'図':'本文')+'を見直す';
   return '<div class="basebar"><div class="row">'+(isMap()?btn('nearby',label('search','近くのもの'),'flat'):'')+action+'</div><div class="row">'+
    (base?btn('leave','再訪を終える'+arrow,'go depart'):btn('leave',label('back',review),'flat review')+btn('advance','探索を終える'+arrow,'go depart'))+'</div></div>'
 }
 function itemIcon(name){
   for(const [re,id] of [
     [/丘|島|浜|波打ち際/,'hills'],[/幌/,'shade'],[/水|蛇口/,'water'],[/時計|時刻/,'clock'],
     [/写真|絵葉書|静止画|映像|見取り|図|試用画面/,'photo'],[/切符|券|札|印紙/,'ticket'],
     [/扉|戸|窓|階段|上がり口|敷居/,'door'],[/靴|足跡|足台/,'shoe'],[/膳|椀|茶碗|芋|朝食/,'bowl'],
     [/紙|手帳|ノート|注文票|文|封筒|筆跡|書き付け|丸を付けた/,'sheet'],
     [/箱|台車|荷物|荷台|猫の家|台秤/,'box'],[/音|警笛|受話器/,'ear']
   ])if(re.test(name))return id;
   return 'search'
 }
 function newTopic(k){
   const r=prog(),p=zone().people[k],bonus=Book.special(s,k);
   return (bonus>=0&&!s.flags[bonus])||(r.talk.includes(k)&&r.look.includes(p.when)&&!r.extra.includes(k))
 }
 function objects(){
   const z=zone(),r=prog();
   const group=(id,title,seen,list)=>'<section class="choices-list"><h3>'+icon(id)+title+
     '<small>'+seen+' / '+list.length+'</small></h3><div class="pick-list">'+list.join('')+'</div></section>';
   const mark=seen=>seen?'<span class="checked" role="img" aria-label="確認済み">'+icon('tick')+'</span>':icon('next');
   const people=z.people.map((p,k)=>{
     const fresh=newTopic(k),seen=r.talk.includes(k);
     return btn('person:'+k,badge(p.name)+'<span class="subject">'+esc(p.name)+
       '<small>'+(fresh?'新しい話題':esc(p.topic))+'</small></span>'+mark(seen),'pick person'+(fresh?' fresh':''))
   });
   const items=z.spots.map(([a],k)=>btn('object:'+k,'<span class="item-symbol">'+icon(itemIcon(a))+
     '</span><span class="subject">'+esc(a)+'</span>'+mark(r.look.includes(k)),'pick item'));
   return '<div class="investigate" style="--people:'+(people.length*1.16)+'fr;--items:'+items.length+'fr">'+
     group('chat','話す',r.talk.length,people)+group('search','調べる',r.look.length,items)+'</div>'
 }
 function lab(){
   const n=s.active,r=prog(),j=r.act,max=Lab.size(n);
   return '<div class="labboard"><h3>'+Lab.heading(n,j)+'</h3>'+experiment(n,j,s.flags)+
     '<div class="timings">'+Array.from({length:max},(_,i)=>btn('seek:'+i,n===21?i+30:i+1,i===j?'current':'')).join('')+
     '</div><p>'+Lab.caption(n,j)+'</p><div class="row">'+btn('seek:'+Math.max(0,j-1),'‹', '',j===0)+
     btn('seek:'+((j+1)%max),j+1===max?'最初に戻す':Lab.heading(n,j+1)+'　›','go')+
     btn('endpanel','戻る')+'</div></div>'
 }
 function topics(z,r,k){
   const p=z.people[k],b=Book.special(s,k);
   const choice=(kind,text,seen,sign)=>btn('talk:'+k+':'+kind,
     icon(seen?'tick':sign)+'<span>'+esc(text)+'</span>',
     'topic '+kind+(seen?' heard':''));
   const more=r.talk.includes(k)&&r.look.includes(p.when);
   return '<section id="surface" class="topic-stage" aria-label="'+esc(p.name)+'の話題">'+
     '<div class="partner" aria-hidden="true">'+photo(actors[0])+'</div>'+
     '<div class="topics">'+choice('base',p.topic,r.talk.includes(k),'chat')+
     (more?choice('extra',z.spots[p.when][0]+'のこと',r.extra.includes(k),itemIcon(z.spots[p.when][0])):'')+
     (b>=0?choice('bonus','もうひと言',s.flags[b],'chat'):'')+'</div>'+
     '<div class="topic-foot"><div><h3>'+esc(p.name)+'</h3><p>'+esc(p.pose)+'</p></div>'+
     btn('endpanel',label('back','戻る'),'topic-back')+'</div></section>'
 }
 function detail(m){
   if(s.active!==1){
     const seen=fig=>Book.pages.slice(0,s.pos+1).some(f=>f.fig===fig);
     const view=Details.focus(s.active,m.k,seen);
     return '<div id="surface" class="vantage" aria-label="'+esc(zone().spots[m.k][0])+'">'+view+'</div>'
   }
   if(m.k===2)return '<div id="surface" class="insert inspect-card">'+
     '<button type="button" class="flip-card" data-action="flip" aria-label="絵葉書を裏返す">'+
     postcard(m.reverse?'address':'notes')+'</button></div>';
   // 同じ甲板背景の谷を中心に拡大。幌は船上から見た専用の寄り絵。
   const hills='<svg viewBox="227 0 772 337" role="img" aria-label="左右の丘と谷間に続く桟橋"><image width="1016" height="502" href="'+asset('backdrops','40')+'"/></svg>';
   return '<div id="surface" class="vantage '+(m.k?'canopy':'hills')+'">'+
     (m.k?eventArt('canopy','青い幌の下を通る桟橋の拡大'):hills)+'</div>'
 }
 function spoken(name,line){
   if(line.startsWith('【'))return esc(line);
   const tag=who=>'<b class="speaker">'+esc(who)+'</b>';
   // 幸成の文字と玉麻呂の声が同じ返答に入る。
   if(line.startsWith('〈'))return tag('幸成')+esc(line);
   if(name==='玉麻呂と幸成'){
     const [voice,reply]=line.split('〈');
     return tag('玉麻呂')+esc(voice)+(reply?tag('幸成')+'〈'+esc(reply):'')
   }
   return tag(name)+'「'+esc(line.replaceAll('「','『').replaceAll('」','』'))+'」'
 }
 function noteBody(v){
   if(v.kind!=='聞いた')return esc(v.body);
   const [q,a]=v.body.split('\n');
   if(!a)return esc(v.body);
   const name=v.title.split('　')[0];
   return spoken('玉麻呂',q)+'<br>'+spoken(q.startsWith('〈')?'玉麻呂と幸成':name,a)
 }
 function field(){
   const n=s.active,z=zone(),r=prog(),m=r.panel;
   const echoes=Book.echo(s);
   if(m?.type==='choices')return topics(z,r,m.k);
   let panel='';
   if(!m){
     panel=(echoes.length?'<div class="memory">'+esc(echoes.join('\n'))+'</div>':'')+
       objects()+controls()
   }else if(m.type==='lab')panel=lab();
   else if(m.type==='look'){
     const [item,text]=z.spots[m.k];
     const unlocked=z.people.map((p,k)=>p.when===m.k&&r.talk.includes(k)?btn('person:'+k,p.name+'に聞く','bright'):'').join('');
     panel='<h3 class="item-title">'+icon(itemIcon(item))+esc(item)+'</h3><p class="speech">'+esc(text)+'</p><div class="row">'+unlocked+(n===1&&m.k===2?btn('flip',m.reverse?'絵を見る':'宛名面を見る','bright'):labButton('flat'))+btn('endpanel','戻る','go')+'</div>'
   }else if(m.type==='talk'){
     const name=m.kind==='bonus'&&n===6?(m.turn?'玉麻呂と幸成':'幸成'):(m.turn?z.people[m.k].name:'玉麻呂');
     const more=!m.turn?btn('reply','返事を待つ'+arrow,'flat next'):btn('person:'+m.k,'話題を選ぶ')+btn('endpanel','戻る','go');
     panel='<div class="voice">'+badge(name==='玉麻呂と幸成'?'玉麻呂':name)+'<p class="speech">'+spoken(name,m.turn?m.a:m.q)+'</p></div><div class="row">'+more+'</div>'
   }
   const info=n===2?'線から '+r.step+' 歩　'+(r.overlay?'心守では透子は船':''):isMap()?'地面を押して歩く　／　人や物を選ぶ':'';
   const pic=!isMap()&&!m&&[8,9,10,14,15,16,17,19,20,21,23,24,26].includes(n)?Book.pages.slice(0,s.pos+1).reverse().find(f=>f.c===z.c&&f.fig)?.fig:null;
   return (info&&!actors.length?'<div id="mapinfo" class="tray">'+info+'</div>':'')+
     (m?.type==='look'?detail(m):pic?'<button class="figure" id="illustration" aria-label="拡大　'+esc(pic.title)+'" data-action="fig:'+pic.key+'">'+pic.svg+'</button>':'<div id="surface" class="clear">'+closeup()+'</div>')+
     '<section id="explore" class="'+(m?'box '+m.type:'idle')+'">'+panel+'</section>'
 }
 function pins(){
   targets.innerHTML='';near=-1;
   if(!isMap()||cover||prog().panel)return;
   const z=zone(),r=prog();
   targets.innerHTML=Art.maps[s.active].map(([x,y],i)=>{
     const k=i-z.people.length,person=k<0,seen=person?r.talk.includes(i):r.look.includes(k);
     return '<button id="pin'+i+'" class="'+(person?'npc':'object')+(seen?' seen':'')+'" style="left:'+x/5.12+'%;top:'+(y-(person?Art.headroom(z.people[i].name,s.active):14))/2.88+'%" data-action="'+(person?'person:'+i:'object:'+k)+'">'+
       esc(person?z.people[i].name:z.spots[k][0])+(person&&newTopic(i)?'<span class="new-dot" aria-label="新しい話題"></span>':'')+'</button>'
   }).join('')
 }
 function paint(t){
   const f=page(),n=cover?0:s.active;
   if(n&&prog().panel?.type==='look')return;
   let finalScene;
   if(!cover&&!n&&f.c===48&&f.p>=68&&el('reading')){
     const rect=world.getBoundingClientRect(),bottom=el('reading').getBoundingClientRect().top;
     finalScene={base:(bottom-rect.top)*288/rect.height,width:el('screen').clientWidth*288/rect.height,
       height:(bottom-$('header').getBoundingClientRect().bottom)*288/rect.height}
   }
   Art.draw(world,currentBg,cover?0:f.c,cover?0:f.p,opts.still?0:t,n,actors.length>0,finalScene);
   if(n&&isMap()&&!actors.length)Art.sprite(world,n,prog(),t,opts.still?0:phase,dir,prog().high,prog().overlay)
 }
 function render(play=false){
   if(previewing)Sound.stop();
   clearTimeout(timer);walk=null;keys.clear();phase=dir=0;
   stage.dataset.mode=cover?'cover':isMap()?'field':s.active?'look':'adv';
   const f=page();
   document.documentElement.style.setProperty('--size',opts.scale);
   currentBg=cover?0:s.active?Book.positions[s.active]:Book.stageOf(f);
   actors=cover?[]:s.active?Cast.conversation(zone(),prog().panel):
     !f.fig&&Speakers.name(f.c,f.p)==='？？？'?[]:Cast.story(f);
   faces=cover?{}:s.active?Direction.conversation(zone(),prog().panel):Direction.story(f);
   stage.classList.toggle('closeup',actors.length>0);
   stage.classList.toggle('still',opts.still);
   screen.innerHTML=cover?coverScreen():header()+(s.active?field():adv());fitReading();pins();loadArt();
   const focus=el('focus-map');
   if(focus)Art.draw(focus,currentBg,f.c,f.p,0,s.active);
   paint(performance.now()/1000);
   if(!cover){
     Sound.scene(f.c);
     if(play){
       Sound.stop();
       if(!s.active&&!f.fig&&!leaf.start){const cue=Sound.cues[f.c+'.'+f.p];if(cue)Sound.play(cue[1])}
     }
     scheduleReading();
     save()
   }
 }
 function scheduleReading(){
   if(turn||!auto||s.active||document.hidden)return;
   clearTimeout(timer);
   const f=page();
   const duration=f.fig?7400:Math.max(2200,(1350+(leaf.end-leaf.start)*116)/opts.speed);
   const longCue=f.c===9&&f.p===32&&!leaf.start;
   timer=setTimeout(()=>{if(auto&&!modal.open)forward()},longCue?Math.max(14200,duration):duration)
 }
 // 章をまたぐ一歩だけを暗転中に行う。読込や履歴、章指定には挟まない。
 const curtain=el('curtain'),card=el('chapter-card');
 let turn=null;
 function stepPage(dir=1,play=true){
   const next=Book.pages[s.pos+dir];
   function commit(){
     if(!Book.step(s,dir)){if(dir>0){save();finish()}return}
     if(dir<0)s.offset=(page().text?.length||1)-1;
     if(fast&&s.pos===Book.pages.length-1)pause();
     render(play);
     if(fast&&page().gate&&leaf.next===undefined)enter()
   }
   if(!next||next.c===page().c){commit();return}
   if(fast)pause();
   if(!curtain||opts.still||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){commit();return}
   clearTimeout(timer);ctrlAt=0;keys.clear();walk=null;
   turn={start:performance.now(),commit};
   screen.inert=true;targets.inert=true;
   el('notice').classList.remove('active');
   curtain.hidden=false;curtain.style.opacity=card.style.opacity=0;
   el('chapter-no').textContent='第'+next.c+'章　／　'+sceneDay(next);
   el('chapter-title').textContent=Book.titles[next.c]
 }
 function updateTurn(now,skip=false){
   if(!turn)return;
   const t=Math.max(0,now-turn.start);
   const fade=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
   if(t>=440||skip){
     const commit=turn.commit;
     turn.commit=null;
     if(commit)commit()
   }
   if(t>=2380||skip){
     curtain.hidden=true;screen.inert=false;targets.inert=false;
     turn=null;lastStep=now;scheduleReading();return
   }
   curtain.style.opacity=fade(t/440)*fade((2380-t)/540);
   card.style.opacity=fade((t-440)/390)*fade((1840-t)/320);
   card.style.transform='translateY('+(7*(1-fade((t-440)/760)))+'px)'
 }
 function backward(){
   pause();
   if(s.active){prog().panel?endPanel():leave(false);return}
   if(leaf.previous!==undefined){s.offset=leaf.previous;render();return}
   stepPage(-1)
 }
 function canFast(){
   return !turn&&!cover&&!s.active&&!modal.open&&!document.hidden&&s.pos<Book.pages.length-1
 }
 function beginFast(mode){
   if(!canFast())return;
   pause();Sound.stop();fast=mode;fastAt=performance.now()+fastInterval;
   render()
 }
 function fastStep(ts){
   if(!canFast()){pause();return}
   fastAt=ts+fastInterval;
   if(leaf.next!==undefined){
     s.offset=leaf.next;render();
     if(page().gate&&leaf.next===undefined)enter()
   }else if(page().gate)enter();
   else stepPage(1,false)
 }
 function forward(){
   const now=performance.now();
   if(now-lastStep<215||cover||s.active||modal.open)return;
   lastStep=now;
   if(leaf.next!==undefined){s.offset=leaf.next;render();return}
   // 本文や図は最後まで表示し、手動でも自動でも次の送りで必ず探索へ。
   if(page().gate){enter();return}
   stepPage()
 }
 function finish(){
   Sound.stop();
   dialog('了','<h3>心臓島の殺人</h3><p>最後までお読みいただき、ありがとうございました。</p><div class="row">'+btn('home','表紙へ')+btn('visits','探索を振り返る')+'</div><h3>巻末図</h3>'+Book.pdf.map(f=>btn('fig:'+f.key,f.title,'entry')).join(''))
 }
 function enter(){
   pause();if(Book.enter(s)){prog().panel=null;render(true)}
 }
 function leave(move){
   pause();Sound.stop();
   if(base){s=base;base=null;render();return}
   prog().panel=null;
   if(move){lastStep=performance.now();stepPage();return}
   s.active=0;s.offset=(page().text?.length||1)-1;
   render()
 }
 function endPanel(){prog().panel=null;Sound.stop();render()}
 function inspect(person,k){
   if(person)prog().panel={type:'choices',k};else Book.visit(s,k);
   render()
 }
 function approach(person,k){
   dismiss();
   if(isMap()&&!prog().panel){
     let [x,y]=Art.maps[s.active][person?k:zone().people.length+k];
     const stop=person?x-26:s.active===2&&k===2?393:x-14;
     walk={x:Math.max(47,Math.min(s.active===2?393:464,stop)),y:Math.min(237,y+14),person,k};
     if(opts.still){Book.track(s,walk.x,walk.y);walk=null;inspect(person,k)}
   }else inspect(person,k)
 }
 function menu(){
   const entries=cover?[]:[['history','履歴'],['notes','玉麻呂の手帳'],['visits','探索を振り返る'],['shelf','章から読む'],['save','記録する'],['load','記録を開く'],['settings','設定'],['help','遊び方'],['home','表紙へ']];
   dialog('メニュー','<div class="menu-grid">'+entries.filter(([k])=>!base||['history','notes','settings','help','home'].includes(k)).map(([k,t])=>btn(k,label(k,t),'flat')).join('')+'</div>')
 }
 function shelf(){
   const saved=get('auto');
   dialog('章から読む','<p>どの章からも始められます。第3章の桟橋から試すこともできます。章を移る前に、現在の続きは別に保存します。</p><div class="bookgrid">'+
     Book.starts.slice(1).map((i,k)=>btn('jump:'+i,'第'+(k+1)+'章',saved&&i<=saved.best?'current':'')).join('')+'</div><h3>探索から試す</h3><div class="row">'+
      btn('sample:1','甲板で一息')+btn('sample:2','桟橋の五歩','go')+btn('sample:6','幸成の豚')+btn('sample:10','窓枠の高さ')+'</div><p class="prompt">章や探索から始めると、その場面までの本文と図が履歴に入ります。</p>')
 }
 function listenLabel(){
   return label('wave',opts.vol?'聞き直す':'音を聞く')
 }
 function listenButton(key){
   const title=esc((opts.vol?'聞き直す':'この音だけ再生')+'　'+Sound.cues[key][0]);
   return '<button type="button" class="flat listen" data-action="listen:'+key+
     '" title="'+title+'" aria-label="'+title+'">'+listenLabel()+'</button>'
 }
 let previewing=null;
 function listen(key){
   const at=Book.parts.get(key);
   if(!modal.open||!Sound.cues[key]||at===undefined||at>s.pos)return;
   const button=$('#modal [data-action="listen:'+key+'"]');
   if(!button)return;
   if(button===previewing){Sound.stop();return}
   Sound.stop();
   const old=button.getAttribute('aria-label');
   const duration=Math.max(...Sound.cues[key][1].map(([offset,,length])=>offset+length));
   button.style.setProperty('--duration',duration+'s');
   previewing=button;
   button.innerHTML=label('stop','停止');
   button.setAttribute('aria-label','音を停止');
   button.title='音を停止';
   button.classList.add('playing');
   Sound.preview(key,ok=>{
     previewing=null;
     button.innerHTML=ok?listenLabel():label('mute','再生不可');
     button.title=ok?old:'音を再生できません';
     button.setAttribute('aria-label',button.title);
     button.classList.remove('playing')
   })
 }
 function recording(key){
   return '<div class="recording">'+listenButton(key)+'<span>'+esc(Sound.cues[key][0])+'</span></div>'
 }
 function history(c=page().c){
   const sounds=Object.keys(Sound.cues).filter(key=>Book.parts.get(key)<=s.pos);
   if(!c){
     const list=sounds.map(key=>{
       const [chapter,p]=key.split('.');
       return '<article class="note"><small>第'+chapter+'章　'+p+'</small>'+recording(key)+'</article>'
     }).join('');
     dialog('音の履歴','<div class="lognav">'+btn('history',label('history','本文の履歴'),'flat')+'</div>'+list)
   }else{
     let html='<div class="lognav">'+btn('history:'+Math.max(1,c-1),label('back','前章'),'flat',c<=1)+
      (sounds.length?btn('sounds',label('wave','音の履歴'),'flat'):'')+
      btn('history:'+(c+1),'次章'+icon('next'),'flat',c>=page().c)+'</div>';
     for(let i=Book.starts[c];i<=s.pos&&Book.pages[i]?.c===c;i++){
       const f=Book.pages[i],key=c+'.'+f.p;
       if(f.fig)html+=btn('fig:'+f.fig.key,f.fig.title,'entry');
       else{
         const text=i===s.pos?f.text.slice(0,leaf.end):f.text;
         html+='<article class="logline"><small>'+f.p+'</small><div><p>'+dialogue(f,text)+'</p>'+
           (Sound.cues[key]?recording(key):'')+'</div></article>'
       }
       if(f.gate&&!base&&reached(i))html+=btn('replay:'+f.gate,'再訪　'+SCENES[f.gate].title,'bright')
     }
     dialog('履歴　第'+c+'章',html)
   }
   const b=$('.modal-body');b.scrollTop=b.scrollHeight
 }
 function visits(){
   const arr=SCENES.slice(1).filter(x=>reached(Book.gates[x.id]));
   dialog('探索を振り返る','<p>当時の手帳を使います。ここでしたことは本編の記録に残りません。</p>'+
     (arr.length?arr.map(z=>btn('replay:'+z.id,'第'+z.c+'章　'+z.title+'<small>'+z.time+'　'+z.people.map(p=>p.name).join('・')+'</small>','entry')).join(''):'まだ探索できる場面を通っていません。'))
 }
 function notes(k=0){
   const categories=['見た','聞いた','機械の記録','僕の仮説','図版'],list=s.notes.filter(v=>v.at<=s.pos&&v.kind===categories[k]);
   let html='<div class="row">'+categories.map((c,i)=>btn('notes:'+i,c,k===i?'current':'')).join('')+'</div>';
   if(k===3)html+='<h3>いま、どう思う？</h3><textarea id="memo" maxlength="1000" placeholder="考えたことをここに"></textarea>'+btn('write','書き留める','go');
   if(k===4){
     const plates=Book.pages.slice(0,s.pos+1).filter(f=>f.fig).map(f=>f.fig);
     if(s.ended&&s.pos===Book.pages.length-1)plates.push(...Book.pdf);
     html+=plates.map(f=>btn('fig:'+f.key,'第'+f.c+'章　'+f.title,'entry')).join('')||'<p>読み終えた図がここに入ります。</p>'
   }else html+=list.reverse().map(v=>'<div class="note"><strong>'+esc(v.title)+'</strong><small>第'+Book.pages[v.at].c+'章　'+Book.pages[v.at].p+'</small><p>'+noteBody(v)+'</p></div>').join('')||'<p class="prompt">この欄には、まだ記録がありません。</p>';
   dialog('玉麻呂の手帳',html)
 }
 function picture(key){
   const fig=FIGURES.find(f=>f.key===key);
   if(!fig||!Book.pages.slice(0,s.pos+1).some(p=>p.fig===fig)&&!(s.ended&&s.pos===Book.pages.length-1&&Book.pdf.includes(fig)))return;
   dialog(fig.title,'<div class="row">'+btn('zoom','拡大・全体')+btn('notes:4','図の一覧')+(s.ended&&s.pos===Book.pages.length-1?btn('end','巻末へ'):'')+'</div><figure>'+fig.svg+'</figure><p>'+esc(fig.alt)+'</p>',true);
 }

 function slots(mode){
   const saving=mode==='save';
   let items=saving?['1','2','3','4']:['auto','1','2','3','4','before'];
   dialog(saving?'記録する':'記録を開く',items.map(key=>{
     const slot=get(key),tag=key==='auto'?'自動保存':key==='before'?'章移動・最初から読む前':'記録 '+key;
     return btn((saving?'store:':'restore:')+key,tag+'<small>'+(Book.valid(slot)?'第'+Book.pages[slot.pos].c+'章　'+Book.pages[slot.pos].p+'段落　'+(slot.active?SCENES[slot.active].title:''):'空き')+'</small>','entry',!saving&&!Book.valid(slot))
   }).join('')+'<h3>ほかの端末へ</h3><p class="prompt">書き出したファイルには手帳に書いた内容も入ります。</p><div class="row">'+btn('export','続きを書き出す','',cover&&!valid())+'<label>読込　<input id="import" type="file" accept=".json,application/json"></label></div>')
 }
 function settings(){
   dialog('設定','<label class="control">文字の大きさ<input id="scale" type="range" min="0.85" max="1.5" step="0.05" value="'+opts.scale+'"></label>'+
    '<p id="preview" style="font:calc(19px * var(--size))/1.7 var(--serif)">船がゆらりと傾くと、空と海とがそろって僕の右耳へと流れ込んできた。</p>'+
    '<label class="control">音量<input id="vol" type="range" min="0" max="1" step="0.05" value="'+opts.vol+'"></label>'+
    '<label class="control">自動送りの速さ<input id="speed" type="range" min="0.5" max="2" step="0.25" value="'+opts.speed+'"></label>'+
    '<label class="control">揺れや移動の演出を抑える<input type="checkbox" id="still" '+(opts.still?'checked':'')+'></label>'+
    '<p class="prompt">「履歴」で効果音を聞き直せます。消音中は選んだ音だけが鳴ります。</p>'+btn('close','決定','go'))
 }
 function help(){
   dialog('遊び方','<h3>物語を読む</h3><p>本文か右下の矢印を押します。Enter、空白、右矢印でも進みます。左矢印で戻り、H で履歴、N で手帳、Esc でメニュー。図を押すと拡大できます。</p><h3>早送り</h3><p>上の「早送り」を押すか、Ctrl キーを押し続けます。「停止」か本文を押すと止まります。Ctrl キーの場合は指を離してください。探索に入ると早送りが止まります。次の章の冒頭と最後の画面でも止まります。</p><h3>音を聞く</h3><p>「履歴」を開き、本文の下にある波形を押すと、その場面の音だけが鳴ります。「音の履歴」では、ここまでの効果音を聞き比べたり、音の順序を文字で確かめたりできます。</p><h3>探索</h3><p>物語の途中で、全26回の探索に入ります。自動送りもここで止まります。「話す」で人物を選び、周囲に浮かぶ話題を押します。「調べる」で気になる物を選びます。甲板の絵葉書は押すと裏返せます。チェックは一度選んだ印です。新しい話題が出た人には金色の点が付きます。</p><p>「探索を終える」で次の本文に進みます。すべてを調べる必要はありません。あとからメニューの「探索を振り返る」で再訪できます。</p><h3>島を歩く</h3><p>人、印、地面を押すか、矢印または WASD で移動。近づいて決定すると話したり調べたりできます。画面下の一覧か「近くのもの」からも選べます。写真の照合や見回しでは、見たい物の名前を直接選んでください。</p><h3>話題</h3><p>調べた物を覚えておいて、同じ人にもう一度話しかけてみてください。順番で返事が変わることがあります。記録は端末のブラウザに自動保存します。</p><h3>心臓島の殺人</h3><p>小説第12版に基づくゲーム版。殺人や死に関する描写があります。</p>')
 }
 function backup(){if(valid())put('before',get('auto'))}
 function vol(v){
   if(!v&&opts.vol>0)opts.lastVolume=opts.vol;
   opts.vol=v;put('options',opts);Sound.set(opts.vol)
 }
 function act(key){
   const [k,v,kind]=key.split(':'),i=Number(v);
   ctrlAt=0;
   if(fast){
     pause();
     if(k==='next'||k==='fast')return
   }
   if(k!=='auto'&&auto)pause();
   switch(k){
     case 'new':backup();dismiss();start(Book.fresh());break;
     case 'resume':if(valid())start(get('auto'));break;
     case 'jump':case 'sample':
       backup();dismiss();start(Book.fresh(k==='jump'?i:Book.gates[i]));if(k==='sample')enter();break;
     case 'shelf':shelf();break;
     case 'home':
       if(base){s=base;base=null}
       save();pause();dismiss();cover=true;Sound.stop();Sound.scene(0);render();break;
     case 'next':forward();break;
     case 'back':backward();break;
     case 'auto':auto=!auto;render();break;
     case 'fast':beginFast('button');break;
     case 'volume':vol(opts.vol?0:(opts.lastVolume||.45));render();break;
     case 'listen':listen(v);break;
     case 'sounds':history(0);break;
     case 'menu':menu();break;
     case 'settings':settings();break;
     case 'help':help();break;
     case 'save':case 'load':slots(k);break;
     case 'store':
       if(Book.valid(get(v))){dialog('上書きの確認','記録 '+v+' に今の続きを上書きしますか。<div class="row">'+btn('save','やめる')+btn('storeok:'+v,'上書きする','go')+'</div>');break}
       act('storeok:'+v);break;
     case 'storeok':put(v,s);dismiss();message(unavailable?'この画面を開いている間のみ有効です。':'記録 '+v+' に保存しました');break;
     case 'restore':{const rec=get(v);if(Book.valid(rec)){backup();dismiss();start(rec)}break}
     case 'export':{
       const a=document.createElement('a');
       a.href=URL.createObjectURL(new Blob([JSON.stringify(cover?get('auto'):s)],{type:'application/json'}));
       a.download='shinzouzima-save.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);break}
     case 'notes':notes(i||0);break;
     case 'write':{
       const text=el('memo').value.trim();
       if(text){Book.note(s,'僕の仮説',Book.weekday(page().c),text,'writer'+Date.now());save();notes(3)}break}
     case 'history':history(i||page().c);break;
     case 'visits':visits();break;
     case 'replay':{
       const copy=reached(Book.gates[i])&&Book.replay(s,i);
       if(copy&&!base){base=s;s=copy;dismiss();prog().panel=null;render(true)}break}
     case 'nearby':dialog('近くのもの',objects()+'<p>人や物を選ぶと、そこまで歩きます。</p>');loadArt(modal);break;
     case 'flip':{
       const m=prog()?.panel;
       if(s.active===1&&m?.type==='look'&&m.k===2){m.reverse=!m.reverse;render()}
       break}
     case 'lab':if(!Lab.size(s.active))break;prog().panel={type:'lab'};render();Sound.lab(s.active,prog().act);break;
     case 'seek':{
       if(!Lab.size(s.active))break;
       const z=s.active,pier=z===2&&(i===2||i===3),animate=pier&&!opts.still;
       Lab.run(s,i-prog().act,animate);
       if(pier)prog().panel=null;
       render();Sound.lab(z,i);
       if(animate)walk={x:i===2?393:193,y:190,measure:i};
       else if(pier)message(Lab.caption(z,i));
       break}
     case 'person':case 'object':approach(k==='person',i);break;
     case 'talk':if(Book.speak(s,i,kind))render();break;
     case 'reply':Book.reply(s);render();break;
     case 'endpanel':endPanel();break;
     case 'leave':leave(false);break;
     case 'advance':leave(true);break;
     case 'fig':picture(v);break;
     case 'zoom':$('figure').classList.toggle('large');break;
     case 'end':finish();break;
     case 'close':dismiss();render();break
   }
 }
 function move(t){
   const r=prog();if(!r||r.panel||modal.open)return;
   const held=k=>+keys.has(k);
   let dx=held('arrowright')+held('d')-held('arrowleft')-held('a');
   let dy=held('arrowdown')+held('s')-held('arrowup')-held('w');
   const advance=t*(walk?.measure?100:130);
   if(walk){dx=walk.x-r.x;dy=walk.y-r.y}
   const len=Math.hypot(dx,dy);
   if(walk&&len<=advance+.2){
     const target=walk;walk=null;phase=0;
     Book.track(s,target.x,target.y);save();
     if(target.measure)message(Lab.caption(s.active,target.measure));
     if(target.person!==undefined){inspect(target.person,target.k);return}
   }else if(len>0){
     const x=r.x,y=r.y;
     Book.track(s,r.x+dx*advance/len,r.y+dy*advance/len);
     const distance=Math.hypot(r.x-x,r.y-y);
     phase=distance?phase+distance/11:0;
     dir=Math.abs(dx)>Math.abs(dy)?Math.sign(dx):dy<0?2:0
   }else phase=0;
   let dist=39,best=-1;
   Art.maps[s.active].forEach(([x,y],k)=>{
     const d=Math.hypot(x-r.x,y-r.y);
     if(d<dist){dist=d;best=k}
   });
   if(best!==near){
     if(near>=0)el('pin'+near)?.classList.remove('near');
     near=best;if(best>=0)el('pin'+best)?.classList.add('near')
   }
   if(s.active===2&&el('mapinfo')){
     const txt='線から '+r.step+' 歩　'+(r.overlay?'心守では透子は船':'');
     if(el('mapinfo').textContent!==txt)el('mapinfo').textContent=txt
   }
 }
 function loop(ts){
   if(turn)updateTurn(ts);
   if(ctrlAt&&ts>=ctrlAt){ctrlAt=0;beginFast('key')}
   if(fast&&!pressing&&ts>=fastAt)fastStep(ts);
   if(ts-previousTick>=32&&!document.hidden){
     const dt=Math.min(.08,(ts-previousTick)/1000);previousTick=ts;
     if(isMap()&&!cover)move(dt);
     const animated=!cover&&!actors.length&&!s.active&&
       (currentBg===1||currentBg===38||page().c===6||page().c===48);
     if(!modal.open&&!cover&&!actors.length&&(isMap()||animated&&!opts.still))paint(ts/1000)
   }
   requestAnimationFrame(loop)
 }
 world.addEventListener('click',e=>{
   if(turn||cover||!isMap()||prog().panel)return;
   const rect=world.getBoundingClientRect();
   const u=(e.clientX-rect.left)*512/rect.width,v=(e.clientY-rect.top)*288/rect.height;
   const k=Art.characterAt(s.active,u,v,prog().x,512*rect.height/(288*rect.width));
   if(k>=0){approach(true,k);return}
   const x=Math.max(47,Math.min(s.active===2?393:464,u)),y=Math.max(124,Math.min(237,v));
   if(opts.still){Book.track(s,x,y);render()}else walk={x,y}
 });
 // タップの途中でボタンを含む画面を差し替えると click が届かない。
 document.addEventListener('pointerdown',()=>{ctrlAt=0;pressing=true});
 function releasePointer(){pressing=false;if(fast)fastAt=performance.now()+fastInterval}
 document.addEventListener('pointerup',releasePointer);
 document.addEventListener('pointercancel',releasePointer);
 document.addEventListener('click',event=>{
   if(turn){updateTurn(performance.now(),true);return}
   const target=event.target.closest('[data-action]');if(target&&!target.disabled)act(target.dataset.action)
 });
 document.addEventListener('keydown',e=>{
   if(turn){
     if(['Enter',' ','ArrowRight','ArrowLeft','Escape'].includes(e.key)){
       e.preventDefault();
       if(!e.repeat)updateTurn(performance.now(),true)
     }
     return
   }
   if(e.key==='Control'){
     if(!e.repeat&&!e.isComposing&&!e.altKey&&!e.metaKey&&!e.shiftKey&&!fast&&canFast())ctrlAt=performance.now()+300;
     return
   }
   ctrlAt=0;
   if(fast==='key')pause();
   if(e.isComposing||e.altKey||e.ctrlKey||e.metaKey||modal.open)return;
   const k=e.key.toLowerCase();
   if(fast&&k==='escape'){e.preventDefault();pause();return}
   if(k==='escape'){e.preventDefault();if(s.active&&!cover)backward();else if(!cover)menu();return}
   if(cover)return;
   if(k==='n'){notes();return}if(k==='h'){history();return}
   if(isMap()&&!prog().panel&&['arrowup','arrowdown','arrowright','arrowleft','a','w','s','d'].includes(k)){
     e.preventDefault();walk=null;keys.add(k);return
   }
   if(e.repeat)return;
   if(k==='arrowleft'&&!s.active){e.preventDefault();backward();return}
   if(k==='arrowright'&&!s.active){e.preventDefault();act('next');return}
   if(k!=='enter'&&k!==' '||e.target.tagName==='BUTTON')return;
   e.preventDefault();
   if(!s.active)act('next');
   else if(!prog().panel){
     if(!isMap())$('.person')?.focus();
     else if(near>=0)el('pin'+near)?.click();else act('nearby')
   }
   else if(prog().panel.type==='talk'&&!prog().panel.turn)act('reply');
   else act('endpanel')
 });
 document.addEventListener('keyup',e=>{
   if(e.key==='Control'){ctrlAt=0;if(fast==='key')pause()}
   keys.delete(e.key.toLowerCase());if(isMap()&&!cover)save()
 });
 function reflow(){
   if(cover||s.active||page().fig)return;
   fitReading();scheduleReading();
   if(page().c===48)paint(performance.now()/1000)
 }
 window.addEventListener('resize',reflow);
 document.fonts?.addEventListener('loadingdone',reflow);
 window.addEventListener('blur',()=>{pressing=false;ctrlAt=0;if(fast)pause();keys.clear();save()});
 window.addEventListener('pagehide',()=>{updateTurn(performance.now(),true);save()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();updateTurn(performance.now(),true);save();Sound.stop()}else render()});
 modal.addEventListener('cancel',e=>{e.preventDefault();act('close')});
 modal.addEventListener('input',e=>{
   const {id,value,checked}=e.target;
   if(!['vol','scale','speed','still'].includes(id))return;
   if(id==='vol')vol(Number(value));else opts[id]=id==='still'?checked:Number(value);
   document.documentElement.style.setProperty('--size',opts.scale);put('options',opts);
   if(id==='scale')reflow()
 });
 modal.addEventListener('change',async e=>{
   if(e.target.id!=='import')return;
   try{
     let file=e.target.files[0];if(!file||file.size>3000000)throw Error();
     const state=Book.upgrade(JSON.parse(await file.text()));
     if(!Book.valid(state))throw Error();
     backup();dismiss();start(state)
   }catch{dialog('読込','この記録は開けませんでした。ゲーム版1.0〜1.10で書き出したJSONを選んでください。')}
 });
 // 初回表示と演出停止時にも、読み込みが終わったシートを反映する。
 for(const key of ['steps','island','shore']){
   const img=document.createElement('img');
   Art.sheets[key]=img;
   img.onload=()=>{if(!cover&&(isMap()||page().c===48))paint(performance.now()/1000)};
   img.src=asset('field',key)
 }
 render();requestAnimationFrame(loop)
})();

