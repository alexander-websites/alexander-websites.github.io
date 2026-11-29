
(()=>{
const b=document.body,$$=s=>[...document.querySelectorAll(s)];
const burger=document.querySelector('.burger');
if(burger){const nb=burger.cloneNode(true);burger.replaceWith(nb);nb.addEventListener('click',()=>{b.classList.toggle('open');nb.setAttribute('aria-expanded',b.classList.contains('open'))});}
$$('.sheet a').forEach(a=>a.addEventListener('click',()=>b.classList.remove('open')));
document.querySelector('.sheet-close')?.addEventListener('click',()=>b.classList.remove('open'));
addEventListener('keydown',e=>{if(e.key==='Escape')b.classList.remove('open')});
const demo=document.querySelector('.demo');const setH=()=>document.documentElement.style.setProperty('--demo',(demo?demo.offsetHeight:0)+'px');setH();addEventListener('resize',setH);
// reliable reveal: tall elements and phones
const els=$$('.rv,.course,.goldline,.wine');
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:0,rootMargin:'0px 0px -6% 0px'});els.forEach(el=>io.observe(el));}
else els.forEach(el=>el.classList.add('in'));
// tap to flip cards / highlight on touch
})();
