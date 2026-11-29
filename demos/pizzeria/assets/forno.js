
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$('.burger')?.addEventListener('click',()=>document.body.classList.toggle('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('.rv').forEach(el=>io.observe(el));
// spinning pizza on scroll
const plate=$('.plate');if(plate){addEventListener('scroll',()=>plate.style.setProperty('--rot',(scrollY*.25)+'deg'),{passive:true})}
// counters
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,to=+el.dataset.to,suf=el.dataset.suf||'';let t0=null;const run=t=>{t0??=t;const p=Math.min((t-t0)/1400,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(run)};requestAnimationFrame(run);co.unobserve(el)}),{threshold:.6});
$$('[data-to]').forEach(el=>co.observe(el));
// filters
$$('.filters button').forEach(b=>b.addEventListener('click',()=>{$$('.filters button').forEach(x=>x.classList.toggle('on',x===b));const f=b.dataset.f;$$('.flip').forEach(c=>c.classList.toggle('hide',f!=='all'&&!c.dataset.c.includes(f)))}));
$$('.flip').forEach(c=>c.addEventListener('click',()=>c.classList.toggle('turn')));
// sticky process
const steps=$$('.step');if(steps.length){const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){steps.forEach(s=>s.classList.toggle('on',s===e.target));$$('.stick img').forEach((im,i)=>im.classList.toggle('on',i===+e.target.dataset.i))}}),{rootMargin:'-45% 0px -45% 0px'});steps.forEach(s=>so.observe(s));}
// order calculator
const cart=$('.cart');if(cart){const upd=()=>{let tot=0,lines=[];$$('.oitem').forEach(it=>{const q=+it.querySelector('output').value,p=+it.dataset.p;if(q){tot+=q*p;lines.push('<li>'+q+' × '+it.dataset.n+'</li>')}});cart.querySelector('ul').innerHTML=lines.join('')||'<li>Scegli le tue pizze</li>';const t=cart.querySelector('.tot');t.textContent='€'+tot.toFixed(2).replace('.',',');t.classList.add('pop');setTimeout(()=>t.classList.remove('pop'),180)};
$$('.oitem').forEach(it=>{const o=it.querySelector('output');it.querySelector('.plus').onclick=()=>{o.value=+o.value+1;upd()};it.querySelector('.minus').onclick=()=>{o.value=Math.max(0,+o.value-1);upd()}});upd();}
// hours
const d=new Date();$$('.hours tr').forEach(tr=>{if(+tr.dataset.day===d.getDay())tr.classList.add('today')});
// page wipe
$$('a[href$=".html"]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||matchMedia('(prefers-reduced-motion:reduce)').matches)return;e.preventDefault();const w=document.createElement('div');w.className='wipe in';document.body.appendChild(w);setTimeout(()=>location.href=a.href,400)}));
$$('[data-y]').forEach(e=>e.textContent=d.getFullYear());
})();
