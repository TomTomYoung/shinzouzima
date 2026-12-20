// Small movable diagrams for the notebook, drawn independently of the novel's plates.
function experiment(n,j,flags){
  const color='#204650', accent='#a34930', mild='#b09a6e', teal='#1d8385';
  const line=(x,y,x2,y2,c=color,w=2)=>'<path d="M'+x+' '+y+'L'+x2+' '+y2+'" stroke="'+c+'" stroke-width="'+w+'"/>';
  const box=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="2"/>';
  const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const label=(x,y,t,a=color,z=15)=>'<text font-family="sans-serif" text-anchor="middle" font-size="'+z+'" x="'+x+'" y="'+y+'" fill="'+a+'">'+t+'</text>';
  const card=(items,f=j)=>items.map((v,k)=>{
    const w=450/items.length,x=15+w*k;return box(x+2,17,w-5,49,k===f?teal:'#e7d5b1')+label(x+w/2,47,v,k===f?'white':color,items.length>4?13:15)
  }).join('');
  const times=(from,to,v)=>line(54,40,426,40,mild)+Array.from({length:to-from+1},(_,i)=>{
    let x=54+372*i/(to-from);return dot(x,40,v===i?7:3,v===i?accent:color)+label(x,65,i+from)
  }).join('');
  let t='';
  switch(n){
    case 1:t=card(['二つの丘','青い幌','水平線']);break;
    case 2:t=box(134,0,3,85,'#e9a81d')+label(73,49,'陸')+label(416,49,'船')+line(136,46,365,46,mild)+label(135,19,'線');
      for(let i=1;i<=5;i++)t+=dot(135+i*43,46,6,j===2?teal:mild)+label(135+i*43,71,i);
      t+=label(j===1?416:j===2?350:136,34,j===1?'記録':'僕',accent,13);break;
    case 3:for(let i=0;i<(j===0?12:j===1?8:6);i++){
      if(!j)t+=box(139+i%4*52,9+Math.floor(i/4)*22,46,18,teal);
      else t+=dot(239+Math.sin(i*Math.PI*2/(j===1?8:6))*57,42+Math.cos(i*Math.PI*2/(j===1?8:6))*31,6,color)
    }break;
    case 4: t=box(59,21,174,44,j===1?'#e6b233':'#dfd0a8')+box(247,21,174,44,j>1?'#327b97':'#dfd0a8')+label(146,49,'左・畑　16:15')+label(334,49,'右・飲用　16:18',j>1?'white':color);break;
    case 5:t=label(84,26,'屋根')+label(393,26,'餌口')+dot(84,52,11,color)+dot(393,52,11,j===2?accent:color)+(j===1?line(95,52,382,52,teal):label(240,54,'？'));break;
    case 6:for(const d of [-1,1]){const x=240+d*(j?63:100);
      t+=dot(x,45,20,'#d58365')+dot(x-15,j===2?26:41,8,accent)+dot(x+15,j===2?26:41,8,accent)+dot(x-6,39,2,color)+dot(x+6,39,2,color)+box(x-9,48,18,10,'#ffcb9d')+dot(x-4,53,2,color)+dot(x+4,53,2,color)}
      t+=line(223,6,223,78)+line(257,6,257,78);break;
    case 7:for(let a=0;a<2;a++){
      const x=(j?218:130+a*178),y=j?45-a*22:30;
      t+='<path fill="'+(a?accent:color)+'" d="M'+(x-50)+' '+y+'h100q-5 30 -50 30t-50 -30"/>'+dot(x,y+11,5,'#ffc34e')
    }if(j===2)t+=label(356,51,'縁が二つ');break;
    case 8:t=card(['桟橋','詰所','小屋'],j===2?2:j===1?0:-1)+line(90,75,387,75,accent);break;
    case 9:t=card(['7:37　入室','7:40　退出','7:43　窓際']);break;
    case 10:{
      const sill=j===2?48:50;
      t=box(35,7,410,68,'#c0d0c4')+box(280,13,77,58,color)+box(284,42,22,5,'#f6cc79');
      for(let i=0;i<6;i++)t+=line(365+i*12,22+i*9,379+i*12,22+i*9,color,3);
      t+=box(35,sill,410,75-sill,'#65503c')+line(240,54,244,63,'#ffe096',3)
        +label(113,30,j===1?'屈んだユマ':'玉麻呂')+dot(113,43,4,accent)+line(114,43,284,44,accent);
      if(j===1)t+=line(113,11,113,17,teal,3)+line(108,13,113,17,teal)+line(118,13,113,17,teal);
      if(j===2)t+=label(195,69,'顎の高さ','#ffe3a8',13);
      break}
    case 11:for(const i of [-1,1]){const x=236+i*(j?12:80);t+=line(x,21,x+4*i,73,'#bf8454',6)+dot(x,20,8,i>0?accent:color)}break;
    case 12:t=label(139,26,'土曜の書き付け')+label(343,26,'夜の穴')+label(139,63,'16:'+(21-j),teal,29)+label(343,63,'01:'+(17-j),teal,29);break;
    case 13:t=card(['最後の十五分','日曜　7:30','蓋を閉じる']);break;
    case 14:t=card(['階段側　ぴん','戸側　ぽん'],j===1?0:j===2?1:-1);
      if(j===3||j===4)t+=dot(150,23,7,accent)+dot(335,23,7,j===3?accent:teal);break;
    case 15:t=box(27,13,233,57,'#fff9da')+box(263,13,186,57,'#d0a36f');
      if(j===0)t+=label(93,48,'今朝の折れ矢')+line(153,29,144,40,accent,3)+line(144,40,154,52,accent,3)
        +'<ellipse cx="201" cy="42" rx="31" ry="15" fill="none" stroke="#8f3f2d" stroke-width="2"/>'+label(361,47,'台');
      else t+=label(j===2?184:130,51,'こしらへてやれ',color,21)+line(261,49,282,54,color,2)+label(372,51,'台の上');break;
    case 16:for(let i=0;i<12;i++)t+=box(27+i*36,14,29,53,i===1&&j===2?accent:teal)+label(41+i*36,47,j===1?'済':i+1,'#fff',13);break;
    case 17:t=label(60,48,'島')+label(420,48,'港')+line(90,42,390,42,mild)+label(j===2?359:111,30,'僕',accent)+label(j>0?360:116,67,'歯ブラシ',teal);break;
    case 18: for(let i=0;i<=8;i++)t+=line(143+i*22,12,143+i*22,72,color)+line(143,12+i*7,320,12+i*7,color);if(j)t+=box(208,28,53,32,accent);break;
    case 19:t=line(35,43,445,43,mild);for(const x of [80,107,354])t+=line(x,43,x,19,teal,5);
      if(j)t+=line(230,43,230,70,accent,8);t+=label(94,65,'二度')+label(354,65,'一度');break;
    case 20:t=card(['7:30','三度浮く','二度ずれる','耳は立つ']);break;
    case 21:t=times(30,40,j)+label(240,21,'7:24:'+String(j+30).padStart(2,'0'),accent);if(flags[7])t+=line(50,29,430,29,teal);break;
    case 22:t=card(['左靴の内側','右靴の外側'],j===2?-1:j);break;
    case 23:{
      const first=j<2,close=j%2;
      let x=first?119:close?119:83;
      t=box(179,15,121,56,'#7ab1c5')+label(239,48,first?'取消　×':'本券');
      t+=box(x,15,60,56,'#92c7d7')+label(x+28,48,'左耳',color,14);
      if(first){let r=close?300:335;t+=box(r,15,60,56,'#92c7d7')+label(r+29,48,'右耳',color,14);
        for(let i=0;i<5;i++)t+=dot(r,22+i*10,4,'#f9e9c6')+dot(300,22+i*10,4,'#7ab1c5')
      }else t+='<path d="M'+(x+60)+' 22a9 9 0 0 0 0 18zM179 22a9 9 0 0 1 0 18z" fill="#17375c"/>';
      if(flags[1]&&first)t+=label(61,48,'栞',accent);break
    }
    case 24:t=card(['見た','聞いた','考えた']);break;
    case 25:t=box(54,33,372,18,'#bee3e5')+box(54,33,[350,132,197][j],18,'#dc8052')+label(28,48,'湯')+label(450,48,'水');break;
    case 26:t=card(['浅瀬','赤い目印','隣の足跡']);break
  }
  return '<svg viewBox="0 0 480 84" aria-hidden="true">'+t+'</svg>'
}

