// Create a portable copy containing the same scripts in the same order.
const fs=require('node:fs'), path=require('node:path');
const root=path.join(__dirname,'..');
function bundle(){
  const read=f=>fs.readFileSync(path.join(root,f),'utf8');
  const put=(tag,file)=>{
    const content=read(file);
    if(content.toLowerCase().includes('</'+tag))throw Error('Unexpected closing tag in '+file);
    return '<'+tag+'>\n'+content+'\n</'+tag+'>';
  };
  const html=read('index.html')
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
