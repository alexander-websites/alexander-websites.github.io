
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const nav=$('.nav');const solid=()=>nav.classList.toggle('solid',scrollY>40||!$('.hero'));solid();addEventListener('scroll',solid,{passive:true});
$('.burger')?.addEventListener('click',()=>document.body.classList.toggle('open'));
$$('.links a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('open')));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2});
$$('.rv,.goldline,.course').forEach(el=>io.observe(el));
// spotlight
const hero=$('.hero');if(hero){const dk=hero.querySelector('.dark');let auto=true,t=0;
hero.addEventListener('pointermove',e=>{auto=false;const r=hero.getBoundingClientRect();dk.style.setProperty('--x',(e.clientX-r.left)+'px');dk.style.setProperty('--y',(e.clientY-r.top)+'px')});
const drift=()=>{if(auto){t+=.008;dk.style.setProperty('--x',(50+Math.sin(t)*22)+'%');dk.style.setProperty('--y',(48+Math.cos(t*1.3)*14)+'%')}requestAnimationFrame(drift)};if(!matchMedia('(prefers-reduced-motion:reduce)').matches)drift();}
// parallax frames
const frames=$$('.frame img');if(frames.length)addEventListener('scroll',()=>frames.forEach(im=>{const r=im.parentElement.getBoundingClientRect();im.style.setProperty('--py',((r.top+r.height/2-innerHeight/2)*-.08)+'px')}),{passive:true});
// reservation
const f=$('.form');if(f){const o=f.querySelector('output');f.querySelector('.minus').onclick=()=>o.value=Math.max(1,+o.value-1);f.querySelector('.plus').onclick=()=>o.value=Math.min(12,+o.value+1);
f.querySelectorAll('.slots button').forEach(b=>b.onclick=()=>{f.querySelectorAll('.slots button').forEach(x=>x.classList.toggle('on',x===b))});
const di=f.querySelector('input[type=date]');if(di){const t=new Date();di.min=t.toISOString().slice(0,10)}
f.querySelector('.send').onclick=e=>{e.preventDefault();f.querySelector('.done').classList.add('on')};}
// fade transition
$$('a[href$=".html"]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||matchMedia('(prefers-reduced-motion:reduce)').matches)return;e.preventDefault();const v=document.createElement('div');v.className='fade-out';document.body.appendChild(v);requestAnimationFrame(()=>v.classList.add('on'));setTimeout(()=>location.href=a.href,560)}));
$$('[data-y]').forEach(e=>e.textContent=new Date().getFullYear());
})();
