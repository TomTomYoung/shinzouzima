'use strict';
// 「調べる」の寄り絵。順序は SCENES の spots と同じ。
// 図は既読の原図から切り出す。背景は 512 × 288、図は各 SVG の座標で指定する。
const Details=(()=>{
  const crops={
    6:[['G09',18,75,457,280],['G09',10,75,880,280],'pigs','apples'],
    8:['phone',['G14',5,75,890,275],'breakfast'],
    9:[[145,14,235,192],['G16',18,73,864,286],['B',20,84,480,418]],
    10:[[155,109,235,108],[90,0,257,116],['G18',411,65,587,325]],
    11:['black','red',[65,153,176,130],'rods'],
    13:['case','clock',[0,0,200,153],['G21',560,80,317,276]],
    14:[['G24',25,76,248,234],['G24',237,194,143,112],['G24',380,194,180,112],['G24',222,74,663,231]],
    15:[[28,45,301,195],['G26',131,86,735,182],'pen'],
    16:['lid',['G29',42,77,806,260],'tags',[173,91,226,150]],
    17:['cart',['G30',39,84,283,256],['G30',308,84,284,256],['G30',581,84,285,256]],
    19:[['G35',30,80,286,266],['G34',242,88,420,256],['G34',13,65,874,298],['E',6,40,492,515]],
    20:[['G36',18,69,864,285],['G36',11,230,878,124],['G37',74,72,750,273],['G37',359,105,384,126]],
    21:[['G41',0,69,312,191],['G41',282,75,165,187],['G41',310,78,345,267],['G41',490,163,230,185],['G41',682,70,216,187]],
    22:['left','right','notebook'],
    23:[['G42',25,85,631,137],['G42',376,84,508,140],['G42',37,224,638,143],['G42',154,226,514,142]],
    24:[['G46',20,78,860,286,290],['G46',20,78,860,286,240],['G46',20,78,860,286,190],'marked'],
    25:['towel','water','hand'],
    26:[[310,74,202,114],'board','feet']
  };
  function windowAt(x,y,w,h){
    const left=Math.min(512-w,Math.max(0,x-w/2)),top=Math.min(288-h,Math.max(0,y-h/2));
    return [left,top,w,h]
  }
  // 歩行マップでは立ち絵を除き、実際に押せる目印の位置を中心に取る。
  function focus(n,k,seen){
    const z=SCENES[n],point=Art.maps[n]?.[z.people.length+k];
    if(n===7&&k<2)return sketch(k?'fish':'bowls');
    const view=point?windowAt(point[0],point[1]-10,152,86):crops[n][k];
    if(typeof view==='string')return sketch(view);
    if(typeof view[0]==='string'){
      const [key,x,y,w,h,row]=view,fig=FIGURES.find(f=>f.key===key);
      if(!fig||!seen(fig))return '';
      let svg=fig.svg.replace(/viewBox="[^"]*"/,'viewBox="'+[x,y,w,h].join(' ')+'"');
      if(row)svg=svg.replace('</svg>','<rect x="32" y="'+row+'" width="836" height="49" stroke="#aa4a30" stroke-width="4" fill="#f9b73130"/></svg>');
      return '<button class="excerpt" data-action="fig:'+key+'" aria-label="全体を表示　'+fig.title+
        '" style="--ratio:'+w/h+'">'+svg+'</button>'
    }
    const [x,y,w,h]=view;
    return '<div class="lens" style="--ratio:'+w/h+'"><div style="width:'+51200/w+'%;height:'+28800/h+
      '%;left:'+(-100*x/w)+'%;top:'+(-100*y/h)+'%"><img data-lens alt="" draggable="false">'+
      (point?'<canvas id="focus-map" aria-hidden="true"></canvas>':'')+'</div></div>'
  }
  // 図版にない小物は手帳の略図で示す。人名・時刻・読み取れない字は創作しない。
  function sketch(id){
    const ink='#204450',blue='#328988',red='#b64d35',light='#fffaf0',sand='#d8ab65';
    const path=(d,c=ink,w=3,f='none')=>'<path d="'+d+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'"/>';
    const oval=(x,y,a,b,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'"/>';
    const dot=(x,y,r,c=ink)=>oval(x,y,r,r,c);
    const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
    const text=(x,y,v,c=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="serif" font-size="20" fill="'+c+'">'+v+'</text>';
    const match=(x,y,c)=>path('M'+x+' '+y+'v70',sand,7)+oval(x,y,7,10,c);
    let s='';
    switch(id){
      case 'bowls':s=repeat(2,i=>path('M100 '+(73-i*23)+'h180q-7 66 -90 66t-90 -66Z',ink,3,i?red:ink))+oval(190,50,88,12,sand);break;
      case 'fish':s=oval(190,81,138,72,red)+oval(190,81,122,63,ink)+oval(190,81,98,51,red)+path('M228 80L264 55Q253 75 264 104Z',sand,2,sand)+oval(191,81,44,26,sand)+dot(171,75,5);break;
      case 'phone':s=path('M80 92Q52 81 85 60T186 29T287 60T292 94L250 82L248 58Q186 35 124 58L122 82Z',ink,3,blue)+
        path('M90 91C40 120 195 116 138 135T281 129');break;
      case 'breakfast':s=repeat(2,i=>oval(107+i*164,84,79,56,ink)+oval(107+i*164,83,76,53,light))+
        path('M236 57Q237 29 277 45Q333 36 324 78Q341 122 284 121Q206 127 214 93Q201 68 236 57Z',sand,2,'white')+
        repeat(3,i=>dot([107,249,293][i],79,16,'#e7a33a'));break;
      case 'pigs':s=experiment(6,1,{}).replace('<svg ','<svg x="0" y="0" width="380" height="164" ');break;
      case 'apples':s=repeat(3,i=>{const x=116+i*75;return dot(x-10,91,24,red)+dot(x+10,91,24,red)+path('M'+x+' 70l-4 -22')+oval(x+10,54,11,5,blue)});break;
      case 'rods':case 'red':case 'black':{
        const a=id==='red'?75:0,b=id==='black'?75:0;
        s=match(124+a,65,ink)+match(255-b,65,red);
        if(id==='rods')s+=path('M124 108Q108 28 42 23V89M255 108Q271 28 337 23V89',blue,2);
        break}
      case 'clock':s=text(190,57,'日曜の朝')+text(190,108,'7 : 30',red)+path('M103 74H277',sand);break;
      case 'case':s=path('M65 83l53 -40h197l-49 40zM65 83v49h201V83M266 132l49 -43V43',ink,3,sand)+path('M113 72l25 -20h63l-25 20zM189 72l25 -20h63l-25 20z',ink,2,blue);break;
      case 'pen':s=path('M46 29H224V142H46Z',sand,2,light)+text(215,104,'れ')+dot(239,93,3,red)+path('M320 18l-64 55 -9 18 18 -8 64 -55Z',ink,2,sand);break;
      case 'lid':s=path('M50 24H330V140H50Z',ink,3,light)+text(190,70,'十二人とも。')+text(190,110,'一人も。',red);break;
      case 'tags':s=repeat(3,i=>'<g transform="translate('+(94+81*i)+' 46) rotate('+(i-1)*13+')">'+path('M0 10L20 0L40 10V74H0Z',ink,2,light)+dot(20,13,4,blue)+path('M7 35H33M7 46H33M7 57H21',sand,2)+'</g>');break;
      case 'cart':s=path('M59 26h26v84h225M88 103h220',ink,5)+dot(112,126,12)+dot(277,126,12)+path('M121 102V48H261V102Z',ink,3,sand)+path('M180 48v54M198 48v54',blue,6);break;
      case 'left':case 'right':s='<g transform="'+(id==='left'?'translate(380) scale(-1 1)':'')+'">'+path('M85 53Q113 101 164 39L227 72Q321 79 305 121H78Z',ink,3,light)+path('M78 110H305M181 48l-12 15M199 58l-12 15M217 68l-12 15',blue,4)+path(id==='left'?'M97 52q23 29 53 -2':'M97 92h58',red,4)+'</g>';break;
      case 'marked':case 'notebook':s=path('M67 24H190L310 24V140H190L67 140Z',ink,3,light)+path('M190 24V140',sand)+repeat(5,i=>path('M84 '+(47+i*17)+'h87m38 0h87',sand,1.6))+(id==='marked'?path('M218 72C227 41 311 56 283 90C257 114 194 89 218 72',red):repeat(23,i=>dot(83+i*7,39+i*i%93,1+i%3,'#635c58a6')));break;
      case 'water':s=oval(190,91,123,52,ink)+oval(190,90,120,50,light)+oval(190,98,103,35,'#98d2d5')+path('M142 72q-12 -14 0 -26t0 -25M190 72q-12 -14 0 -26t0 -25M238 72q-12 -14 0 -26t0 -25',blue);break;
      case 'hand':s=path('M133 146Q128 131 108 90Q98 65 116 72L144 99L140 38Q140 23 154 30L167 77L168 20Q179 6 185 22L192 76L203 27Q216 15 219 36L217 81L237 51Q255 43 249 65L230 125L225 146',ink,3,light)+path('M119 108Q165 116 205 110T278 108',blue);break;
      case 'towel':s=path('M87 29H290V135H87ZM87 121H290',ink,2,'white')+path('M104 29V121M113 29V121',blue,3);break;
      case 'board':s=path('M110 52Q109 20 159 20H221Q271 20 270 52V138H110Z',ink,3,'#ffcf48')+path('M110 127H270V138H110Z',ink,2,'white');break;
      case 'feet':s=repeat(4,i=>{const x=96+60*i,y=i%2?101:51;return oval(x,y,10,17,blue)+dot(x-18,y,7,blue)+repeat(4,j=>dot(x+11+j%2*3,y-11+j*7,3,blue))});break
    }
    return '<svg class="sketch" viewBox="0 0 380 164" stroke-linecap="round" stroke-linejoin="round">'+
      '<defs><pattern id="squares" width="16" height="16" patternUnits="userSpaceOnUse">'+path('M16 0H0V16','#618b863b',1)+'</pattern></defs>'+
      '<rect width="380" height="164" fill="url(#squares)"/>'+s+'</svg>'
  }
  return {focus}
})();
