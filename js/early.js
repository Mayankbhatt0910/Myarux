(function(d){var seen;try{seen=sessionStorage.getItem('ldone')}catch(e){}
if(seen)d.classList.add('noload');else{try{sessionStorage.setItem('ldone','1')}catch(e){}}
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!rm){d.classList.add('js');setTimeout(function(){if(!window.__ok)d.classList.remove('js')},4500)}
try{history.scrollRestoration='manual'}catch(e){}
if(seen)return;
var t0=Date.now(),p=0,target=88,done=false,el,num,bar,fin=false;
function finish(){if(fin)return;fin=true;if(el){el.classList.add('done');setTimeout(function(){if(el)el.remove()},1100)}}
function tick(){p+=(target-p)*.07;if(done)p=Math.min(100,p+3);if(num)num.textContent=Math.round(p);if(bar)bar.style.transform='scaleX('+(p/100)+')';if(done&&p>=100)finish();else if(!fin)requestAnimationFrame(tick)}
document.addEventListener('DOMContentLoaded',function(){el=document.getElementById('ld');if(!el)return;num=el.querySelector('.ld-pct');bar=el.querySelector('.ld-bar i');requestAnimationFrame(tick)});
addEventListener('load',function(){setTimeout(function(){done=true;target=100},Math.max(0,(rm?300:1600)-(Date.now()-t0)))});
setTimeout(function(){done=true;p=100;finish()},6000);
})(document.documentElement);
