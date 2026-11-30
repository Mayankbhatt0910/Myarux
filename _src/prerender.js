const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const http=require('http'),fs=require('fs'),path=require('path');
const root='/home/claude/site/myarux-project',TW='/opt/npm-tools/node_modules/@zenuml/core/dist/vendor/tailwindcss/tailwindcss.js';
let combined='';
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);
 if(p==='/__tw.js'){r.writeHead(200,{'content-type':'text/javascript'});return r.end(fs.readFileSync(TW))}
 if(p==='/__combined.html'){r.writeHead(200,{'content-type':'text/html'});return r.end(combined)}
 if(p.endsWith('/'))p+='index.html';const f=path.join(root,p);fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}
 const m={js:'text/javascript',css:'text/css',html:'text/html',webp:'image/webp',svg:'image/svg+xml'}[f.split('.').pop()]||'application/octet-stream';r.writeHead(200,{'content-type':m});r.end(d)})}).listen(5598);
const stub=`(function(){const c=new Proxy(function(){},{get:(t,k)=>k==='then'?undefined:c,apply:()=>c});window.gsap=new Proxy(function(){},{get:(t,k)=>k==='utils'?{toArray:s=>[...document.querySelectorAll(s)]}:k==='ticker'?{add(){},lagSmoothing(){}}:()=>c});window.ScrollTrigger={create(){},refresh(){},update(){}};})()`;
const core=['/','/services/','/our-work/','/about/','/contact/'];
const all=['/','/services/','/our-work/','/about/','/contact/','/website-development-company-india/','/website-design-company/','/ecommerce-website-development/','/landing-page-design/','/website-redesign-services/','/seo-and-performance/'];
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({reducedMotion:'reduce'});
for(const u of core){const pg=await ctx.newPage();
 await pg.route('**/*',r=>{const x=r.request().url();if(x.includes('localhost:5598'))return r.continue();if(x.includes('gsap.min'))return r.fulfill({contentType:'text/javascript',body:stub});if(x.includes('ScrollTrigger')||x.includes('lenis'))return r.fulfill({contentType:'text/javascript',body:''});return r.abort()});
 await pg.goto('http://localhost:5598'+u,{waitUntil:'load'});await pg.waitForTimeout(600);
 let main=await pg.evaluate(()=>document.querySelector('main').innerHTML);
 const faq=await pg.evaluate(()=>[...document.querySelectorAll('.faq')].map(f=>[f.children[0].childNodes[0].textContent.trim(),f.querySelector('.faq-a p').textContent.trim()]));
 main=main.replace(/<span class="cnt" data-n="(\d+)">0<\/span>/g,'<span class="cnt" data-n="$1">$1</span>').replace(/<img src="\/assets\/hero\.webp" alt="Myarux website mockups"[^>]*>/,'').replace(/ style="opacity: ?1;?"/g,'');
 const f=path.join(root,u==='/'?'':u,'index.html');let h=fs.readFileSync(f,'utf8');
 const [a,rest]=h.split('<main id="main-content">');const [,foot]=rest.split('</main>');
 let head=a.replace('<body>','<body data-pre="1">').replace('<body data-pre="1" data-pre="1">','<body data-pre="1">');
 if(!/<body[^>]*data-pre/.test(head))head=head.replace(/<body([^>]*)>/,'<body data-pre="1"$1>');
 if(faq.length){head=head.replace(/<script type="application\/ld\+json">\{"@context":"https:\/\/schema.org","@type":"FAQPage".*?<\/script>\n?/s,'');
  head=head.replace('</head>','<script type="application/ld+json">'+JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":faq.map(([q,a])=>({"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}}))})+'</script>\n</head>');}
 fs.writeFileSync(f,head+'<main id="main-content">'+main+'</main>'+foot);console.log('prerendered',u,main.length,'faq',faq.length);await pg.close()}
combined='<!doctype html><html><head><script src="/__tw.js"></script></head><body>';
for(const u of all){let h=fs.readFileSync(path.join(root,u==='/'?'':u,'index.html'),'utf8');combined+=h.split('<body')[1].replace(/<script[\s\S]*?<\/script>/g,'')}
combined+='<div class="hidden md:flex md:block flex block open"></div></body></html>';
const pg=await b.newPage();await pg.goto('http://localhost:5598/__combined.html');await pg.waitForTimeout(3000);
let css=await pg.evaluate(()=>[...document.querySelectorAll('style')].map(s=>s.textContent).join('\n'));
css=css.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\s+/g,' ').replace(/\s*([{};:,>])\s*/g,'$1');
fs.writeFileSync(path.join(root,'css/tailwind.css'),css);console.log('tailwind.css bytes',css.length);
await b.close();srv.close()})();
