
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
// header + progress
const top=$('.top'),pr=$('.progress');
const onScroll=()=>{top.classList.toggle('scrolled',scrollY>8);const h=document.documentElement.scrollHeight-innerHeight;pr.style.setProperty('--p',h>0?scrollY/h:0)};
addEventListener('scroll',onScroll,{passive:true});onScroll();
// sheet
const sh=$('.sheet');const open=()=>{sh.classList.add('on');document.body.style.overflow='hidden'},close=()=>{sh.classList.remove('on');document.body.style.overflow=''};
$('.more')?.addEventListener('click',open);sh.addEventListener('click',e=>{if(e.target===sh||e.target.closest('a'))close()});
let y0=null;sh.querySelector('.panel').addEventListener('touchstart',e=>y0=e.touches[0].clientY,{passive:true});
sh.querySelector('.panel').addEventListener('touchend',e=>{if(y0!==null&&e.changedTouches[0].clientY-y0>60)close();y0=null});
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
// reveal (works for tall elements too)
const els=$$('.rv,.tli');
if('IntersectionObserver' in window&&!RM){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:0,rootMargin:'0px 0px -8% 0px'});els.forEach(el=>io.observe(el))}else els.forEach(el=>el.classList.add('in'));
// rotating word
const rot=$('.rot');if(rot&&!RM){const w=[...rot.children];let i=0;w[0].classList.add('on');setInterval(()=>{w[i].classList.remove('on');w[i].classList.add('off');const p=w[i];setTimeout(()=>p.classList.remove('off'),450);i=(i+1)%w.length;w[i].classList.add('on')},2200)}else if(rot){rot.children[0].classList.add('on')}
// carousel dots
$$('[data-carousel]').forEach(c=>{const dots=document.getElementById(c.dataset.carousel);if(!dots)return;const items=[...c.children];dots.innerHTML=items.map(()=>'<i></i>').join('');const ds=[...dots.children];const upd=()=>{const mid=c.scrollLeft+c.clientWidth/2;let best=0,bd=1e9;items.forEach((it,k)=>{const d=Math.abs(it.offsetLeft+it.offsetWidth/2-mid);if(d<bd){bd=d;best=k}});ds.forEach((d,k)=>d.classList.toggle('on',k===best))};c.addEventListener('scroll',upd,{passive:true});upd()});
// timeline progress
const tl=$('.tl');if(tl){const f=tl.querySelector('.fill');const u=()=>{const r=tl.getBoundingClientRect();const p=Math.min(1,Math.max(0,(innerHeight*.6-r.top)/r.height));tl.style.setProperty('--tlp',p)};addEventListener('scroll',u,{passive:true});u()}
// stacking cards scale
const cards=$$('.scard');if(cards.length&&!RM&&matchMedia('(max-width:959px)').matches){addEventListener('scroll',()=>{cards.forEach((c,k)=>{const n=cards[k+1];if(!n)return;const d=c.getBoundingClientRect().top-n.getBoundingClientRect().top;const s=Math.max(.9,1-Math.max(0,(c.offsetHeight-Math.abs(d))/c.offsetHeight)*.06);c.style.transform='scale('+s+')'})},{passive:true})}
// price calculator
const calc=$('.calc');if(calc){let plan=130,care=false;const seg=calc.querySelector('.seg'),tog=calc.querySelector('.tog'),out=calc.querySelector('.total b'),note=calc.querySelector('.total .note');
const fmt=n=>'€'+n;const upd=()=>{const t=plan+(care?20*12:0);out.textContent=fmt(t);out.classList.remove('bump');void out.offsetWidth;out.classList.add('bump');note.textContent=care?'primo anno, assistenza inclusa':'una tantum'};
seg.querySelectorAll('button').forEach((b,k)=>b.addEventListener('click',()=>{plan=+b.dataset.v;seg.classList.toggle('right',k===1);seg.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));upd()}));
tog.addEventListener('click',()=>{care=!care;tog.classList.toggle('on',care);tog.setAttribute('aria-checked',care);upd()});upd()}
// contact form -> email
const form=$('#cform');if(form)form.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(form);const tipo=f.getAll('tipo').join(', ');const body='Nome: '+f.get('nome')+'\nLocale: '+f.get('locale')+(tipo?'\nTipo: '+tipo:'')+'\nContatto: '+f.get('contatto')+'\n\n'+(f.get('msg')||'');location.href='mailto:alexandervodyanov.websites@gmail.com?subject='+encodeURIComponent('Anteprima gratuita – '+f.get('locale'))+'&body='+encodeURIComponent(body)});
$$('[data-y]').forEach(e=>e.textContent=new Date().getFullYear());
})();
