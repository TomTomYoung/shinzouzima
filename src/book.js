'use strict';
// A save points to a paragraph (or a figure) and a character in it.
// Window size, font and line breaks never renumber the story or its exploration gates.
const Book=(()=>{
  const pages=[],starts=[],gates=[],pdf=[],parts=new Map();
  const titles=[null,
    '海の上で','二つの五〇五','桟橋の五歩','水の勘定','六枚の窓','僕の相手',
    '金魚の椀','朝の食卓','雨の十二秒','二度の三分間','高窓','赤い手拭い',
    '便箋の表','二本のマッチ','巡回時計','足台をしまう','鍵と橋','祭りの続き',
    '七歩半','一つ前の印','赤い石','長い穴','心守の中の僕','勝手口',
    '息をしろ','五人の浜','七輪の裏','テープの終わり','豚が止まる','二階の十秒',
    'さゆ子へ','靴の縁','夜の屋敷','船長の茶封筒','二席のバス','話したこと',
    '本土の港','あの子のぶん','浅瀬を渡る','三本の痕','砂の「れ」','手紙の字',
    '鉛筆の鈴','靴を履く','一つの嘘','いつもの偽物','笛が一度','二人の返事'
  ];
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
  // 改稿前の段落の字数。1.8.0で複数画面だったものは [字数, 画面数]。
  const priorText={
    '2.2':[111,2],'2.3':68,'2.4':[172,2],'2.5':61,'2.6':75,'2.7':23,'2.8':17,
    '2.10':11,'2.11':73,'2.12':32,'2.13':18,'2.14':54,'2.15':16,'2.17':20,
    '2.22':62,'2.23':54,'2.24':21,'2.25':30,'2.29':60,'2.36':28,'2.39':76,
    '2.41':20,'2.46':52,'2.47':67,'2.50':43,'2.56':7,'2.57':[134,2],'2.61':52,
    '2.66':93,'2.67':[153,2],'2.68':19,'2.80':92,'2.81':67,'2.82':15,'2.83':27,
    '2.84':16,'2.85':91,'2.86':70,'2.88':75,'2.89':45,'2.97':[125,2],'2.98':18,
    '2.99':53,'2.103':64,'3.2':64,'3.4':59,'3.5':61,'3.6':20,'3.7':90,
    '3.9':62,'3.16':20,'3.20':74,'3.30':43,'3.32':78,'3.36':50,'3.42':[178,2],
    '3.82':[142,2],'3.96':61,'3.100':41,'4.63':[151,2],'4.74':94,'4.78':90,'4.95':81,
    '4.111':77,'4.112':65,'5.3':71,'5.75':95,'5.103':[121,2],'5.111':90,'6.50':77,
    '6.54':[113,2],'6.65':45,'6.68':29,'7.1':106,'7.3':47,'7.14':[121,2],'7.15':73,
    '7.19':32,'7.24':25,'7.29':66,'7.33':95,'7.39':61,'7.46':29,'8.8':96,
    '8.9':100,'8.10':56,'8.40':54,'8.41':61,'9.31':11,'9.104':55,'10.30':12,
    '10.31':77,'10.33':45,'10.34':15,'11.74':11,'11.75':80,'12.1':[111,2],'12.3':[113,2],
    '12.32':59,'12.33':90,'13.33':69,'13.34':[111,2],'13.42':31,'13.44':42,'13.56':[123,2],
    '13.63':74,'13.66':89,'13.76':24,'14.6':83,'14.11':23,'15.87':92,'15.94':17,
    '16.31':40,'16.34':72,'17.35':84,'17.38':76,'17.39':66,'17.41':19,'18.23':46,
    '18.25':79,'18.47':92,'19.12':22,'19.18':79,'19.19':34,'20.73':79,'21.4':50,
    '21.8':64,'22.73':[113,2],'23.7':108,'23.11':[127,2],'23.12':99,'23.13':54,'23.14':28,
    '23.21':65,'24.39':67,'25.3':65,'25.24':40,'26.7':30,'26.9':29,'27.21':81,
    '27.22':[195,2],'27.23':21,'27.24':16,'27.25':79,'27.29':104,'27.42':92,'27.43':53,
    '27.60':83,'28.2':61,'28.8':106,'28.22':28,'29.4':26,'29.12':[152,2],'29.40':97,
    '29.46':53,'29.52':80,'30.2':48,'30.11':[124,2],'30.12':95,'31.3':92,'32.5':34,
    '32.14':76,'33.65':36,'33.76':105,'34.51':69,'34.52':51,'34.63':21,'34.77':63,
    '34.80':61,'34.91':13,'34.93':68,'35.16':29,'35.19':50,'35.20':87,'35.34':58,
    '36.69':38,'37.90':77,'37.91':30,'38.18':85,'38.45':16,'38.46':74,'39.10':79,
    '39.19':37,'40.58':24,'41.10':70,'42.5':27,'42.9':60,'43.93':39,'43.96':24,
    '44.1':35,'45.4':102,'45.32':66,'46.2':[120,2],'46.37':72,'47.13':74,'47.16':55,
    '48.5':41,'48.20':[126,2],'48.68':[112,2]
  };
  function fresh(pos=0){return {format:3,edition:12,revision:1,pos,offset:0,best:pos,active:0,progress:{},notes:[],flags:{},seen:{},ended:false}}
  function oldPositions(){
    // 1.8.1 は段落単位、1.8.0 は長文を分割した画面単位で保存していた。
    // 改段前の冒頭とコーラの場面はそれぞれ旧版の一画面に収まる。
    const added=new Set([2,16,17,66,140,141]);
    const paragraphs=[],screens=[];
    pages.forEach((f,pos)=>{
      if(f.c===1&&!f.fig&&added.has(f.p))return;
      paragraphs.push(pos);
      if(f.fig){screens.push({pos,offset:0});return}
      const prior=priorText[f.c+'.'+f.p];
      if(prior){
        for(let i=0;i<(prior[1]||1);i++)screens.push({pos,offset:0});
        return
      }
      let offset=0;
      for(const text of oldScreens(f.text)){
        screens.push({pos,offset});
        offset+=text.length
      }
    });
    return {paragraphs,screens}
  }
  function upgrade(record){
    let s=migratePosition(record);
    // 書き換えた段落の途中だけ、旧版の文字位置を引き継がず段落頭から読み直す。
    if(s?.format===3&&s.edition===12&&s.revision===undefined){
      const f=pages[s.pos],prior=f?.text&&priorText[f.c+'.'+f.p];
      const reset=prior&&Number.isInteger(s.offset)&&s.offset>0&&s.offset<(prior[0]||prior);
      s={...s,revision:1,offset:reset?0:s.offset}
    }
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
  return {pages,starts,titles,upgrade,parts,gates,pdf,weekday,stageOf,positions,fresh,valid,enter,step,jump,replay,note,visit,track,extras,special,speak,reply,echo}
})();

