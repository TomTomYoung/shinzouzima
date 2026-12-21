const assert=require('node:assert/strict'),test=require('node:test');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..');
const load=file=>fs.readFileSync(path.join(root,file),'utf8');
const context=vm.createContext({});
for(const file of ['story/novel.js','story/explore.js','art/cast.js'])vm.runInContext(load(file),context);
const {Cast,STORY,SCENES}=vm.runInContext('({Cast,STORY,SCENES})',context);

test('ADV portrait cues are in bounds, non-overlapping and skip diagrams and unavailable characters',()=>{
  const seen=new Set();
  for(const [chapter,cuts] of Object.entries(Cast.cuts)){
    const c=Number(chapter);
    let end=0;
    for(const [first,last,...names] of cuts){
      assert.ok(first>end&&last>=first&&last<=STORY[c].length,chapter+'.'+first);
      end=last;
      for(let p=first;p<=last;p++){
        const keys=Cast.story({c,p});
        assert.equal(keys.length,names.length);
        assert.ok(keys.every(Boolean));
        assert.equal(Cast.story({c,p,fig:{}}).length,0);
        for(const key of keys)seen.add(key)
      }
    }
  }
  for(let p=1;p<=11;p++)assert.equal(Cast.story({c:1,p}).length,0);
  for(const [c,p] of [[7,39],[15,4],[23,6],[31,1],[43,94],[48,75]])assert.equal(Cast.story({c,p}).length,0);
  assert.deepEqual(Array.from(Cast.story({c:6,p:25})),['yukinari']);
  assert.deepEqual([...seen].sort(),fs.readdirSync(path.join(root,'art/cast')).map(f=>f.replace('.webp','')).sort());
});
test('all exploration partners and both injury variants match the timeline',()=>{
  let count=0;
  for(const z of SCENES.slice(1)){
    for(const panel of [null,{type:'look'},{type:'lab'}])assert.equal(Cast.conversation(z,panel).length,0);
    z.people.forEach(({name},k)=>{
      count++;
      const first=Cast.key(name,z.c);
      assert.ok(first);
      for(const type of ['talk','choices']){
        const convo=Cast.conversation(z,{k,type});
        assert.equal(convo[0],first);
        assert.equal(convo.length,name==='幸成'?1:2)
      }
    })
  }
  assert.equal(count,40);
  assert.equal(Cast.key('修',3),'osamu');
  assert.equal(Cast.key('修',37),'osamu_hospital');
  assert.equal(Cast.key('ユマ',3),'yuma');
  assert.equal(Cast.key('ユマ',11),'yuma_window');
  for(const name of ['心守','幸人','さゆ子の母','留守番'])assert.equal(Cast.key(name,7),null)
});
test('the portable game contains byte-identical alpha WebPs, excluding both design-only portraits',()=>{
  const html=require('../tools/pack.cjs')();
  const packed=JSON.parse(html.match(/id="cast-data">([^<]+)<\/script>/)[1]);
  assert.equal(Object.keys(packed).length,17);
  for(const [key,url] of Object.entries(packed)){
    const bytes=fs.readFileSync(path.join(root,'art/cast',key+'.webp'));
    assert.equal(bytes.toString('ascii',8,16),'WEBPVP8X');
    assert.ok(bytes[20]&16,'alpha '+key);
    assert.equal(url,'data:image/webp;base64,'+bytes.toString('base64'))
  }
  assert.ok(!packed.yukihito && !packed.mother);
});
