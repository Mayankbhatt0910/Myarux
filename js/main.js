const IMG={hero:'/assets/hero.webp',laptop:'/assets/laptop.webp',cards:'/assets/cards.webp',dash:'/assets/dash.webp'};
const I={book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/>',home:'<path d="M3 11 12 3l9 8M5 10v10h14V10"/>',plane:'<path d="M21 3 3 10l7 3 3 7z"/>',film:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 4v16M16 4v16M3 9h5M3 15h5M16 9h5M16 15h5"/>',brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3"/>',cpu:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',check:'<path d="m5 12 5 5 9-9"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',monitor:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',code:'<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',cart:'<circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M2 3h3l3 12h11l2-8H6"/>',rocket:'<path d="M5 15c-1 1-2 4-2 6 2 0 5-1 6-2M14 4c4-2 7-1 7-1s1 3-1 7l-6 6-6-6z"/>',refresh:'<path d="M21 12a9 9 0 0 0-15-6L3 8M3 3v5h5M3 12a9 9 0 0 0 15 6l3-2M21 21v-5h-5"/>',chart:'<path d="M3 20h18M6 16v-4M11 16V8M16 16v-6M21 16V5"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/>',pen:'<path d="M4 20l1-4L17 4l3 3L8 19z"/>',head:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1"/><rect x="17" y="14" width="4" height="6" rx="1"/>',grow:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M14 6h7M3 17h7M6.5 14v6"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-5-5"/>',dot:'<circle cx="12" cy="12" r="4"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24">${I[n]||I.dot}</svg>`;
const $=s=>document.querySelector(s)||document.createElement('div');
const PRE=document.body.hasAttribute('data-pre');const put=(id,h)=>{if(!PRE)$(id).insertAdjacentHTML('beforeend',h)};
const brands=['Fast performance','Secure builds','Mobile-first','SEO-ready','Scalable','Ongoing support'];
const STATS=[[100,'+','Projects Delivered'],[98,'%','Client Satisfaction'],[3,'+','Years of Experience'],[24,'/7','Support']];
if(!PRE)$('#brands').innerHTML=[...brands,...brands].map(b=>`<span class="flex items-center gap-2 whitespace-nowrap"><span class="ic !text-base">${ic('dot')}</span>${b}</span>`).join('');
put('#svc',[['monitor','Website Design','Modern, visually stunning designs that leave a lasting impression.'],['code','Custom Website Development','Scalable and secure solutions built for your business.'],['cart','E-commerce Development','Powerful online stores to grow your sales.'],['rocket','Landing Pages','High-converting landing pages that turn visitors into customers.'],['refresh','Website Redesign','Revamp your website for a modern and better performance.'],['chart','SEO & Performance','Get found, rank higher and perform better.']].map(s=>`<div class="card tilt p-5 flex flex-col gap-3 sv"><div class="flex justify-between items-start"><span class="ic">${ic(s[0])}</span><span class="w-7 h-7 rounded-full border border-white/10 grid place-items-center text-xs">${ic('arrow')}</span></div><div class="text-sm text-[#EAE5DC] font-medium">${s[1]}</div><p class="text-xs text-[#A9AAA5]">${s[2]}</p></div>`).join(''));
/*wg*/const wg=['radial-gradient(ellipse at 30% 100%,#D8C99F40,transparent 60%),linear-gradient(160deg,#2a2619,#101210)','linear-gradient(135deg,#3a3d3b,#0f100f 70%)','radial-gradient(circle at 70% 40%,#3a3a3a,#111 65%)'];
put('#why-g',[['bolt','Lightning Fast Performance'],['shield','Secure & Reliable Solutions'],['pen','Modern & Minimal Design'],['chart','Results-Driven Approach'],['head','Dedicated Support'],['grow','Scalable for Future Growth']].map(w=>`<div class="wy flex flex-col items-center gap-3"><span class="ic !text-2xl">${ic(w[0])}</span><span class="text-xs text-[#cfc7b6] max-w-[110px]">${w[1]}</span></div>`).join(''));
put('#pr',[['search','Discover','Understand your vision and goals.'],['pen','Design','Plan and design the perfect solution.'],['code','Develop','Build with precision and performance.'],['rocket','Launch','Go live and grow with ongoing support.']].map((p,i)=>`<div class="ps relative z-10 flex flex-col items-center"><div class="w-14 h-14 rounded-full border border-[var(--g2)]/50 bg-[#1a1d1b] grid place-items-center ic mb-3">${ic(p[0])}</div><div class="text-[10px] text-[#A9AAA5]">0${i+1}</div><div class="text-sm text-[#EAE5DC]">${p[1]}</div><p class="text-[11px] text-[#A9AAA5] max-w-[130px] mt-1">${p[2]}</p></div>`).join(''));
put('#ind',[['cpu','Technology'],['book','Education'],['cart','E-commerce'],['home','Real Estate'],['chart','Finance'],['plane','Travel'],['film','Entertainment'],['brief','Professional Services']].map(n=>`<div class="card px-4 py-4 text-xs flex items-center gap-3 ind"><span class="ib ic !text-base">${ic(n[0])}</span>${n[1]}</div>`).join(''));
put('#faq',[['Do you offer custom web development?','Yes. Every site is designed and built from scratch around your brand, goals and audience.'],['How long does it take to build a website?','Most projects take two to six weeks, depending on the number of pages and features.'],['Will my website be SEO-friendly?','Yes. We build with clean semantic code, fast load times and on-page SEO best practices.'],['Do you provide ongoing support?','Yes. We offer maintenance and support plans after launch, available 24/7.'],['Are your websites mobile-friendly?','Yes. Every site is responsive and tested from 375px phones to wide desktop screens.'],['Can you redesign my existing website?','Yes. We audit your current site, keep what works and rebuild the rest for speed, clarity and conversion.'],['How much does a website cost?','Packages start at ₹10,000 for a 4–5 page website, ₹20,000 for 6–7 pages with animation and ₹35,000 for up to 10 pages with 3D animation. Maintenance is 20% of the website cost and domain charges are extra, depending on the domain name you choose.'],['How do I start a project?','Send us a message below with your goals. We will reply with next steps and a project plan.']].map(f=>`<div class="faq border-b border-white/10 py-4 cursor-pointer"><div class="flex justify-between items-center text-xs text-[#cfc7b6]">${f[0]}<span class="pl">${ic('plus')}</span></div><div class="faq-a"><div><p class="text-xs text-[#A9AAA5] pt-3">${f[1]}</p></div></div></div>`).join(''));
document.querySelectorAll('[data-img]').forEach(e=>e.src=IMG[e.dataset.img]);document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=ic(e.dataset.i));
document.querySelectorAll('.faq').forEach(f=>f.onclick=()=>{const o=f.classList.contains('open');document.querySelectorAll('.faq').forEach(x=>x.classList.remove('open'));if(!o)f.classList.add('open')});

const WORK=[['Matrivo Media','Media & Marketing','Website for a video production and digital marketing brand: showreel, service packages and enquiry flow.','/assets/project-1.webp','Matrivo Media website homepage'],['iDigital','E-commerce','Online storefront for imported gadgets (drones, PlayStation, cameras, gaming) with search, categories and Pan India delivery.','/assets/project-2.webp','iDigital e-commerce website homepage'],['Anuj Singh Portfolio','Portfolio','Dark, motion-rich developer portfolio built around Three.js and GSAP animation.','/assets/project-3.webp','Anuj Singh developer portfolio website']];
const wcard=(w,cls)=>`<div class="card tilt ${cls}" data-c="${w[1]}"><div class="h-52 relative overflow-hidden bg-[#111]"><img src="${w[3]}" alt="${w[4]}" width="1200" height="675" loading="lazy" class="wi absolute inset-0 w-full h-full object-cover object-top"></div><div class="p-5"><div class="flex items-center gap-2 mb-1"><span class="text-sm text-[#EAE5DC] font-medium">${w[0]}</span><span class="text-[9px] px-2 py-px rounded-full border border-white/10 text-[#A9AAA5]">${w[1]}</span></div><p class="text-xs text-[#A9AAA5]">${w[2]}</p></div></div>`;
put('#stats',STATS.map(s=>`<div class="py-3 md:border-r border-white/10 last:border-0"><div class="logo text-3xl"><span class="cnt" data-n="${s[0]}">0</span>${s[1]}</div><div class="text-[11px] text-[#A9AAA5] mt-1">${s[2]}</div></div>`).join(''));
put('#wk',WORK.map(w=>wcard(w,'wk')).join(''));
put('#wf',['All','Media & Marketing','E-commerce','Portfolio'].map((c,i)=>`<button class="chip btn text-xs ${i?'':'on'}" data-c="${c.replace(/&/g,'&amp;')}">${c.replace(/&/g,'&amp;')}</button>`).join(''));
put('#wp',WORK.map(w=>wcard(w,'pj')).join(''));
const PK=[['Starter','₹10,000','4–5 page landing website',['4–5 landing pages','Responsive design','Contact form'],0,'small businesses and a first online presence',['4–5 landing pages (for example Home, About, Services, Contact)','Mobile-first responsive design for phones, tablets and desktops','Contact / enquiry form with email notification','Basic on-page SEO: page titles, descriptions and clean structure','Typical delivery: about 1–2 weeks']],['Growth','₹20,000','6–7 pages with animation',['6–7 pages','Smooth animations','SEO & performance setup'],1,'growing businesses that want a polished, animated site',['6–7 pages including service or portfolio pages','Smooth scroll and entrance animations','Contact form with automatic reply to your customers','SEO and speed setup: metadata, sitemap, image optimisation','Typical delivery: about 2–3 weeks']],['Premium','₹35,000','Up to 10 pages with 3D animation',['Up to 10 pages','Fully automated 3D animation as per need','Advanced SEO & performance'],0,'brands that want a standout 3D experience',['Up to 10 pages with a custom design','Fully automated 3D animation as per your need','Advanced SEO: structured data, sitemap, keyword-focused pages','Advanced performance and security hardening','Typical delivery: about 3–5 weeks']]];
const NOTE='<p class="text-[11px] text-[#A9AAA5] border-t border-white/10 pt-3 mt-1">Note: maintenance is 20% of the website cost. Domain charges are extra and depend on the domain name you choose.</p>';
const li=b=>`<li class="flex gap-2"><span class="ic !text-sm">${ic('check')}</span>${b}</li>`;
put('#pk1',PK.map((p,i)=>`<div class="card tilt p-6 flex flex-col gap-4 rv2 ${p[4]?'!border-[#D8C99F]':''}">${p[4]?'<span class="absolute top-4 right-4 text-[10px] px-2 py-px rounded-full bg-[#D8C99F] text-[#111313]">Most popular</span>':''}<div class="text-sm text-[#EAE5DC]">${p[0]}</div><div class="logo text-3xl">${p[1]}</div><p class="text-xs text-[#A9AAA5]">${p[2]}</p><ul class="text-xs text-[#cfc7b6] space-y-2">${p[3].map(li).join('')}</ul><a href="/contact/" class="btn p text-xs mt-auto package-choose" data-package="${p[0]}">Choose ${p[0]} <span data-i="arrow"></span></a></div>`).join(''));
document.querySelectorAll('.pknote').forEach(e=>e.innerHTML='<div class="card p-5 text-xs text-[#cfc7b6] rv2">Note: maintenance is 20% of the website cost. Domain charges are extra and depend on the domain name you choose.</div>');
put('#svd',[['monitor','Website Design','Modern, visually striking designs that leave a lasting impression and build trust.',['Custom layouts and visual identity','Mobile-first, responsive screens','Clear structure and calls to action']],['code','Custom Website Development','Scalable, secure websites built exactly around how your business works.',['Clean, maintainable code','Fast loading and secure by default','Integrations with the tools you use']],['cart','E-commerce Development','Powerful online stores designed to help you sell more.',['Product and catalogue pages','Smooth cart and checkout','Built to grow with your range']],['rocket','Landing Pages','High-converting landing pages that turn visitors into customers.',['Focused single-goal layouts','Lead and enquiry forms','Quick to launch']],['refresh','Website Redesign','Refresh an outdated site for a modern look and better performance.',['Audit of what works today','New design and structure','Faster, mobile-friendly rebuild']],['chart','SEO & Performance','Get found, rank higher and perform better on every device.',['Semantic, search-friendly pages','Speed and Core Web Vitals tuning','Metadata and sharing setup']]].map(s=>`<div class="card tilt p-6 md:p-8 grid md:grid-cols-[1.2fr_1fr] gap-6 items-center rv2"><div class="flex gap-4"><span class="ic !text-3xl">${ic(s[0])}</span><div><h3 class="logo text-xl mb-2">${s[1]}</h3><p class="text-sm text-[#A9AAA5] max-w-md">${s[2]}</p></div></div><ul class="text-xs text-[#cfc7b6] space-y-2">${s[3].map(li).join('')}</ul></div>`).join(''));
document.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{document.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));const c=b.dataset.c;document.querySelectorAll('.pj').forEach(p=>{const s=c==='All'||p.dataset.c===c;p.style.display=s?'':'none';if(s&&!rm)gsap.fromTo(p,{opacity:0,y:20},{opacity:1,y:0,duration:.4,clearProps:'transform'})})});
put('#vals',[['Clarity','Plain language, clear scope, no surprises.'],['Craft','Careful design and clean code on every page.'],['Performance','Fast, secure and search-friendly from day one.'],['Partnership','We stay with you after launch.']].map(v=>`<div class="card tilt p-5 rv2"><div class="logo text-base mb-2">${v[0]}</div><p class="text-xs text-[#A9AAA5]">${v[1]}</p></div>`).join(''));
put('#pkc',PK.map((p,i)=>`<label class="package-option cursor-pointer"><input type="radio" name="p" value="${p[0]} – ${p[1]}" class="pkr" ${i==1?'checked':''} required><div class="card p-4 h-full"><div class="flex justify-between items-center"><div class="text-sm text-[#EAE5DC]">${p[0]}</div><div class="text-[10px] text-[#D8C99F] package-selected"></div></div><div class="logo text-xl">${p[1]}</div><div class="text-[11px] text-[#A9AAA5] mt-1 mb-3">${p[2]}</div><ul class="text-[11px] text-[#cfc7b6] space-y-1.5">${p[3].map(li).join('')}</ul></div></label>`).join(''));
const pkIn=()=>[...document.querySelectorAll('#pkc input[name="p"]')];
function pkCur(){const i=pkIn().findIndex(r=>r.checked);return i<0?1:i}
function pkSync(){const c=pkCur(),p=PK[c];document.querySelectorAll('.package-selected').forEach((e,i)=>e.textContent=i===c?'✓ Selected':'');$('#pkinfo').innerHTML=`<b class="text-[#D8C99F]">${p[0]} package, ${p[1]}</b><br>Best for ${p[5]}.<ul class="mt-2 space-y-1.5">${p[6].map(li).join('')}</ul>${NOTE}`}
pkIn().forEach(r=>r.addEventListener('change',pkSync));pkSync();
document.querySelectorAll('.package-choose').forEach(a=>a.addEventListener('click',()=>{const r=pkIn().find(x=>x.value.startsWith(a.dataset.package+' – '));if(r){r.checked=true;pkSync()}}));
/* smooth scroll */
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
gsap.registerPlugin(ScrollTrigger);
if(window.Lenis&&!rm){const l=window.LEN=new Lenis({lerp:.1,smoothWheel:true,wheelMultiplier:1});l.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>l.raf(t*1000));gsap.ticker.lagSmoothing(0);document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(t){e.preventDefault();l.scrollTo(t,{offset:-60})}}))}
addEventListener('scroll',()=>$('#nav').classList.toggle('s',scrollY>30));

/* glow + card tilt */
const gl=$('#glow');addEventListener('pointermove',e=>gsap.to(gl,{x:e.clientX,y:e.clientY,duration:.8,ease:'power3.out'}));
document.querySelectorAll('.card').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');if(c.classList.contains('tilt')&&!rm)gsap.to(c,{rotateY:(x-.5)*6,rotateX:(.5-y)*6,y:-3,duration:.4,transformPerspective:800})});c.addEventListener('pointerleave',()=>{if(c.classList.contains('tilt'))gsap.to(c,{rotateX:0,rotateY:0,y:0,duration:.6,ease:'power3.out'})})});

/* intro + scroll reveals */
if(!rm){
const h=$('#h1');h.innerHTML=h.textContent.split(' ').map(w=>`<span style="display:inline-block;overflow:hidden;vertical-align:top"><span class="hw" style="display:inline-block">${w}&nbsp;</span></span>`).join('');
gsap.timeline({defaults:{ease:'power4.out'}}).from('nav',{y:-40,opacity:0,duration:.9}).from('.hw',{yPercent:110,duration:1,stagger:.07},'-=.5').from('.hl',{y:24,opacity:0,duration:.8,stagger:.12},'-=.6');
gsap.utils.toArray('.rv').forEach(e=>gsap.from(e,{y:40,opacity:0,duration:.65,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 88%',toggleActions:'play reverse play reverse'}}));
[['#svc','.sv'],['#wk','.wk'],['#why-g','.wy'],['#pr','.ps'],['#ind','.ind']].forEach(([p,c])=>gsap.from(c,{y:40,opacity:0,duration:.6,stagger:.08,ease:'power3.out',scrollTrigger:{trigger:p,start:'top 88%',toggleActions:'play reverse play reverse'}}));
gsap.from('#pline',{scaleX:0,duration:1.6,ease:'power2.inOut',scrollTrigger:{trigger:'#pr',start:'top 85%',toggleActions:'play reverse play reverse'}});
gsap.utils.toArray('.wi').forEach(e=>gsap.fromTo(e,{scale:1.04},{scale:1,ease:'none',scrollTrigger:{trigger:e,scrub:true,start:'top bottom',end:'bottom top'}}));
gsap.to('.float',{y:-10,rotate:-4,duration:3,yoyo:true,repeat:-1,ease:'sine.inOut'});
}

document.querySelectorAll('.cnt').forEach(c=>{const n=+c.dataset.n,o={v:0},go=()=>{o.v=0;gsap.to(o,{v:n,duration:rm?0:1.8,ease:'power2.out',onUpdate:()=>c.textContent=Math.round(o.v)})};ScrollTrigger.create({trigger:c,start:'top 92%',onEnter:go,onEnterBack:go})});
/* three.js hero */
(function(){
const cv=$('#three');if(!cv.isConnected)return;if(matchMedia('(prefers-reduced-motion:reduce)').matches||innerWidth<768){cv.parentNode.insertAdjacentHTML('afterbegin','<img src="/assets/hero.webp" alt="Myarux website mockups" width="1280" height="720" class="absolute inset-0 w-full h-full object-cover">');return}
const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';s.onload=init;(window.requestIdleCallback||setTimeout)(()=>document.head.appendChild(s));
function init(){
const R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=THREE.sRGBEncoding;
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(40,1,.1,100),G=new THREE.Group();S.add(G);
const tex=new THREE.TextureLoader().load(IMG.hero);tex.encoding=THREE.sRGBEncoding;tex.anisotropy=R.capabilities.getMaxAnisotropy();
const mat=new THREE.MeshBasicMaterial({map:tex,transparent:true,opacity:0});
G.add(new THREE.Mesh(new THREE.PlaneGeometry(16,9),mat));
const pg=new THREE.BufferGeometry(),N=220,p=new Float32Array(N*3);for(let i=0;i<N*3;i+=3){p[i]=(Math.random()-.5)*26;p[i+1]=(Math.random()-.5)*14;p[i+2]=(Math.random()-.5)*8+1}
pg.setAttribute('position',new THREE.BufferAttribute(p,3));
const pts=new THREE.Points(pg,new THREE.PointsMaterial({color:0xd8c99f,size:.07,transparent:true,opacity:.7,depthWrite:false}));S.add(pts);
gsap.to(mat,{opacity:1,duration:1.6,delay:.4,ease:'power2.out'});gsap.from(G.scale,{x:.88,y:.88,z:.88,duration:1.8,delay:.4,ease:'power3.out'});
let mx=0,my=0,sy=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});addEventListener('scroll',()=>sy=scrollY);
function rs(){const w=cv.clientWidth,h=cv.clientHeight;R.setSize(w,h,false);C.aspect=w/h;C.position.z=16.4/(2*Math.tan(THREE.MathUtils.degToRad(20))*C.aspect);C.updateProjectionMatrix()}rs();addEventListener('resize',rs);
let vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);const clk=new THREE.Clock();
(function loop(){if(document.hidden){requestAnimationFrame(loop);return;}requestAnimationFrame(loop);if(!vis)return;const t=clk.getElapsedTime();
G.rotation.y+=((mx*.35)-G.rotation.y)*.05;G.rotation.x+=((my*.2)-G.rotation.x)*.05;
G.position.y=Math.sin(t*.9)*.15-sy*.003;pts.rotation.y=t*.03+mx*.2;pts.position.x=-mx*.8;pts.position.y=-my*.5+sy*.004;R.render(S,C)})();
}
})();
/* router + form */
$('#top').onclick=e=>{e.preventDefault();window.LEN?LEN.scrollTo(0):scrollTo({top:0,behavior:'smooth'})};
// EmailJS browser configuration. The public key is intended to be visible in client code.
const EMAILJS_PUBLIC_KEY='FI6P3hP3xaW9MKRgF';
const EMAILJS_SERVICE_ID='service_ifblqep';
const EMAILJS_TEMPLATE_ID='template_61fe08m';
let lastSend=0;

const pgs=[...document.querySelectorAll('[data-page]')];
function route(){const k=location.hash.slice(1)||'home',pg=pgs.find(p=>p.dataset.page===k)||pgs[0];
pgs.forEach(p=>p.style.display=p===pg?'':'none');$('#ctab').style.display=pg.dataset.page==='contact'?'none':'';
$('#mm').classList.add('hidden');
const PP=location.pathname.replace(/\/+$/,'');document.querySelectorAll('.nl').forEach(a=>a.classList.toggle('a',a.getAttribute('href').replace(/\/+$/,'')===PP));
window.LEN?LEN.scrollTo(0,{immediate:true}):scrollTo(0,0);
if(!rm){gsap.fromTo(pg,{opacity:0},{opacity:1,duration:.3});}
ScrollTrigger.refresh()}
addEventListener('hashchange',route);route();
function rvShow(b){gsap.to(b,{opacity:1,y:0,duration:.6,stagger:.08,ease:'power3.out',overwrite:true})}
function rvHide(b){gsap.set(b,{opacity:0,y:30,overwrite:true})}
if(!rm){const rv=gsap.utils.toArray('.rv2');if(rv.length){gsap.set(rv,{opacity:0,y:30});ScrollTrigger.batch(rv,{start:'top 90%',onEnter:rvShow,onEnterBack:rvShow,onLeave:rvHide,onLeaveBack:rvHide})}}
addEventListener('load',()=>ScrollTrigger.refresh());if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>ScrollTrigger.refresh());
addEventListener('pageshow',e=>{if(e.persisted)ScrollTrigger.refresh()});
$('#mb').onclick=()=>$('#mm').classList.toggle('hidden');

async function sendEnquiry(){
  const f=$('#cf'),m=$('#fm'),submit=f.querySelector('button[type="submit"]');
  let ok=true;
  f.querySelectorAll('[required]').forEach(x=>{
    const v=x.value.trim();
    const bad=!v||(x.type==='email'&&!/^\S+@\S+\.\S+$/.test(v))||(x.type==='tel'&&!/^\+?[\d\s().-]{8,20}$/.test(v));
    x.classList.toggle('bad',bad);if(bad)ok=false;
  });
  const selected=f.querySelector('input[name="p"]:checked');
  if(!selected){ok=false;m.style.color='#d08a7e';m.textContent='Please choose one package before submitting.';return;}
  if(!ok){m.style.color='#d08a7e';m.textContent='Please enter your name, a valid phone number and a valid email.';return;}
  if(!window.emailjs){m.style.color='#d08a7e';m.textContent='The enquiry service did not load. Please refresh and try again.';return;}
  const params={
    from_name:f.elements.n.value.trim(),
    from_email:f.elements.e.value.trim(),
    reply_to:f.elements.e.value.trim(),
    phone:f.elements.t.value.trim(),
    selected_package:selected.value,
    package:selected.value,
    message:f.elements.d.value.trim()||'No additional project details provided.',
    to_name:f.elements.n.value.trim(),name:f.elements.n.value.trim(),email:f.elements.e.value.trim(),to_email:f.elements.e.value.trim(),title:'New enquiry from '+f.elements.n.value.trim(),subject:'New enquiry from '+f.elements.n.value.trim(),time:new Date().toLocaleString('en-IN'),company:(f.elements.c.value||'').trim()||'Not provided',service:f.elements.s.value,budget:f.elements.b.value||'Not specified',
    client_name:f.elements.n.value.trim(),
    client_email:f.elements.e.value.trim()
  };
  submit.disabled=true;submit.textContent='Sending…';
  m.style.color='#D8C99F';m.textContent='Sending your enquiry securely…';
  try{
    if(f.elements.website.value)throw {status:'bot'};
    if(Date.now()-lastSend<30000)throw {status:'wait'};
    const pk=PK[pkCur()];Object.assign(params,{package_price:pk[1],package_includes:pk[6].join('; '),maintenance:'20% of the website cost',domain_note:'Domain charges extra, depending on the domain name chosen',to_email_note:'',submitted_at:new Date().toLocaleString('en-IN')});
    await emailjs.send(EMAILJS_SERVICE_ID,EMAILJS_TEMPLATE_ID,params,{publicKey:EMAILJS_PUBLIC_KEY});lastSend=Date.now();
    m.style.color='#5C9278';
    m.textContent='Thank you! Your enquiry has been sent to Myarux. We’ll contact you soon.';
    f.reset();
    const defaultPackage=f.querySelector('input[name="p"][value^="Growth"]');
    if(defaultPackage){defaultPackage.checked=true;defaultPackage.dispatchEvent(new Event('change',{bubbles:true}));}
  }catch(err){
    console.error('EmailJS enquiry error:',err);
    m.style.color='#d08a7e';
    m.textContent=err&&err.status==='wait'?'Please wait a few seconds before sending again.':'We could not send your enquiry right now. Please try again in a moment'+(err&&err.status&&err.status!=='bot'?' (error '+err.status+').':'.');
  }finally{
    submit.disabled=false;submit.textContent='Submit enquiry';
  }
}
$('#cf').addEventListener('submit',e=>{e.preventDefault();sendEnquiry()});

/* loader */
(function(){document.querySelectorAll('a[href^="/"]').forEach(a=>{const p=document.createElement('link');a.addEventListener('pointerenter',()=>{if(a.dataset.pf)return;a.dataset.pf=1;p.rel='prefetch';p.href=a.href;document.head.appendChild(p)},{once:true})})})();

window.__ok=1;
