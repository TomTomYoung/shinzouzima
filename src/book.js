'use strict';
// A save points to a paragraph (or a figure) and a character in it.
// Window size, font and line breaks never renumber the story or its exploration gates.
const Book=(()=>{
  const pages=[],starts=[],gates=[],pdf=[],parts=new Map();
  const times=[1,8,13,19,34,49], days=['土曜日','日曜日','月曜日','火曜日','水曜日'];
  const weekday=c=>days[times.findIndex(x=>x>c)-1];
  const byParagraph=new Map();
  for(const f of FIGURES){
    const id=f.c+'.'+f.p;
    if(!byParagraph.has(id))byParagraph.set(id,[]);
    byParagraph.get(id).push(f)
  }
  // Reconstruct 1.8.0 screen numbers only when importing old saves.
  let legacy;
  function oldScreens(text){
    const out=[];
    while(text.length>110){
      let i=105;
      while(i>46&&!/[。！？、…　]/.test(text[i-1]))i--;
      if(i<=46)i=104;
      while(/[」』）〉、。！？…]/.test(text[i]||''))i++;
      out.push(text.slice(0,i));text=text.slice(i)
    }
    return [...out,text]
  }
  for(let c=1;c<STORY.length;c++){
    starts[c]=pages.length;
    STORY[c].forEach((source,j)=>{
      const p=j+1,id=c+'.'+p;
      parts.set(id,pages.length);
      pages.push({c,p,text:source});
      for(const fig of byParagraph.get(id)||[]){
        if(c===48&&p===STORY[c].length)pdf.push(fig);
        else pages.push({c,p,fig})
      }
      const gate=SCENES.find(x=>x&&x.c===c&&x.p===p);
      if(gate){pages[pages.length-1].gate=gate.id;gates[gate.id]=pages.length-1}
    })
  }
  // 最初の景に続けて、切り替わる段落と次の景を順に置く。0 は表紙。
  const bg=[
    [],[1,143,40],[2,31,3,44,4],[5,7,6,10,5,53,7,88,5],[8,104,9],
    [10],[12,8,11,109,12],[13,38,15,52,13],[13],[14],[16],
    [13,88,17],[46,33,18,37,19],[39,10,19,32,13,72,5],[20],
    [51,4,21,15,22,73,8,83,9],[15,22,11,57,15],[14,16,18,39,23],
    [3,19,4],[15,28,23,69,24,85,23],[23,11,24,60,23],[25],
    [25,13,26,44,27],[13,2,28,58,13],[13,51,29],[29,49,30],
    [47],[47],[47,48,41],[41],[41],[32],[41],
    [50,12,29,33,49,42,42,63,45,78,48],
    [5,54,33],[5,41,34,92,5],[5,19,35,60,5,72,40],[36,35,37,90,36],
    [31,56,38],[38,9,43,19,31],[31],[31],[31],[31,93,32,96,31],
    [31],[31],[31],[38,4,31],[41,51,44]
  ];
  const stageOf=({c,p})=>{
    const a=bg[c];let image=a[0];for(let i=1;i<a.length;i+=2)if(p>=a[i])image=a[i+1];
    return image
  };
  const positions=[null,40,5,7,8,10,11,13,13,16,17,20,9,11,23,24,27,28,47,41,41,41,41,33,35,37,43];
  function fresh(pos=0){return {format:3,edition:12,pos,offset:0,best:pos,active:0,progress:{},notes:[],flags:{},seen:{},ended:false}}
  function oldPositions(){
    // 1.8.1 は段落単位、1.8.0 は長文を分割した画面単位で保存していた。
    // 改段前の冒頭とコーラの場面はそれぞれ旧版の一画面に収まる。
    const added=new Set([2,16,17,66,140,141]);
    const paragraphs=[],screens=[];
    pages.forEach((f,pos)=>{
      if(f.c===1&&!f.fig&&added.has(f.p))return;
      paragraphs.push(pos);
      if(f.fig){screens.push({pos,offset:0});return}
      let offset=0;
      for(const text of oldScreens(f.text)){
        screens.push({pos,offset});
        offset+=text.length
      }
    });
    return {paragraphs,screens}
  }
  function upgrade(record){
    const s=migratePosition(record);
    const deck=s?.progress?.[1];
    // 旧版で甲板の見回しを開いたまま保存した場合も、調査済みの物は残す。
    if(s?.format!==3||!deck||(![1,2].includes(deck.act)&&deck.panel?.type!=='lab'))return s;
    const panel=deck.panel?.type==='lab'?null:deck.panel;
    return {...s,progress:{...s.progress,1:{...deck,act:0,panel}}}
  }
  function migratePosition(s){
    if(!s||![1,2].includes(s.format))return s;
    const old=s.format===1&&s.edition===undefined;
    if(!old&&s.edition!==12)return s;
    legacy??=oldPositions();
    const {paragraphs,screens}=legacy;
    // 第11版の第1章だけは対応する旧第12版の場面から再開する。
    const v17Start=128,v18Start=169;
    const marks=[[127,159],[124,144],[120,143],[117,142],[116,141],[115,140],[114,139],[113,138],[112,137],
      [110,121],[49,49],[19,34],[14,21],[12,17],[9,14],[6,11],[2,4],[1,2],[0,1]];
    function locate(i,offset=0){
      if(!Number.isInteger(i)||i<0)return {};
      if(s.format===2){
        if(i===0&&offset>=STORY[1][0].length)
          return {pos:parts.get('1.2'),offset:offset-STORY[1][0].length};
        // 旧14段落の後半は新しい台詞から読み直す。
        if(i===13&&offset>=STORY[1][14].length)return {pos:parts.get('1.16'),offset:0};
        return {pos:paragraphs[i],offset}
      }
      if(!old)return screens[i]||{};
      if(i>=v17Start)return screens[i-v17Start+v18Start]||{};
      if(i===119)return {pos:gates[1],offset:0};
      const p=marks.find(([k])=>k<=i)[1];
      return {pos:paragraphs[p-1],offset:0}
    }
    const {pos,offset}=locate(s.pos,s.offset);
    const best=s.pos===s.best?pos:locate(s.best).pos;
    const out={...s,format:3,edition:12,pos,offset,best};
    if(old&&s.progress?.[1]?.panel?.type==='talk')
      out.progress={...s.progress,1:{...s.progress[1],panel:null}};
    if(Array.isArray(s.notes))out.notes=s.notes.map(n=>n&&({...n,at:locate(n.at).pos}));
    if(s.seen&&typeof s.seen==='object'&&!Array.isArray(s.seen))
      out.seen=Object.fromEntries(Object.entries(s.seen).map(([k,v])=>[locate(+k).pos,v]));
    return out
  }
  function valid(s){
    const obj=x=>typeof x==='object'&&x!==null&&!Array.isArray(x);
    const idx=(i,n)=>Number.isInteger(i)&&i>=0&&i<n;
    if(!obj(s)||s.format!==3||s.edition!==12||!idx(s.pos,pages.length)||!idx(s.best,pages.length)||s.best<s.pos||
      !idx(s.offset,pages[s.pos].text?.length||1)||
      !idx(s.active,SCENES.length)||typeof s.ended!=='boolean'||!obj(s.progress)||!obj(s.flags)||!obj(s.seen)||
      !Array.isArray(s.notes)||!s.notes.every(x=>obj(x)&&idx(x.at,pages.length)&&
        ['body','kind','title','key'].every(k=>typeof x[k]==='string')))return false;
    if(s.active&&(pages[s.pos].gate!==s.active||!s.progress[s.active]))return false;
    for(const [id,r] of Object.entries(s.progress)){
      const z=SCENES[id];
      if(!idx(+id,SCENES.length)||!z||!obj(r)||!Number.isFinite(r.x)||!Number.isFinite(r.y)||
        r.x<47||r.x>464||r.y<124||r.y>237||!idx(r.step,6)||!idx(r.high,6)||
        !idx(r.act,Lab.size(+id)||1)||!['look','talk','extra','trace'].every(k=>Array.isArray(r[k])&&
          r[k].every(i=>idx(i,(k==='look'||k==='trace'?z.spots:z.people).length))))return false;
      const m=r.panel;
      if(m===null)continue;
      if(!obj(m)||!['talk','choices','lab','look'].includes(m.type))return false;
      if(m.type==='lab'){if(!Lab.size(+id))return false;continue}
      if(!idx(m.k,(m.type==='look'?z.spots:z.people).length))return false;
      if(m.type==='talk'&&(m.name!==z.people[m.k].name||!['bonus','base','extra'].includes(m.kind)||
        !idx(m.turn,2)||!['a','q','topic'].every(k=>typeof m[k]==='string')))return false;
    }
    return true
  }

  function enter(s){
    const id=pages[s.pos].gate;
    if(!id)return false;
    s.active=id;
    s.progress[id]??={x:id===2?193:245,y:id===2?190:184,look:[],talk:[],extra:[],act:0,step:0,trace:[],panel:null,overlay:false,high:0};
    return true
  }
  function jump(s,n){
    if(!Number.isInteger(n)||!pages[n])return false;
    s.active=0;s.pos=n;s.offset=0;s.best=Math.max(n,s.best);
    return true
  }
  function step(s,dir=1){
    if(dir===1&&s.pos===pages.length-1){s.ended=true;return false}
    return jump(s,s.pos+dir)
  }
  // A replay carries only what this playthrough knew at that page.
  function replay(s,id){
    if(gates[id]>s.pos||!gates[id])return null;
    const r=JSON.parse(JSON.stringify(s));r.pos=r.best=gates[id];r.offset=0;r.ended=false;
    r.notes=r.notes.filter(x=>x.at<=r.pos);
    for(const k in r.progress)if(+k>id)delete r.progress[k];
    for(const k in r.flags)if(r.flags[k]>id)delete r.flags[k];
    for(const k in r.seen)if(+k>r.pos)delete r.seen[k];
    enter(r);return r
  }
  function note(s,kind,title,body,key){
    if(!s.notes.some(n=>n.key===key))s.notes.push({kind,title,body,key,at:s.pos})
  }
  function visit(s,k){
    const n=s.active,r=s.progress[n],z=SCENES[n],it=z.spots[k];if(!it)return;
    if(!r.look.includes(k))r.look.push(k);
    r.trace.push(k);if(r.trace.length>5)r.trace.shift();
    if(n===3&&r.trace.slice(-2).join()==='3,0')r.weighed=true;
    if(n===10&&k===2)r.handle=true;
    if(n===2&&k===1)r.overlay=true;
    if(n===2&&k===3){r.ticket=true;r.toldAfterTicket=false}
    r.panel={type:'look',k};
    const recorded={2:[1],3:[2,3],5:[1],7:[2],9:[1],12:[0],13:[1,3],15:[0,1],19:[0,1,2],20:[0,1],21:[0,1,2,3,4],23:[3],24:[0,1,2]};
    const hypothesis=n===17||n===9&&k===2||n===24&&k===3;
    const isLog=recorded[n]?.includes(k);
    note(s,hypothesis?'僕の仮説':isLog?'機械の記録':'見た',n===17?'試し用の島　'+it[0]:it[0],it[1],'look'+n+'.'+k)
  }
  function track(s,x,y){
    const n=s.active,r=s.progress[n];
    r.x=Math.max(47,Math.min(n===2?393:464,x));r.y=Math.max(124,Math.min(237,y));
    if(n===2){
      r.step=Math.floor(Math.max(0,r.x-193)/40);
      r.high=Math.max(r.high,r.step);
      if(r.overlay&&r.step===5)r.reached=true;
      if(r.x<=194&&r.reached)r.returned=true;
    }
  }
  const extras=[
    [2,0,23,r=>r.returned,'おかえり、とっこちゃん','ただいま。……って、あたし一歩も動いてねえよ'],
    [2,1,23,r=>r.toldAfterTicket,'あの子、いまどっちのお客さん？','船にゃいないよ。お前さん、さっきからそいつに話しかけてるじゃないか。'],
    [3,0,25,r=>r.weighed,'僕と鞄を一緒に量ったらさ。','鞄の方が重かったってことにしといてやるよ。'],
    [4,1,26,r=>r.shown,'ここに書いといたの、読める？','ううん。爪のあとしかないよ。痛くない？'],
    [6,0,20,r=>r.waited,'〈まだ？〉　幸成君が先にしびれを切らした。','「待ってるの。君が先に、まだ、って言うのを」　〈ずるい〉'],
    [7,0,18,r=>r.piled,'マリーさん。ほら、二人で二杯です。','そうかい。さっきも二人で二杯だったねえ。そっちの二人はもう帰ったのかい？'],
    [11,0,24,r=>r.close,'これで、弟さんの顔、よく見える？','もうちょい、こっちだ。……竿なんか置いときゃいいんだ。'],
    [10,0,21,r=>r.lowered,'ユマさん、僕が見えたとこまで指させば、わざわざ屈まなくてもよかったのに。','あたしが立っちまうと、あんたの見たもんが分かんなくなるね。']
  ];
  function special(s,k){
    return extras.findIndex(([n,i,to,ok])=>n===s.active&&k===i&&ok(s.progress[n]))
  }
  function speak(s,k,kind='base'){
    const n=s.active,r=s.progress[n],t=SCENES[n].people[k];if(!t)return false;
    let {name,q,a,topic}=t;
    if(kind==='extra'){
      if(!r.talk.includes(k)||!r.look.includes(t.when))return false;
      q=t.q2;a=t.a2;topic=SCENES[n].spots[t.when][0];
      if(!r.extra.includes(k))r.extra.push(k)
    }else if(kind==='bonus'){
      const i=special(s,k);
      if(i<0)return false;
      [, , , , q,a]=extras[i];topic='もうひと言';
    }else{
      if(!r.talk.includes(k))r.talk.push(k)
    }
    r.panel={type:'talk',k,kind,q,a,name,topic,turn:0};
    return true
  }
  function reply(s){
    const r=s.progress[s.active],m=r.panel;
    if(m?.type!=='talk')return;
    m.turn=1;
    if(s.active===2&&m.k===0&&r.ticket)r.toldAfterTicket=true;
    if(s.active===4&&m.k===1&&!r.look.includes(1))r.shown=true;
    if(m.kind==='bonus')s.flags[special(s,m.k)]=s.active;
    note(s,'聞いた',m.name+'　'+m.topic,m.q+'\n'+m.a,'say'+s.active+'.'+m.k+'.'+m.kind)
  }
  function echo(s){
    const n=s.active,r=s.progress[n],a=[];
    if(n===23&&s.flags[0])a.push('土曜の僕の足跡　　●　●　●　●　●　　五歩目でも、僕はまだ桟橋にいた。');
    if(n===23&&s.flags[1])a.push('茶封筒の栞　あの時、僕の指が押さえていた耳は、いまもここにある。');
    if(n===25&&s.flags[2])a.push('修が僕の手を見た。「お前の荷物、今日は軽いか」');
    if(n===26&&s.flags[3]&&r.look.includes(2))a.push('僕は掌をひらいた。さゆ子さんも、黙って自分の手をひらいた。あの時刻はもう、どっちの手にも残っていない。');
    if(n===20&&s.flags[4])a.push('土曜の覚え書き　先に「まだ？」と言ったのは幸成君。二番目に待ちきれなくなったのが僕。');
    if(n===18&&s.flags[5]&&r.look.includes(0)&&r.talk.includes(2))a.push('マリーさんが僕の器を覗いた。「今日は何人ぶんのあんただい」');
    if(n===24&&s.flags[6])a.push('僕の手帳　赤い頭と黒い頭。二本並べて描いた。釣り竿を振る隙間がない。');
    if(n===21&&s.flags[7])a.push('ユマさんとつけた傷の高さで便箋を折る。取っ手の下は、やっぱり見えない。');
    return a
  }
  return {pages,starts,upgrade,parts,gates,pdf,weekday,stageOf,positions,fresh,valid,enter,step,jump,replay,note,visit,track,extras,special,speak,reply,echo}
})();

