// The playable scripts are the authoritative source. Rebuild the reading copy after changes.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..');
function script(){
 const env=vm.createContext({});
 for(const file of ['story/novel.js','art/figures.js','story/explore.js','story/actions.js','src/book.js']){
   vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),env,{filename:file});
 }
 const {STORY,SCENES,Book,Lab}=vm.runInContext('({STORY,SCENES,Book,Lab})',env);
 const id=i=>'E'+String(i).padStart(2,'0');
 const conditions=[
 '心守の記録を重ねて船の手前まで五歩進み、線まで戻る。',
 '茶封筒を見てから透子の返事を聞き、船長のところへ行く。',
 '替え蓋の写真を見て、続けて台秤を見る。',
 '手袋を調べる前にさゆ子の返事を聞く。',
 '豚のゲームで「耳が立つまで待つ」を選ぶ。',
 '返す椀を重ねる。',
 'マッチの頭を寄せる。',
 '洗濯場の取っ手を見てから、窓辺で「僕の目に戻る」を選ぶ。'
 ];
 const out=['# 心臓島の殺人　探索台本','制作・校正用。結末を含む。各場面に、前後の本文、話せる人、調べる物、操作、後で変わる反応を出現順に収録した。探索には必ず入る。話す相手や調べる数は自由で、本編の文章は変わらない。','会話の二つ目の話題は、最初の話題と該当の物の調査を済ませた場合に表示する。特別な会話は「もうひと言」を選び、相手の返事まで進めると後の場面に反映する。'];
 const pair=(a,b,q,r)=>'> **'+a+'**　'+q+'  \n> **'+b+'**　'+r;
 for(const z of SCENES.slice(1)){
   const {id:n,c,p}=z,gate=Book.gates[n],f=Book.pages[gate],next=Book.pages[gate+1];
   out.push('## '+id(n)+'　'+z.title+'　／　第'+c+'章',z.time+'　'+z.place+'　'+z.kind,
     '**直前の本文**　'+c+'章 '+p+'段落'+(f.fig?'　'+f.fig.title+'の後に入る。':''),
     '> '+STORY[c][p-1]);
   z.people.forEach((person,k)=>{
     const {name,pose,topic,q,a,q2,a2,when}=person;
     out.push('### '+name+'　'+topic,pose+'。',pair('玉麻呂',name,q,a),
       '「'+z.spots[when][0]+'」を調べたあと',pair('玉麻呂',name,q2,a2));
     Book.extras.forEach(([where,who,to,check,qq,aa],i)=>{
       if(where!==n||who!==k)return;
       out.push('**もうひと言**　'+conditions[i],pair(n===6?'幸成':'玉麻呂',n===6?'玉麻呂と幸成':name,qq,aa),
          '後の変化は '+id(to)+'「'+SCENES[to].title+'」に入る。');
     })
   });
   const s=Book.fresh(gate);Book.enter(s);
   out.push('### 調べる');
   z.spots.forEach(([name,text],k)=>{
     Book.visit(s,k);
     out.push('**'+name+'**　'+text+'　〔'+s.notes.at(-1).kind+'〕');
   });
   if(Lab.size(n))out.push('### '+Lab.trials[n][0]);
   for(let i=0;i<Lab.size(n);i++)out.push('**'+Lab.heading(n,i)+'**　'+Lab.caption(n,i));
   Book.extras.forEach(([from,k,to],i)=>{
     if(n!==to)return;
     const why=n===18?'焼き網を見てマリーに話したあと。':n===26?'足跡を調べたあと。':'';
     s.flags={[i]:from};
     if(n===18){Book.speak(s,2);Book.reply(s)}
     const echo=Book.echo(s);
     if(echo.length!==1)throw Error('Missing echo '+i);
     out.push('**'+id(from)+' の続き**　'+why,'> '+echo[0]);
   });
   out.push('**復帰先**　第'+next.c+'章 '+next.p+'段落','> '+STORY[next.c][next.p-1]);
 }
 return out.join('\n\n')+'\n';
}
if(require.main===module)fs.writeFileSync(path.join(root,'docs/dialogue.md'),script());
module.exports=script;
