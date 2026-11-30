// Increases ?v=N on css/js links in every page so visitors get your latest files.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const files=[path.join(root,'index.html'),path.join(root,'404.html'),...fs.readdirSync(root).filter(d=>fs.existsSync(path.join(root,d,'index.html'))&&!d.startsWith('_')&&d!=='node_modules').map(d=>path.join(root,d,'index.html'))];
let n=0;for(const f of files){let t=fs.readFileSync(f,'utf8');const u=t.replace(/(\/(?:css|js)\/[\w.]+\?v=)(\d+)/g,(m,a,b)=>a+(+b+1));if(u!==t){fs.writeFileSync(f,u);n++}}
console.log('Updated version number in',n,'pages');
