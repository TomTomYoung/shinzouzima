const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name));
const ctx=vm.createContext({});
for(const file of ['story/novel.js','art/figures.js','story/explore.js','src/book.js','art/cast.js','art/direction.js','src/art.js'])
  vm.runInContext(read(file).toString(),ctx);
const {Cast,Direction:D,Book,Art,SCENES}=vm.runInContext('({Cast,Direction,Book,Art,SCENES})',ctx);
const check=(key,i)=>assert.ok(Number.isInteger(i)&&i>=0&&i<D.moods[key].split(' ').length,key+' '+i);

test('各カットの人物、表情、段落の対応を確認。分割位置や戻る操作に依存しない',()=>{
  for(const [chapter,cuts] of Object.entries(Cast.cuts)){
    const c=+chapter;
    assert.equal(Object.keys(D.acting[c]).length,cuts.length);
    for(const [start,end,...roles] of cuts){
      const lanes=D.acting[c][start];
      assert.equal(lanes.length,roles.length);
      for(const lane of lanes){
        assert.match(lane,/^[0-9ab]+$/);
        assert.equal(lane.length,end-start+1,chapter+'.'+start)
      }
    }
  }
  for(const f of Book.pages){
    const moods=D.story(f);
    assert.deepEqual(Object.keys(moods),Array.from(Cast.story(f)));
    for(const [key,i] of Object.entries(moods))check(key,i);
    if(!f.fig)assert.deepEqual(moods,D.story({c:f.c,p:f.p}))
  }
  assert.equal(D.story({c:1,p:21}).tamamaro,3);
  assert.equal(D.story({c:11,p:140}).yuma_window,3);
  assert.equal(D.story({c:32,p:1}).toko,8);
  assert.equal(D.story({c:48,p:25}).tamamaro,7)
});

test('全88話題の質問と返答で、話者欄と立ち絵に使える表情が決まる',()=>{
  let count=0;
  for(const z of SCENES.slice(1)){
    assert.equal(D.talk[z.id].length,z.people.length);
    for(const [k,person] of z.people.entries()){
      const role=Cast.key(person.name,z.c),poses=D.talk[z.id][k].split(' ');
      const kinds=['base','extra'];
      if(Book.extras.some(([n,i])=>z.id===n&&i===k))kinds.push('bonus');
      assert.equal(poses.length,kinds.length+1);
      for(const pair of poses)assert.match(pair,/^[0-9ab]{2}$/);
      const select=D.conversation(z,{type:'choices',k});
      check(role,select[role]);check('tamamaro',select.tamamaro);
      for(const kind of kinds){
        count++;
        for(const turn of [0,1]){
          const m={type:'talk',k,kind,turn},moods=D.conversation(z,m);
          assert.equal(Cast.conversation(z,m)[0],role);
          check(role,moods[role]);check('tamamaro',moods.tamamaro)
        }
      }
    }
    assert.equal(Object.keys(D.conversation(z,{type:'look'})).length,0);
  }
  assert.equal(count,88);
  assert.equal(D.conversation(SCENES[2],{type:'talk',kind:'base',turn:0,k:2}).tamamaro,9)
});

test('全景、探索の地面、表情シートが単体版にも揃い、切り出し領域が原画に収まる',()=>{
  const html=require('../tools/pack.cjs')();
  const group=name=>JSON.parse(html.split('id="'+name+'-data">')[1].split('</script>')[0]);
  const scenes=new Set([0,...Book.positions.slice(1),...Book.pages.map(Book.stageOf)].map(String));
  for(const n of Object.keys(Art.maps))scenes.add('map-'+n);
  assert.equal(scenes.size,59);
  const sheets=group('expressions'),backgrounds=group('backdrops');
  assert.deepEqual(Object.keys(backgrounds).sort(),[...scenes].sort());
  assert.deepEqual(Object.keys(sheets).sort(),Object.keys(D.sheets).sort());
  for(const [folder,assets] of [['expressions',sheets],['backdrops',backgrounds]]){
    for(const [key,data] of Object.entries(assets)){
      const bytes=read('art/'+folder+'/'+key+'.webp');
      assert.equal(bytes.toString('ascii',8,12),'WEBP');
      assert.ok(data==='data:image/webp;base64,'+bytes.toString('base64'),folder+'/'+key)
    }
  }
  let count=0;
  for(const [key,[cols,rows,x,y,w,h,width,height]] of Object.entries(D.sheets)){
    const sheet=read('art/expressions/'+key+'.webp'),original=read('art/cast/'+key+'.webp');
    assert.ok(sheet[20]&16,'alpha '+key);
    for(const [buf,W,H] of [[sheet,cols*w,rows*h],[original,width,height]]){
      assert.equal(buf.toString('ascii',12,16),'VP8X');
      assert.equal(buf.readUIntLE(24,3)+1,W,key);assert.equal(buf.readUIntLE(27,3)+1,H,key)
    }
    assert.equal(D.moods[key].split(' ').length,cols*rows,key);
    assert.ok(x>=0&&y>=0&&x+w<=width&&y+h<=height);
    count+=cols*rows-1
  }
  assert.equal(count,106)
});

test('島影、水上機、星空、病室はそれぞれ本文の切り替わりを待つ',()=>{
  for(const [c,p,before,after] of [[1,143,1,40],[11,88,13,17],[33,78,45,48],[37,35,36,37],[39,9,38,43],[48,51,41,44]]){
    assert.equal(Book.stageOf({c,p:p-1}),before);
    assert.equal(Book.stageOf({c,p}),after)
  }
});
