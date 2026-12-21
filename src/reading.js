'use strict';
// Only the current paragraph is laid out. Save offsets refer to the original string.
const Reading=(()=>{
  const stop=/[。！？!?]/,pause=/[、，,；：　]/;
  const closing=/[。！？!?、，,；：…‥ー」』）】〉》〕］”’ぁぃぅぇぉっゃゅょァィゥェォッャュョヶ々]/;
  const opening=/[「『（【〈《〔［“‘]/;
  const words=typeof Intl.Segmenter==='function'?new Intl.Segmenter('ja',{granularity:'word'}):null;
  function boundary(text,max){
    // Prefer complete sentences. If the sentence itself is too long, try clauses,
    // then Japanese word boundaries, leaving quotes and punctuation attached.
    const safe=i=>i>0&&!opening.test(text[i-1])&&!closing.test(text[i])&&
      !(/[0-9０-９a-zA-Z]/.test(text[i-1])&&/[0-9０-９a-zA-Z]/.test(text[i]));
    const marks=[[],[]];
    for(let i=1;i<=max;i++){
      if(!safe(i))continue;
      const last=text.slice(0,i).replace(/[」』）】〉》〕］”’]+$/,'').slice(-1);
      if(stop.test(last))marks[0].push(i);
      else if(pause.test(last)||last==='…')marks[1].push(i)
    }
    const spare=Math.min(Math.ceil(max/3),Math.max(4,Math.floor(max*.22)));
    for(const choices of marks){
      // Don't leave a couple of characters alone on the next screen.
      const usable=choices.filter(i=>i>=spare&&text.length-i>=spare);
      if(usable.length)return usable.at(-1)
    }
    const limit=Math.min(max,text.length-spare);
    if(words){
      let at=0;
      for(const {index} of words.segment(text)){
        if(index>limit)break;
        if(safe(index))at=index
      }
      if(at>limit*.55)return at
    }
    for(let i=limit;i>0;i--)if(safe(i))return i;
    return max
  }
  function split(text,fits){
    const starts=[0];
    let start=0;
    while(!fits(text.slice(start),start)){
      const rest=text.slice(start);
      let lo=0,hi=rest.length;
      while(hi-lo>1){
        const n=(lo+hi)>>1;
        if(fits(rest.slice(0,n),start))lo=n;else hi=n
      }
      if(!lo)break; // No usable size during a hidden layout. Reflow when visible.
      let n=boundary(rest,lo);
      while(n>1&&!fits(rest.slice(0,n),start))n--;
      start+=n;
      starts.push(start)
    }
    return starts
  }
  function layout(text,copy,offset,format){
    const body=copy?.firstElementChild||copy;
    const show=(t,at)=>{
      if(!body)return;
      if(format&&copy.firstElementChild)body.innerHTML=format(t,at);
      else body.textContent=t
    };
    const starts=copy?.clientHeight?split(text,(chunk,at)=>{
      show(chunk,at);
      return copy.scrollHeight<=copy.clientHeight&&copy.scrollWidth<=copy.clientWidth
    }):[0];
    let i=starts.length-1;
    while(i>0&&starts[i]>offset)i--;
    const start=starts[i],end=starts[i+1]??text.length;
    show(text.slice(start,end),start);
    return {start,end,previous:starts[i-1],next:starts[i+1]}
  }
  return {split,layout}
})();
