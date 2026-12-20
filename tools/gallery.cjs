// ゲーム内と同じ背景と表情の組み合わせを、物語を進めずに確認する。
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..');
function gallery(){
  const read=file=>fs.readFileSync(path.join(root,file),'utf8');
  const resources=require('./pack.cjs')().match(/<script type="application\/json" id="(?:cast|expressions|backdrops)-data">[^<]+<\/script>/g);
  if(resources?.length!==3)throw Error('画像一式が見つかりません');
  const names=['島影',...read('docs/assets.csv').split(/\r?\n/).filter(s=>/^BG\d+,/.test(s)).map(s=>s.split(',')[2]),
    '島の見える甲板','東の浜・日没','東の浜・火と波','沖の水上機','浅瀬・迎えの船','東の浜・残り火',
    '食堂・嵐の夜','浜の七輪','星の浜','離れ・夜','本邸の廊下・夜','森の足跡'];
  const maps={'map-2':'桟橋','map-3':'荷捌き場','map-4':'畑','map-5':'庭','map-7':'食堂','map-12':'秤の小屋','map-18':'東の浜'};
  for(const [key,title] of Object.entries(maps))maps[key]='歩行用　'+title;
  const scenes={...names,...maps};
  return read('tools/gallery.html').replace('<!-- resources -->',()=>resources.join('\n'))
    .replace('/* direction */',()=>read('art/direction.js'))
    .replace('/* scenes */',()=>JSON.stringify(scenes));
}
if(require.main===module){
  const out=process.argv[2]||path.join(root,'Shinzouzima-Art.html');
  fs.writeFileSync(out,gallery());console.log(out)
}
module.exports=gallery;
