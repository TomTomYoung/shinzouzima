// Cues are paired with captions. Each event is [offset in seconds, Hz, length, timbre].
const Sound=(()=>{
  const master=1.4; // BGM と効果音の比率はそのまま、基準音量を約3 dB上げる。
  let ctx,bus,mix,theme=-1,beat=0,grace=0,level=.45,muted=true,previewEnd;
  const bell=[0,268,.18],horn=[[0,218,.33],[.46,218,.33],[.92,218,.33],[1.38,177,.5,'bend']];
  const tap=[[0,665,.085],[.16,630,.085]],hi=[0,912,.24],lo=[0,562,.24];
  const festival=[0,2,4,7,9,7,4,2,0,4,7,9,7,4,2,0].map((m,k)=>[k*.25,524*2**(m/12),.22,'sine']);
  const cues={
    '1.15':['プシュッ。透子が右の缶を開けた。',[[0,800,.2,'noise']]],
    '1.121':['プシュッ。玉麻呂がもう一本の缶を開けた。',[[0,760,.18,'noise']]],
    '3.42':['ぷ、ぷ、ぷ、ぶぉ。四つ目の音がひしゃげる。',horn],
    '6.57':['踏切の鈴。',[[0,782,.3],[.28,782,.3]]],
    '9.32':['升の音が途切れる。十二秒。水が升を叩く。軽いものが転がり、金属の輪が散るような音。',[[0,191,.1],[12,143,.5,'noise'],[12.6,411,.25],[13,973,.17],[13.08,768,.22],[13.2,1180,.21]]],
    '10.66':['手すりを掴む寸前、鈴が鳴る。',[[0,1260,.47,'sine']]],
    '19.41':['ぴん。ぽん。', [hi,[.64,...lo.slice(1)]]],
    '19.82':['ぴん。', [hi]],'19.84':['ぽん。',[lo]],
    '19.85':['戸の閉まる音が二つ。',[[0,184,.18],[.19,155,.16]]],
    '19.86':['がちゃん。',[[0,970,.18,'noise'],[.09,522,.18]]],
    '28.81':['ぷ、ぷ、ぷ、ぶぉ。',horn],
    '28.82':['こつ、こつ。低い音。ごうん。ちん。',[[0,524,.12],[.24,524,.12],[.39,136,.29],[1.15,82,.35],[1.62,983,.34]]],
    '29.48':['たたっ。二音。',tap],'30.73':['高い音。二秒後に低い音。',[hi,[2,...lo.slice(1)]]],
    '30.74':['シャッターが一度。',[[0,836,.13,'noise']]],
    '30.75':['内扉が開き、閉まる。銀盆が出る。',[bell,[1,187,.15],[1.18,150,.21],[2,570,.3,'noise']]],
    '47.1':['沖の船の笛が一度。',[[0,335,.9]]],
    '47.88':['玉麻呂の口笛。祭りの曲の、はじめの四小節。',festival],
    '48.27':['歯ブラシの柄が、かち、かち。',[[0,571,.08],[.17,582,.08]]],
    '48.51':['沖の船の笛が二度続く。',[[0,335,.85],[1.18,335,.85]]]
  };
  const music=[[0,7,14,16,12,9,7,2],[0,4,7,14,7,4,11,9],[0,7,10,14,5,7,12,10],[0,3,10,7,0,2,7,5],
    [0,7,13,12,3,7,12,7],[0,5,6,5,0,7,8,12],[0,4,9,11,12,9,4,7],[0,7,9,14,12,4,0,7],[0,7,16,14,9,7,4,2],[0,2,4,7,9,7,4,2]];
  function osc(dest,hz,start,duration,mode='triangle',gain=.13){
    if(!ctx||ctx.state==='closed')return;
    const a=ctx.currentTime+start, v=ctx.createGain();
    let o;
    if(mode==='noise'){
      o=ctx.createBufferSource();
      o.buffer=ctx.createBuffer(1,Math.max(1,Math.floor(duration*ctx.sampleRate)),ctx.sampleRate);
      const d=o.buffer.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()-.5)*.6
    }else{
      o=ctx.createOscillator();o.type=mode==='bend'?'triangle':mode;
      o.frequency.setValueAtTime(hz,a);if(mode==='bend')o.frequency.exponentialRampToValueAtTime(110,a+duration);
    }
    v.gain.setValueAtTime(.0001,a);v.gain.linearRampToValueAtTime(gain,a+Math.min(.025,duration*.24));
    v.gain.exponentialRampToValueAtTime(.0001,a+duration);
    o.connect(v);v.connect(dest);o.start(a);o.stop(a+duration+.01);
    return o
  }
  function stop(ok=true){
    if(bus){bus.disconnect();bus=null}grace=0;
    const end=previewEnd;previewEnd=null;
    if(end)end(ok)
  }
  function play(list,done){
    stop();if(!ctx||(muted&&!done))return;
    const channel=bus=ctx.createGain();
    // 明示的な試聴だけが、消音中に音楽のミキサーを通らず鳴る。
    if(muted)channel.gain.value=.35*master;
    channel.connect(muted?ctx.destination:mix);
    let last,until=0;
    for(const [a,f,d,m] of list){
      const note=osc(channel,f,a,d,m,.29);
      if(a+d>=until){until=a+d;last=note}
    }
    grace=ctx.currentTime+until+.5;
    if(done){
      previewEnd=done;
      last.onended=()=>{if(bus===channel)stop()}
    }
  }
  function enable(){
    if(!ctx){
      ctx=new (window.AudioContext||window.webkitAudioContext)();
      mix=ctx.createGain();mix.connect(ctx.destination);
      setInterval(motif,900)
    }
    return ctx.resume()
  }
  function preview(key,done){
    try{
      const ready=enable();
      play(cues[key][1],done);
      const channel=bus;
      ready.catch(()=>{if(bus===channel)stop(false)})
    }catch{
      if(previewEnd)stop(false);
      else{stop();done(false)}
    }
  }
  function motif(){
    if(muted||theme<0||document.hidden||grace>ctx.currentTime)return;
    const u=beat++%8,root=[147,164.8,130.8,146.8,110,98,130.81,164.8,146.8,131][theme];
    if(u%4===0)osc(mix,root,0,3.9,'sine',.051);
    if(u!==5||theme===9)osc(mix,root*2**(1+music[theme][u]/12),.04,1.96,'sine',.046)
  }
  function set(vol){
    level=vol;muted=level===0;
    if(muted){stop();if(mix)mix.gain.value=0;return}
    try{
      enable().catch(()=>{});mix.gain.value=level*master
    }catch{muted=true}
  }
  function scene(c){const next=!c?-1:c===2||c===18||c===33?9:[3,7,12,16,23,26,33,39,48].findIndex(l=>c<=l);
    if(theme!==next){theme=next;beat=0}}
  function lab(n,i){
    const scale=[[0,524,.12],[.24,524,.12],[.39,136,.25],[1,983,.3]];
    const key=({'14.1':[hi],'14.2':[lo],'14.3':[hi,lo],'14.4':[hi,lo],
      '19.0':scale,'19.1':[...horn,...cues['28.82'][1].map(([t,...r])=>[t+1.73,...r])],
      '20.1':[[0,304,.1],[.35,304,.1],[.7,304,.1]],'20.2':tap,
      '21.0':[hi],'21.2':[lo],'21.4':cues['30.74'][1],'21.5':[bell],'21.6':cues['19.85'][1],'21.7':cues['19.86'][1]})[n+'.'+i];
    play(key||[])
  }
  return {cues,play,set,stop,scene,lab,preview}
})();

