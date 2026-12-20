/* 背景は原寸の画像層。512 × 288 の透明層に探索の目印と動くものを描く。 */
const Art = (() => {
  const W=512,H=288, ink='#132c39', paper='#ffe9c1', red='#ce5741';
  let g,aspect=1;
  function rect(c,x,y,w,h){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
  function poly(c,...pts){g.beginPath();for(let i=0;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.closePath();g.fillStyle=c;g.fill()}
  function line(c,w,...pts){g.beginPath();for(let i=0;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
  function oval(c,x,y,w,h=w){g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fillStyle=c;g.fill()}
  function at(x,y,s,fn){g.save();g.translate(x,y);g.scale(s,s);fn();g.restore()}
  function shadow(x,y,w){oval('#0a2e3e44',x,y,w,w*.22)}
  function house(x,y,s,wall='#ffe2a4',top='#a04734'){
    at(x,y,s,()=>{
      rect('#764c3e',-19,-14,38,15);rect(wall,-15,-13,34,13);
      poly('#663d38',-21,-12,-14,-22,13,-22,21,-12);
      poly(top,-15,-12,-8,-22,14,-22,21,-12);rect('#ffa674',-8,-22,22,1);
      for(let i=0;i<4;i++){rect('#294651',-12+i*8,-9,4,6);rect('#94a796',-12+i*8,-9,3,1)}
    })
  }
  function ticket(x,y,cancel){
    // どちらも右の控えはない。取り消した一枚には左の耳が残る。
    const left=cancel?x:x+32,w=cancel?118:86;
    rect('#0c22366e',left+2,y+3,w,44);
    rect('#87c3d4',left,y,w,44);rect('#d7ebde',left+2,y+2,w-4,40);rect('#437a96',left+2,y+5,w-4,6);
    for(const p of [32,117])for(let i=0;i<9;i++)rect('#2a637e',x+p,y+i*5,1,3);
    if(cancel){
      line('#af3437',2,x+48,y+5,x+100,y+40);line('#af3437',2,x+98,y+6,x+51,y+39)
    }
  }
  function cat(x,y){at(x,y,.78,()=>{
    shadow(0,0,20);oval('#eed8b2',0,-7,10,8);poly('#d99252',-7,-15,-6,-22,0,-16,7,-22,8,-12);
    oval(paper,0,-12,8,7);rect(ink,-5,-14,2,2);rect(ink,3,-14,2,2);line(paper,4,7,-6,15,-3,21,-16)
  })}
  function can(x,y){rect('#434c4b',x-14,y-36,28,36);rect('#a39c79',x-10,y-33,22,31);rect('#7d705a',x-6,y-30,13,24);rect('#ffddb0',x-13,y-36,26,3);rect('#af452e',x-7,y-26,15,8)}
  function cart(x,y){rect('#b76b39',x-28,y-23,56,16);rect('#542f29',x-29,y-8,58,6);for(let d of [-20,20])oval(ink,x+d,y-1,5)}
  function tank(x,y){for(let i=0;i<3;i++){rect('#405554',x+23*i,y-34,21,34);rect('#9eb3ab',x+23*i+3,y-33,11,31);oval('#677d75',x+23*i+10,y-33,11,4);rect(['#4b8ac9','#e0ce50','#78ae8e'][i],x+23*i,y-18,21,6)}}
  function fire(x,y){shadow(x,y,28);oval('#413936',x,y-3,23,10);rect('#8c4630',x-18,y-16,36,14);
    for(let i=-12;i<14;i+=7){poly('#ff853c',x+i-7,y-10,x+i+1,y-29+i%9,x+i+6,y-10);rect('#ffd260',x+i-1,y-18,4,7)}
    for(let i=-22;i<=22;i+=5)rect('#48423c',x+i,y-20,2,10)
  }
  // The upper strip holds fixed boundaries, so that all play areas have a clear cross aisle.
  const maps={
    2:[[174,151],[376,135],[83,189],[149,225],[243,201],[394,225],[334,168]],
    3:[[338,145],[160,156],[419,209],[88,200],[248,136],[203,228],[335,217]],
    4:[[148,149],[353,176],[296,222],[219,152],[415,123]],
    5:[[164,156],[365,195],[228,215],[78,197],[297,148]],
    7:[[158,135],[347,194],[218,145],[86,200],[409,133],[185,219]],
    12:[[368,148],[105,164],[207,132],[301,205],[163,223]],
    18:[[149,159],[310,136],[383,200],[219,212],[82,214],[256,147],[431,143]]
  };
  function map(n) {
    // 歩数や記録に直結する物だけ絵から分離し、判定と同じ座標に置く。
    if(n===2){
      rect('#72502999',189,101,8,153);
      rect('#ffd641',190,101,6,153);rect('#fff7ab',191,101,1,153);
      for(let j=111;j<255;j+=9)rect('#854c3245',190,j,6,1)
    }
    if(n===3)for(let i=0;i<6;i++)can(60+i*32,110);
    for(const [i,[x,y]] of maps[n].slice(-SCENES[n].spots.length).entries()){
      at(x,y,.74,()=>{
        shadow(0,0,18);
        if(n===2){
          if(i===3){rect('#84522f',-15,-19,30,17);poly('#f6c784',-15,-19,15,-19,0,-6)}
          else line('#fbdf93',3,-6,0,5,0)
        }
        if(n===3){
          if(!i){rect('#35444a',-24,-12,46,18);rect('#c0bbb0',-24,-16,46,17);oval('#eae6cc',0,-12,9);line(red,2,0,-12,4,-16)}
          if(i===1)cart(0,0);
          if(i===2)line('#ffdd44',4,-20,0,0,-11,17,0,24,-3);
          if(i===3){rect(paper,-14,-24,26,23);oval('#65716a',-2,-13,9)}
        }
        if(n===4){
          if(i===0)line('#456575',6,0,0,0,-26,-11,-26,-11,-20);
          if(i===1){rect('#eccc36',-12,-19,10,19);rect('#337cc8',2,-19,11,19)}
          if(i===2)tank(-29,-3)
        }
        if(n===5){if(!i)house(0,0,1);if(i===1)rect('#725142',-17,-10,34,10);if(i===2)cat(0,0)}
        if(n===7){if(i===2){rect(paper,-16,-20,32,20);rect(red,-10,-13,20,6)}else{oval('#703e28',0,-5,17,8);oval('#bd5232',0,-8,16,6);oval('#ffc957',0,-8,8,3)}}
        if(n===12){
          if(!i){oval(ink,0,-14,17);oval(paper,0,-14,15);line(ink,2,0,-23,0,-14,8,-11)}
          if(i===1)rect(paper,-16,-10,30,14);
          if(i===2)line('#87b7b9',6,3,-9,-18,-16,-36,1);
          if(i===3){oval(ink,0,-9,6,11);oval(ink,14,0,6,10)}
        }
        if(n===18){if(!i)fire(0,0);if(i===1)oval('#ddc998',0,-8,15,7);if(i===2)oval('#903e3c',0,-6,11,6);if(i===3)line('#fff6d0',4,-28,0,-9,-3,10,-1,24,2)}
      })
    }
  }
  // 512×288 の座標は歩数・調査・足元で共通。人物の絵はその3倍の解像度で保持する。
  const sheets={};
  const frames={steps:[96,144,4],island:[144,192,4],shore:[360,300,2]};
  const standing={透子:6,憑子:7,スエマツ:8,マリー:9,修:10,ユマ:11,春彦:13,さゆ子:14,船長:2};
  const height=[53,53,57,60,59,48,53,51,53,51,55,53,55,55,53,55];
  const breadth=[9,9,13,10,11,10,10,10,12,11,12,9,10,10,10,11];
  function pose(name,n,heroX=Infinity){
    if(name==='透子'&&n===2)return heroX<maps[2][0][0]-4?1:0;
    if(name==='透子'&&n===5)return 5;
    if(name==='さゆ子'&&(n===2||n===5))return 3;
    if(name==='さゆ子'&&n===4)return 4;
    if(name==='春彦'&&n===3)return 12;
    if(name==='修'&&heroX>maps[3][0][0])return 15;
    return standing[name]
  }
  function headroom(name,n){return height[pose(name,n)]+3}
  function characterAt(n,x,y,heroX,ratio){
    return SCENES[n].people.findIndex(({name},k)=>{
      const i=pose(name,n,heroX),[a,b]=maps[n][k];
      return y<=b+1&&y>=b-height[i]&&Math.abs(x-a)<=(breadth[i]+1)*ratio
    })
  }
  function cell(sheet,i,x,y,scale=1){
    const img=sheets[sheet];
    if(!img?.naturalWidth)return;
    const [w,h,cols]=frames[sheet],s=scale/3;
    // 一番下の3pxは透明な余白。傘や髪を除いた足の中心を同じ座標に置く。
    g.drawImage(img,i%cols*w,Math.floor(i/cols)*h,w,h,
      x-w*s*aspect/2,y-(h-3)*s,w*s*aspect,h*s)
  }
  function ground(x,y,w){
    w*=aspect;
    oval('#371f2942',x-w*.24,y,w*1.23,2.4);
    oval('#3218285c',x,y-.45,w*.88,1.25)
  }
  function person(name,x,y,phase=0,dir=0,n=0,heroX=Infinity){
    if(name==='玉麻呂'){
      const facing=dir===-1?1:dir===1?2:dir===2?3:0;
      const stride=phase>0?[1,0,2,0][Math.floor(phase)%4]:0;
      ground(x,y,8);
      cell('steps',stride*4+facing,x,y);
    }else{
      const i=pose(name,n,heroX);
      if(i===undefined)return;
      ground(x,y,breadth[i]);
      cell('island',i,x,y)
    }
  }
  // 終幕の二人は本文枠の上辺に足元を揃える。縦長画面でも三人が収まる幅にする。
  function shore(p,t,stage){
    const i=p<=76?0:p<=80?1:p<=85?2:3;
    const y=stage?.base??164;
    const scale=Math.min(1,(stage?.width??W)/(p>=84?158:139), (stage?.height??H)/93);
    const x=256+(p>=84?-20:0)*scale*aspect;
    const offset=i===0?Math.sin(t*1.6)*10*scale*aspect:0;
    if(p>=84)cell('island',standing.憑子,x+66*scale*aspect,y,scale*1.12);
    if(p===77||p===78){
      // まだ指が触れていない二人。
      cell('steps',2,x-18*scale*aspect,y,scale*1.65);
      cell('island',standing.さゆ子,x+18*scale*aspect,y,scale*1.65)
    }else cell('shore',i,x+offset,y,scale)
  }
  function draw(canvas,id,c,p,t,n,closeup=false,stage){
    const resolution=(maps[n]||c===48&&p>=68)?3:1;
    if(canvas.width!==W*resolution){canvas.width=W*resolution;canvas.height=H*resolution}
    g=canvas.getContext('2d');
    // CSSで伸縮する地面と判定位置は維持し、人物の縦横比だけを復元する。
    aspect=canvas.clientWidth?W*canvas.clientHeight/(H*canvas.clientWidth):1;
    g.setTransform(resolution,0,0,resolution,0,0);
    g.clearRect(0,0,W,H);
    if(closeup)return;
    if(n&&maps[n]){map(n);return}
    // 原画の波頭に小さく反射光をのせる。会話時と停止設定では動かさない。
    if(t&&(id===1||id===38)){
      for(let j=0;j<43;j++){
        const phase=j*7+t*1.85,glint=Math.sin(phase);
        if(glint>.56)rect('#fff5ce87',94+j*67%299+Math.sin(phase*.4),141+j*11%24,glint*3,1)
      }
    }
    if(n)return;
    // 荷下ろしと切符は判明した時だけ。背景原画には焼き込まない。
    if(c===3&&id===7)at(234,139,.66,()=>{
      for(let j=0;j<(p<69?12:p<81?4:0);j++)can(j%4*36-(j/4|0)*7,(j/4|0)*21)
    });
    if(c===34&&id===33&&p>=72){
      ticket(184,p<78?125:94,true);
      if(p>=78)ticket(184,147,false)
    }
    if(c===6&&p>=41&&p<69){
      rect(ink,169,69,174,106);rect('#81ccb2',175,75,162,90);rect('#e5c27d',175,127,162,37);
      rect('#835336',251,76,10,88);
      for(let a=0;a<10;a++)rect('#d0ab6c',248,80+a*9,16,3);
      for(let a of [-1,1])at(255+a*38,121+Math.floor(Math.sin(t*3+a)*2),1,()=>{
        oval('#de9979',0,0,15,12);oval('#964744',-10,-10,4);oval('#964744',10,-10,4);
        rect(ink,-6,-4,2,2);rect(ink,5,-4,2,2);oval('#f6bc94',0,3,6,4)
      })
    }
    if(c===48&&p>=68&&p<STORY[c].length)shore(p,t,stage)
  }
  function icon(canvas,name,id){
    const prev=g,ratio=aspect;aspect=1;g=canvas.getContext('2d');g.clearRect(0,0,64,64);
    person(name,32,62,0,0,id);g=prev;aspect=ratio
  }
  function sprite(canvas,n,location,t,phase,dir,steps,record){
    g=canvas.getContext('2d');const scene=SCENES[n];
    if(n===2){
      for(let i=1;i<=steps;i++)oval('#493123',193+40*i,189+i%2*4,5,2);
      if(record){rect('#50e3d857',196,101,238,151);line('#ccfff4',1.7,175,132,228,117,425,117);oval('#d9fffb',425,117,4)}
    }
    const characters=scene.people.map(({name},i)=>[name,...maps[n][i]]);
    characters.push(['玉麻呂',location.x,location.y]);
    for(const [name,x,y] of characters.sort((a,b)=>a[2]-b[2])){
      const hero=name==='玉麻呂';
      const inFront=!hero&&y>location.y&&y-location.y<headroom(name,n)&&Math.abs(x-location.x)<18*aspect;
      if(inFront)g.globalAlpha=.58;
      person(name,x,y,hero?phase:0,hero?dir:0,n,location.x);
      if(inFront)g.globalAlpha=1;
      if(hero){
        poly('#633521',x-4,y-49,x+4,y-49,x,y-44);
        poly('#ffcf62',x-3,y-48.6,x+3,y-48.6,x,y-45)
      }
    }
  }
  return {draw,icon,sprite,maps,sheets,headroom,characterAt}
})();

