/* A 512 × 288 painted stage. Still layers are cached; ripples, rain, and people are live. */
const Art = (() => {
  const W=512,H=288, ink='#132c39', paper='#ffe9c1', red='#ce5741', moss='#659259';
  let g, seed;
  function rnd(n=1){ seed=(Math.imul(seed,1664525)+1013904223)>>>0;return n*seed/4294967296 }
  function rect(c,x,y,w,h){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
  function grad(y,end,colors,x=0,w=W){
    const a=g.createLinearGradient(0,y,0,end);
    colors.forEach((c,i)=>a.addColorStop(i/(colors.length-1),c));rect(a,x,y,w,end-y)
  }
  function poly(c,...pts){g.beginPath();for(let i=0;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.closePath();g.fillStyle=c;g.fill()}
  function line(c,w,...pts){g.beginPath();for(let i=0;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
  function oval(c,x,y,w,h=w){g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fillStyle=c;g.fill()}
  function at(x,y,s,fn){g.save();g.translate(x,y);g.scale(s,s);fn();g.restore()}
  function shadow(x,y,w){oval('#0a2e3e44',x,y,w,w*.22)}
  function cloud(x,y,s){
    at(x,y,s,()=>{
      for(let j=0;j<25;j++){
        const x=rnd(103), r=4+rnd(20)*(1-Math.abs(x-60)/70);
        oval('#fff7dadd',x,-r*0.6,r*1.6,r)
      }
      for(let j=0;j<14;j++)oval('#c8e8e2aa',rnd(125)-10,-rnd(5),rnd(23)+6,rnd(5)+1);
      rect('#fffce1',-23,0,145,2)
    })
  }
  function house(x,y,s,wall='#ffe2a4',top='#a04734'){
    at(x,y,s,()=>{
      rect('#764c3e',-19,-14,38,15);rect(wall,-15,-13,34,13);
      poly('#663d38',-21,-12,-14,-22,13,-22,21,-12);
      poly(top,-15,-12,-8,-22,14,-22,21,-12);rect('#ffa674',-8,-22,22,1);
      for(let i=0;i<4;i++){rect('#294651',-12+i*8,-9,4,6);rect('#94a796',-12+i*8,-9,3,1)}
    })
  }
  function bushes(x,y,s,light=true){
    const cs=light?['#134445','#186051','#38815a','#72a64c','#abbf58']:['#0b2a36','#133d40','#1e5548','#276756','#518653'];
    for(let i=0;i<24;i++){
      let u=x+rnd(s*2)-s,v=y-rnd(s*0.96)*(1-Math.abs(u-x)/s*.75);
      const r=s*(.21+rnd(.16));
      oval(cs[0],u,v,r*1.26,r);oval(cs[1],u+1,v-2,r*.96,r*.9);
      for(let j=0;j<14;j++)rect(cs[2+(rnd(2.6)|0)],u+rnd(r*1.9)-r*.75,v-rnd(r*.85)-r*.11,1+rnd(s*.17),1+rnd(s*.11))
    }
  }
  function horizon(sunset=false) {
    grad(0,164,sunset?['#3f416d','#cf7982','#ffc785','#ffeabe']:['#186e9d','#43b5cb','#90d8d5','#fff1bb']);
    oval('#fffee432',424,64,52); oval('#fffde79a',424,64,27);oval('#fffedd',424,64,23);
    for(let i=0;i<10;i++)cloud(rnd(W+180)-130,34+rnd(107),.18+rnd(.65));
    cloud(263,113,1.25);cloud(420,135,.78);
    poly('#7198a0',0,144,35,133,51,137,88,121,130,146,220,135,330,140,489,129,512,139,512,175,0,175);
    grad(145,H,sunset?['#976677','#464966','#243446']:['#298899','#247f91','#35b8ad','#145869']);
    for(let i=0;i<1030;i++){
      let x=rnd(W),y=146+rnd(146);
      rect(rnd()>.5?'#d4f5dd42':'#154e6a47',x,y,rnd(3+(y-140)*.17),.6+rnd(.8));
      if(Math.abs(x-427)<15+(y-145)*.49)rect('#fff9c279',x,y,1+rnd(9),1)
    }
  }
  function island(x,y,s) {
    at(x,y,s,()=>{
      poly('#446c6a',-163,0,-117,-28,-92,-63,-72,-78,-58,-72,-41,-56,-22,-52,2,-39,33,-60,54,-68,65,-77,89,-83,121,-49,138,-20,169,-3,170,0);
      poly('#228576',-110,-21,-72,-78,-63,-69,-78,-56,-69,-47,-96,-12,-4,-29,47,-54,89,-83,110,-42,96,-24,131,-13,117,-8,-90,-5);
      for(let i=-128;i<141;i+=8)bushes(i,-4-(1-Math.abs(i)/150)*(14+rnd(15)),8+rnd(10));
      house(8,-34,1.5);house(-36,-29,.92,'#eabc85','#64473a');house(50,-29,.8);
      rect('#eec286',13,-78,10,22);rect('#1a4144',16,-73,4,7);poly('#633837',10,-78,18,-91,26,-78);
      line('#553e29',1,18,-89,18,-98);
      for(let i=-116;i<=135;i+=12)bushes(i,-7-rnd(6),8+rnd(11),i%3===0)
      for(let i=-55;i<=80;i+=23)house(i,-9,.48+rnd(.32),paper,i===-9?'#1b6b9f':'#973f2e');
      for(let i=-145;i<=151;i+=9)bushes(i,-3,4+rnd(5));
      rect('#0e5560',-159,-3,316,5);rect('#fde8a2',-90,0,196,2);
      rect('#2e6172',-10,0,45,4);
      for(let u=-10;u<35;u+=6)rect('#193f47',u,3,2,6);
      poly('#398dc3',-15,-6,-10,-11,16,-11,23,-6);
      for(let j=0;j<130;j++)rect('#08364f66',rnd(274)-134,2+rnd(20),2+rnd(14),1);
    })
  }
  function rail(){
    poly('#284552',0,215,512,263,512,288,0,288);
    for(let i=0;i<8;i++){
      const x=i*82-26,y=196+x*.103;
      rect('#173a49',x,y,10,103);rect('#f9ba7a',x+7,y,3,103)
    }
    for(const y of [195,223]){
      line('#122838',9,0,y,W,y+53);line('#839191',4,0,y-3,W,y+50);line('#ffe49a',1.5,0,y-4,W,y+49)
    }
    at(405,253,.88,()=>{oval('#162e38',0,1,25);oval('#c65135',0,0,23);oval('#253c44',0,0,13);
      for(let i=0;i<4;i++){g.rotate(Math.PI/2);rect(paper,-4,-23,8,10)}})
  }
  function shore(evening=false){
    horizon(evening);island(56,151,.54);
    poly('#ebce94',0,164,111,173,171,189,309,209,414,242,512,254,512,288,0,288);
    line('#fff5d7',3,0,164,111,173,171,189,309,209,414,242,512,254);
    for(let i=0;i<300;i++)rect('#865f4144',rnd(230),195+rnd(95),rnd(4),1);
    for(let i=0;i<14;i++)oval('#284152',rnd(97),156+rnd(44),10+rnd(28),9+rnd(16));
    bushes(5,150,47,false); bushes(65,158,17)
  }
  function forest(){
    horizon();for(let i=0;i<512;i+=23)bushes(i,150,22+rnd(27));
    poly('#a5a457',0,154,W,139,W,H,0,H);
    poly('#c5a16c',270,149,303,147,405,288,35,288);
    house(319,161,3.1);house(199,162,2,'#ccc7ac','#563d39')
    for(let i=0;i<15;i++){bushes(rnd(148),172+rnd(65),12+rnd(18));bushes(442+rnd(84),182+rnd(72),9+rnd(26))}
  }
  function desk(x,y,w,c='#865637'){
    rect('#372f2e',x+6,y+2,7,83);rect('#372f2e',x+w-11,y,7,84);
    rect('#4e352c',x,y,w,14);rect(c,x-2,y-4,w+4,10);rect('#e6ae68',x-2,y-4,w+4,2);
  }
  function indoor(id,p=1){
    const dark=[14,17,18,19,23,24,25,26,30].includes(id);
    grad(0,H,dark?['#122938','#254a52','#404849']:['#493d36','#c39767','#907552']);
    for(let i=0;i<W;i+=22)rect('#1d222322',i,0,1,H);
    rect('#252f32',0,164,W,12);grad(176,288,['#453b34','#805e48','#392e27']);
    for(let y=184;y<288;y+=8+(y-176)*.25)rect('#343136',0,y,W,2)
    const x=96+(id*37)%167, high=id===17;
    rect('#332f2c',x-8,19,163,high?80:130);
    g.save();g.beginPath();g.rect(x,26,147,high?62:116);g.clip();
    grad(20,143,dark?['#263951','#67838a','#38738a']:['#36a4b9','#fef4c2','#79a898']);
    if(high){rect('#9eb2a8',x,51,147,52);rect('#34636f',x+42,48,46,42);rect('#edb65d',x+46,82,10,3);line('#243750',5,x+120,64,x+145,64,x+145,46)}
    else {cloud(x,78,.64);for(let i=0;i<9;i++)bushes(x+i*19,143,10+rnd(28))}
    g.restore();rect('#273636',x+73,24,4,high?68:120);
    rect('#513f32',x-9,high?89:141,167,8);rect('#dba467',x-9,high?89:141,167,2);
    if(!dark)poly('#fff4b621',x,140,x+148,140,x+253,260,x+23,260);
    const j=x<168?358:45;rect('#352f2d',j-7,33,100,154);
    for(let h=0;h<3;h++){
      rect('#785239',j-4,h*38+69,92,5);
      for(let k=0;k<10;k++){let ht=rnd(22)+6;rect(['#854438','#324d4a','#c3a06a'][k%3],j+k*8,h*38+69-ht,6,ht)}
    }
    if([11,22,24,25,37].includes(id)){
      rect('#2d3641',105,166,296,59);rect('#e0d9b6',103,157,286,28);rect('#739290',178,159,202,37);
      rect('#adccbe',178,160,201,8);oval('#fff9d7',150,156,42,13);
      line('#243e48',4,103,211,103,132,143,132,143,157);line('#243e48',3,410,216,410,63,386,63);
      rect('#b5d2b9',384,66,10,22);
    }else if([12,15,16,18,19,23,29].includes(id)){
      rect('#262e35',j-6,15,115,186);rect('#604238',j+1,21,102,174);
      rect('#3c3533',j+14,35,73,102);rect('#77513d',j+19,40,63,91);oval('#e5bd73',j+89,128,5);
      if(id===23){rect('#deb938',182,193,59,22);rect('#cca126',244,193,59,22)}
      if(id===18)rect('#c33d33',265,131,15,42)
    }else if(!high){
      desk(65,195,375);
      for(let k=0;k<5;k++){
        let a=96+k*69;oval('#302c2d',a,190,21,5);
        if([7,13,14,21].includes(id)){oval('#ae5233',a,183,14,10);oval('#f5d094',a,178,16,5);oval('#98552d',a,178,13,4)}
        else {rect('#c6b380',a-4,158,21,33);rect('#e0c888',a-1,158,8,33)}
      }
    }
    if(id===20||id===33||id===35||id===32) {
      rect('#633f2b',0,153,W,H);for(let i=0;i<90;i++)rect('#a4744444',rnd(W),154+rnd(139),rnd(80),1);
      poly('#f3e3ba',130,175,364,158,389,253,114,250);
      if(id===20){for(const [x,c] of [[210,'#242934'],[260,red]]){rect('#c19457',x,190,5,48);oval(c,x+2,190,5)}}
      if(id===33&&p>69)ticket(181,181,true,true)
      if(id===32)for(let i=0;i<8;i++)rect('#786851',144,184+7*i,100+rnd(92),1)
    }
    rect('#221f25',0,0,22,H);rect('#211e24',485,0,28,H);rect('#2c292a',0,0,W,18)
  }
  function ticket(x,y,cancel,left=true){
    rect('#87c3d4',x,y,151,45);rect('#d7ebde',x+2,y+3,147,39);rect('#437a96',x+3,y+5,145,6);
    for(const p of [32,118])for(let i=0;i<9;i++)rect('#2a637e',x+p,y+i*5,1,3)
    if(!left)rect('#60402c',x,y,32,45);
    if(cancel){rect('#60402c',x+118,y,33,46);line('#af3437',2,x+48,y+5,x+100,y+42);line('#af3437',2,x+98,y+6,x+51,y+39)}
  }
  function still(id,c=1,p=1){
    seed=1004+id;horizon();
    if(id===0||id===1){
      if(id===0||p>=109||c>1)island(id===0?352:305,155,id===0?1:.79);
      if(id===0){
        for(let i=0;i<32;i++){bushes(12+rnd(38),rnd(258),29+rnd(26),false)}
        bushes(42,161,73,false);bushes(87,223,42,false);
        poly('#153142',0,167,163,244,269,288,0,288);
        line('#9b5d3b',5,50,162,255,262);line('#242c34',5,45,176,255,276);
        bushes(482,286,40,false);bushes(504,268,24);
      }else rail();
    }else if(id===2||id===3||id===34||id===36){
      for(let i=0;i<13;i++)house(40*i,156+rnd(28),1.3+rnd(2),['#c2b387',paper,'#ad735d'][i%3]);
      rect('#8c7253',0,185,W,H);
      poly('#9d8869',191,173,304,173,501,288,5,288);
      for(let i=0;i<5;i++){line(ink,3,i*123,68,i*123,200);line(ink,1,i*123,70,i*123+62,87,i*123+123,70)}
      if(id===3)for(let j=0;j<11;j++){line(ink,1,j*50,73,j*50,111);oval('#fc7b39',j*50,112,10,13);rect('#fff199',j*50-6,107,12,10)}
    }else if([5,6,7].includes(id)){
      island(119,150,.82);rect('#8d694e',0,181,W,116);
      for(let i=0;i<30;i++)rect('#5c4332',0,182+i*9,W,1);
      if(id===5){rect('#ebbe51',274,181,7,108);rect(ink,41,90,7,104);rect(ink,214,90,7,104);poly('#216298',10,99,45,66,197,66,243,99)}
      if(id===6){rect('#282e34',0,0,W,104);for(let i=0;i<6;i++)rect('#192937',i*99,68,25,123)}
      if(id===7)for(let k=0;k<(p<69?12:p<81?4:0);k++)can(200+k%4*36-(k/4|0)*7,156+(k/4|0)*21)
    }else if([8,10,26,27,30].includes(id)){
      forest();if(id===8){for(let x=0;x<14;x++)line('#4f763a',7,212+x*7,160,80+x*24,288);tank(315,126)}
      if(id===26) for(let i=0;i<9;i++)rect(ink,194+i*13,47+i*15,48,7)
      if(id===27)cart(235,178)
      if(id===10){house(215,195,1,paper,red);cat(220,205)}
    }else if(id===28){
      grad(0,H,['#13273e','#12515f']);for(let i=0;i<25;i++){rect('#348387',0,i*12,W,1);rect('#348387',i*24,0,1,H)}island(254,162,.98)
    }else if(id===31||id===38){shore(c<=33||c===48);if(c>=27&&c<=33)fire(232,206)}
    else indoor(id,p);
    if([9,12,17,18,32,33].includes(c)||id===3)rect('#10133164',0,0,W,H);
    if([8,10,11].includes(c))rect('#27395045',0,0,W,H)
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
    7:[[158,135],[347,194],[249,149],[86,200],[409,133],[185,219]],
    12:[[368,148],[105,164],[207,132],[301,205],[163,223]],
    18:[[149,159],[310,136],[383,200],[219,212],[82,214],[256,147],[431,143]]
  };
  function map(n) {
    seed=n*719;
    const wood=n===2||n===3, outside=n===4||n===5, room=n===7||n===12;
    if(wood||n===18){
      horizon(n===18);island(170,98,.76);
      grad(98,H,['#287488','#43b2ac','#155061'])
    }else if(outside){forest();rect('#799a4e',0,102,W,200)}
    else indoor(n===7?13:9);
    const col=wood?'#b9865a':outside?'#d3b37a':room?'#9c724e':'#d89e6d';
    if(n===18){poly(col,0,94,367,105,482,126,512,221,512,288,0,288);bushes(12,116,33,false)}
    else rect(col,30,100,452,157);
    if(wood||room){
      for(let i=0;i<13;i++){
        let y=100+i*13;
        rect('#382f32aa',30,y,452,1);
        for(let j=0;j<4;j++){let x=33+j*118+(i%2)*52;if(x<480){rect('#46373588',x,y,1,13);rect('#483c3277',x+3,y+6,1,2)}}
      }
    }
    for(let i=0;i<760;i++)rect(rnd()>.4?'#36252725':'#ffedb62c',34+rnd(437),102+rnd(149),1+rnd(7),1);
    if(wood){
      rect('#523929',28,256,454,8);rect('#efc88d',30,254,448,2);
      for(let j=0;j<7;j++){rect('#322f2b',32+j*72,79,8,29);rect('#eee1b5',32+j*72,78,8,4)}
      if(n===2){
        rect('#ffd641',190,101,6,153);rect('#fff7ab',191,101,1,153);
        rect('#5e4637',395,100,85,155);
        for(let k=0;k<10;k++)rect('#ab7952',397,101+k*15,82,14);
        rect('#dbe7cf',435,100,48,153);rect('#233e4c',446,102,28,149);
        line('#f6f0cf',3,436,105,437,250);
      }else for(let i=0;i<6;i++)can(60+i*32,110);
    }
    if(outside){
      for(let i=0;i<25;i++){bushes(13+i*21,267+rnd(22),12);if(i<7)bushes(13+i*23,101,12)}
      for(let i=0;i<16;i++){bushes(24,113+i*9,12,false);bushes(490,113+i*9,12)}
      house(314,106,2.8);if(n===4)tank(220,108);
    }
    if(room){desk(30,101,452);rect('#4a3229',29,247,452,9)}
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
  const looks={
    玉麻呂:['#252330','#faf3ce','#425c7b',0],透子:['#292133','#b74b38','#39475d',1],
    さゆ子:['#221e32','#fff8dd','#82b8b3',2],憑子:['#5e332e','#f0c565','#55577e',1],
    幸成:['#432a23','#b4e9dc','#839caf',0],マリー:['#663937','#d5ded2','#77394a',3],
    修:['#2a2632','#f0e5cc','#2c5965',3],ユマ:['#633134','#599699','#783d2e',2],
    船長:['#645449','#fff4dc','#2e435b',4],航:['#713f25','#b46234','#45545e',3],
    春彦:['#3e302d','#d6ebdd','#494740',4],鬼頭:['#a7a69d','#6d4940','#333a41',4],
    スエマツ:['#bebda6','#69885b','#564432',4],聞き手:['#3b3f4a','#717997','#282338',3]
  };
  function person(name,x,y,phase=0,dir=0,scale=1,id=0){
    const [hair,shirt,pants,type]=looks[name]||looks.玉麻呂;
    const skin='#f6c38c',edge='#232332',sy=type>=3?1.19:type?.99:.81;
    shadow(x,y,13*scale);
    at(x,y,scale,()=>{
      const f=Math.round(Math.sin(phase)*2.8);
      g.scale(dir===-1?-1:1,sy);
      for(const d of [-1,1]){
        rect(edge,d*4-3,-12,6,12);rect(pants,d*4-2,-11,4,10);
        rect(edge,d*4-4+f*d,-3-Math.max(0,f*d),8,4)
      }
      g.translate(0,-Math.abs(f)*.37);
      if(type===2)rect(hair,-10,-36,20,22);
      rect(edge,-8,-22,16,13);rect(shirt,-7,-22,14,12);rect('#4c372944',-7,-20,3,10);
      if(type===1||type===2){rect(edge,-9,-11,18,4);rect(pants,-8,-11,16,3)}
      for(let d of [-1,1]){
        let u=d*9-2;rect(edge,u,-20,5,10);rect(shirt,u+1,-20,4,6);rect(skin,u+1,-14+d*f,3,5)
      }
      rect(edge,-9,-37,18,15);rect(edge,-7,-34,14,15);rect(skin,-8,-34,16,10);rect(skin,-6,-28,12,8);
      rect('#de8463',-7,-25,3,2);rect('#de8463',5,-25,3,2);
      rect(hair,-10,-36,20,8);rect(hair,-7,-39,15,9);rect(hair,-9,-31,4,6);rect(hair,-2,-32,3,5);
      rect('#f2c88344',-5,-36,7,2);
      if(dir===2)rect(hair,-9,-34,18,13);
      else {
        const look=dir?2:0;
        for(const i of [-4,3])rect(edge,i+look,-27,2,3);rect('#b16a51',look,-22,2,1)
      }
      if(name==='春彦'||name==='聞き手'){rect('#334147',-7,-28,15,1);rect('#537e8866',-7,-27,14,3)}
      if(name==='船長'){rect('#f9f5df',-10,-41,20,7);rect(ink,-11,-35,22,3);rect('#edbc56',0,-38,2,3)}
      if(name==='スエマツ'){rect('#cc9042',-13,-35,27,4);rect('#dfa751',-8,-40,16,7)}
      if(name==='マリー'||name==='ユマ')oval(hair,-6,-38,6);
      if(name==='玉麻呂') {rect(red,-6,-20,12,2);rect('#9a482b',-8,-17,3,7)}
      if(name==='透子'&&id===2)cat(0,-8);
      if(name==='さゆ子'&&[2,4,5].includes(id)){
        line('#594638',1.6,10,-13,10,-48);oval('#fffce9',10,-44,21,8);rect('#e3d4ad',-11,-44,42,2)
      }
    })
  }
  function ambient(t,id,c){
    if([0,1,5,6,7,8,10,31,36,38].includes(id)){
      for(let j=0;j<88;j++){
        const x=(j*271+2*Math.sin(t+j))%512,y=155+(j*97)%71;
        if((id===31||id===38)&&x<3.7*(y-151)+91)continue;
        if(id>1&&id<11&&y>178)continue;
        if(Math.sin(j*7+t*1.67)>.16)rect('#fff8df9c',x,y,2+Math.sin(j+t)*2,1)
      }
      if([0,1,31,38].includes(id))for(let j=0;j<5;j++){
        const x=((t*4+j*37)%610)+125,y=38+j*6+Math.cos(j+t)*2,wing=Math.sin(j+t*3)*2;
        line('#263e4c',1,x-4,y-2+wing,x,y,x+4,y-2+wing)
      }
    }
    if(c>=8&&c<=12&&[14,18,10,19].includes(id)){
      for(let i=0;i<134;i++){let x=i*173%512,y=(t*167+i*281)%320-18;line('#d7f5ff66',.7,x,y,x-2,y+9)}
    }
  }
  let last='',layer;
  function draw(canvas,id,c,p,t,n,closeup=false){
    const cache=[id,c,n,c===1&&p<109,c===34&&p>69,c===3&&p>=69,c===3&&p>=81].join();
    if(last!==cache){
      layer=document.createElement('canvas');layer.width=W;layer.height=H;g=layer.getContext('2d');
      if(n&&maps[n])map(n);else still(id,c,p);
      for(let j=0;j<5200;j++)rect(j%2?'#fefaee11':'#150e2112',rnd(W),rnd(H),1,1);
      last=cache
    }
    g=canvas.getContext('2d');g.drawImage(layer,0,0);
    if(!(n&&maps[n]))ambient(t,id,c);
    if(!n&&c&&!closeup)storyPeople(c,p,t)
  }
  function storyPeople(c,p,t) {
    const stand=(name,x,y,s=1.75,dir=0,phase=0,mode=0)=>person(name,x,y,phase,dir,s,mode);
    const hero=(x,y,dir=1)=>stand('玉麻呂',x,y,1.67,dir);
    if(c===1&&p>=7){
      stand('透子',267,213,1.96,-1);
      if(p>=114)stand('玉麻呂',268,155,1.46,0);
      else if(p<109)hero(234,218);
      if(p>=106&&p<114)stand('憑子',184,212,1.88,1)
    }
    if(c===2&&p>=5&&p<23){stand('さゆ子',278,213,2.3,-1);hero(221,219)}
    if(c===3&&p<=6){stand('修',300,211,2,-1);cart(242,193);hero(242,181)}
    if(c===3&&p>=10&&p<53){
      stand('さゆ子',204,220,1.81,1,0,2);
      hero(225,218);
      stand('透子',p>=25?298:260,210,1.8,-1,0,2);
      if(p>=30)stand('船長',357,216,1.91,-1);
    }
    if(c===3&&p>=53&&p<88){
      stand('修',145,204,1.8,1);stand('ユマ',373,216,1.9,-1)
    }
    if(c===3&&p>=96&&p<=102)stand('航',293,207,1.85,-1);
    if(c===3&&p>=105){stand('さゆ子',268,208,1.88,-1,0,2);hero(245,216)}
    if(c===4&&p>=38&&p<=95){stand('スエマツ',365,205,1.67,-1);stand('さゆ子',285,204,1.82,-1);hero(249,207)}
    if(c===5&&p>=98&&p<115){stand('透子',203,205,1.9,1);cat(252,192);cat(283,198);stand('さゆ子',322,204,1.9,-1)}
    if(c===6&&p>=41&&p<69){
      rect(ink,169,69,174,106);rect('#81ccb2',175,75,162,90);rect('#e5c27d',175,127,162,37);
      rect('#835336',251,76,10,88);
      for(let a=0;a<10;a++)rect('#d0ab6c',248,80+a*9,16,3);
      for(let a of [-1,1])at(255+a*38,121+Math.floor(Math.sin(t*3+a)*2),1,()=>{
        oval('#de9979',0,0,15,12);oval('#964744',-10,-10,4);oval('#964744',10,-10,4);
        rect(ink,-6,-4,2,2);rect(ink,5,-4,2,2);oval('#f6bc94',0,3,6,4)
      })
    }
    if(c===7&&p<=34){stand('憑子',265,189,1.75,-1);stand('マリー',193,183,1.75,1)}
    if(c===11&&p>=141){stand('ユマ',207,170,1.56,2);hero(228,169,2)}
    if(c===14&&p>=48&&p<=55)stand('鬼頭',310,159,1.59,-1);
    if(c===19&&p>=42&&p<58){stand('透子',211,189,1.57);hero(278,194,-1)}
    if(c===23&&p>=6&&p<=9){g.save();g.globalAlpha=.69;stand('修',252,151,1.36);g.restore()}
    if(c>=26&&c<=33&&c!==31){
      if(c===27||c===28){stand('マリー',176,215,1.8,1);stand('憑子',219,190,1.62,1)}
      hero(258,211);stand('透子',298,212,1.71,-1)
    }
    if(c===34&&p>=54&&p<90){stand('船長',195,154,1.56);stand('憑子',243,150,1.65);if(p>64)stand('航',302,151,1.46)}
    if(c===37&&p>=58&&p<=69){stand('修',278,198,1.67,-1);hero(245,201)}
    if((c>=39&&c<=48&&!(c===43&&p>=93&&p<=95))||(c===38&&p>=51)){
      const running=c===48&&p>=68&&p<=76;
      const mix=c===48&&p>=79?14:25, offset=running?Math.sin(t*1.6)*24:0;
      stand('さゆ子',254+mix+offset,210,1.75,c===48&&p>=84?2:-1,running?t*15:0);
      stand('玉麻呂',248+offset,211,1.7,c===48&&p>=84?2:1,running?t*13:0);
      if(c===48&&p>=79)line(paper,2.4,255,191,262,186,268,190);
      if(c===47&&p===2)rect('#faf8e4',225,146,21,30);
      if(c===48&&p>=84)stand('憑子',349,169,.7,-1)
    }
  }
  function icon(canvas,name,id){
    const prev=g;g=canvas.getContext('2d');g.clearRect(0,0,64,64);person(name,32,69,0,0,1.29,id);g=prev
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
      const hero=name==='玉麻呂';person(name,x,y,hero?phase:0,hero?dir:0,1,n);
      if(hero)poly('#ffc856',x-4,y-43,x+4,y-43,x,y-39)
    }
  }
  return {draw,icon,sprite,maps}
})();

