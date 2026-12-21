// Create a portable copy containing the same scripts in the same order.
const fs=require('node:fs'), path=require('node:path');
const root=path.join(__dirname,'..');
function bundle(){
  const read=f=>fs.readFileSync(path.join(root,f),'utf8');
  const put=(tag,file)=>{
    const content=read(file.split('?')[0]);
    if(content.toLowerCase().includes('</'+tag))throw Error('Unexpected closing tag in '+file);
    return '<'+tag+'>\n'+content+'\n</'+tag+'>';
  };
  const assets=['cast','expressions','backdrops','field','events'].map(group=>{
    const dir=path.join(root,'art',group),pictures={};
    for(const file of fs.readdirSync(dir).sort()){
      if(!file.endsWith('.webp'))continue;
      pictures[path.basename(file,'.webp')]='data:image/webp;base64,'+fs.readFileSync(path.join(dir,file)).toString('base64')
    }
    return '<script type="application/json" id="'+group+'-data">'+JSON.stringify(pictures)+'</script>'
  }).join('\n');
  const html=read('index.html')
    .replace('</main>','</main>\n'+assets)
    .replace(/<link rel="stylesheet" href="([^"]+)">/g,(_,f)=>put('style',f))
    .replace(/<script src="([^"]+)"><\/script>/g,(_,f)=>put('script',f));
  if(/<(script|link|img)\b[^>]+(src|href)=/i.test(html))throw Error('Missing local resource');
  return html;
}
if(require.main===module){
  const out=process.argv[2]||path.join(root,'Shinzouzima.html');
  fs.writeFileSync(out,bundle());
  console.log(out);
}
module.exports=bundle;
