
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
addEventListener('scroll',()=>$('.nav').classList.toggle('scrolled',scrollY>10),{passive:true});
$('.burger')?.addEventListener('click',()=>document.body.classList.toggle('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('.rv').forEach(el=>io.observe(el));
// open now (Mon-Sat 7-19, Sun 8-14)
const d=new Date(),h=d.getHours()+d.getMinutes()/60,day=d.getDay();
const open=day===0?(h>=8&&h<14):(day===6?(h>=8&&h<19):(h>=7&&h<19));
$$('.js-open').forEach(el=>{el.querySelector('.dot').classList.toggle('off',!open);el.querySelector('.txt').textContent=open?'Aperto adesso':'Ora chiuso'});
$$('.hours tr').forEach(tr=>{if(+tr.dataset.day===day)tr.classList.add('today')});
// moment of the day
const m=h<11?'colazione':(h<15?'pranzo':'merenda');
$$('.moment').forEach(el=>el.classList.toggle('now',el.dataset.m===m));
// tabs with sliding pill
const tabs=$('.tabs');if(tabs){const pill=tabs.querySelector('.pill');const go=b=>{tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));pill.style.left=b.offsetLeft+'px';pill.style.width=b.offsetWidth+'px';pill.style.top=b.offsetTop+'px';pill.style.height=b.offsetHeight+'px';$$('.panel').forEach(p=>p.classList.toggle('on',p.id===b.dataset.t))};
tabs.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>go(b)));requestAnimationFrame(()=>go(tabs.querySelector('button')));addEventListener('resize',()=>go(tabs.querySelector('.on')));}
// lightbox
const lb=$('.lb');if(lb){$$('.gal figure').forEach(f=>f.addEventListener('click',()=>{lb.querySelector('img').src=f.querySelector('img').src;lb.classList.add('on')}));lb.addEventListener('click',()=>lb.classList.remove('on'));addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')})}
// page transition
$$('a[href$=".html"]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||matchMedia('(prefers-reduced-motion:reduce)').matches)return;e.preventDefault();const v=document.createElement('div');v.className='veil in';document.body.appendChild(v);setTimeout(()=>location.href=a.href,480)}));
$$('[data-y]').forEach(e=>e.textContent=d.getFullYear());
})();
