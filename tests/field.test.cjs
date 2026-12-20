const assert=require('node:assert/strict'),test=require('node:test');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name));
const ctx=vm.createContext({});
for(const name of ['story/novel.js','story/explore.js','src/art.js'])vm.runInContext(read(name).toString(),ctx);
const {Art,SCENES}=vm.runInContext('({Art,SCENES})',ctx);
const sheets={steps:[384,432],island:[576,768],shore:[720,600]};
for(const [key,[naturalWidth,naturalHeight]] of Object.entries(sheets))
  Art.sheets[key]={key,naturalWidth,naturalHeight};

test('探索用の透過画像3枚が正しいサイズで単体版にも収録される',()=>{
  const html=require('../tools/pack.cjs')();
  const packed=JSON.parse(html.match(/id="field-data">([^<]+)<\/script>/)[1]);
  assert.deepEqual(Object.keys(packed).sort(),Object.keys(sheets).sort());
  for(const [key,[w,h]] of Object.entries(sheets)){
    const raw=read('art/field/'+key+'.webp');
    assert.equal(raw.toString('ascii',8,16),'WEBPVP8X');
    assert.ok(raw[20]&16);
    assert.deepEqual([raw.readUIntLE(24,3)+1,raw.readUIntLE(27,3)+1],[w,h]);
    assert.ok(packed[key]==='data:image/webp;base64,'+raw.toString('base64'))
  }
});
function stage(width=1536,height=864){
  const cells=[];
  const g=new Proxy({drawImage(img,sx,sy,w,h,x,y,dw,dh){
    assert.ok(sx>=0&&sy>=0&&sx+w<=img.naturalWidth&&sy+h<=img.naturalHeight);
    const index=sy/h*(img.naturalWidth/w)+sx/w;
    assert.ok(Number.isInteger(index));
    assert.ok(Math.abs((dw*width/512)/(dh*height/288)-w/h)<.001);
    cells.push({key:img.key,index,x:x+dw/2,y:y+dh*(h-3)/h})
  }},{get:(o,k)=>o[k]??(()=>{})});
  return {cells,clientWidth:width,clientHeight:height,getContext:()=>g}
}
function frame(n,x=193,phase=0,dir=0){
  const canvas=stage(1100,768);
  Art.draw(canvas,0,SCENES[n].c,0,0,n);
  Art.sprite(canvas,n,{x,y:190},0,phase,dir,0,false);
  return canvas.cells
}
test('7面の全員を足元で揃え、立ち位置に対応する会話と場面ごとの持ち物を選ぶ',()=>{
  const names=new Set();
  for(const n of Object.keys(Art.maps).map(Number)){
    const cells=frame(n);
    assert.equal(cells.length,1+SCENES[n].people.length);
    for(const [i,{name}] of SCENES[n].people.entries()){
      const [x,y]=Art.maps[n][i];
      assert.equal(Art.characterAt(n,x,y-24,193,1),i);
      assert.ok(Art.headroom(name,n)>48);
      assert.ok(cells.some(c=>c.key==='island'&&c.x===x&&c.y===y));
      names.add(name)
    }
    assert.equal(Art.characterAt(n,41,220,193,1),-1)
  }
  assert.equal(names.size,9);
  const poses=(n,x)=>frame(n,x).filter(cell=>cell.key==='island').map(cell=>cell.index);
  assert.deepEqual(poses(2,193),[2,0,3]);
  assert.deepEqual(poses(2,120),[2,1,3]);
  assert.deepEqual(poses(4),[8,4]);
  assert.deepEqual(poses(5),[3,5]);
  assert.deepEqual(poses(3),[10,11,12]);
  assert.deepEqual(poses(12),[13])
});
test('玉麻呂は4方向で左右の足を交互に出し、立ち止まっても向きを保つ',()=>{
  for(const [col,dir] of [0,-1,1,2].entries()){
    const hero=phase=>frame(2,193,phase,dir).find(c=>c.key==='steps');
    assert.deepEqual([0,.5,1.5,2.5,3.5,0].map(p=>hero(p).index),[col,col+4,col,col+8,col,col]);
    for(const phase of [0,.5,2.5])assert.equal(hero(phase).y,190)
  }
});
test('終幕で二人の絵と憑子の登場を本文の段落に合わせる',()=>{
  for(const [p,expected] of [[67,[]],[68,[0]],[76,[0]],[77,[2,14]],[79,[1]],[81,[2]],[84,[7,2]],[86,[7,3]],[89,[]]]){
    const canvas=stage();
    Art.draw(canvas,44,48,p,0,0,false,{base:200,width:130,height:120});
    assert.deepEqual(canvas.cells.map(c=>c.index),expected);
    assert.ok(canvas.cells.every(c=>Math.abs(c.y-200)<.01))
  }
});
