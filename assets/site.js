document.addEventListener('DOMContentLoaded',()=>{
  const menuBtn=document.querySelector('.menu-toggle'),mobile=document.querySelector('.mobile-links');
  if(menuBtn&&mobile)menuBtn.addEventListener('click',()=>{mobile.classList.toggle('open');menuBtn.setAttribute('aria-expanded',mobile.classList.contains('open')?'true':'false')});
  document.querySelectorAll('.mobile-links a').forEach(a=>a.addEventListener('click',()=>mobile.classList.remove('open')));
  document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
  const revealObserver=new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');obs.unobserve(entry.target)}}),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
  const countUp=el=>{const target=Number(el.dataset.target),suffix=el.dataset.suffix||'',start=performance.now(),duration=1450;const step=now=>{const p=Math.min((now-start)/duration,1),e=1-Math.pow(1-p,4);el.textContent=Math.round(target*e).toLocaleString()+suffix;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
  const countObserver=new IntersectionObserver((entries,obs)=>entries.forEach(e=>{if(e.isIntersecting){countUp(e.target);obs.unobserve(e.target)}}),{threshold:.65});
  document.querySelectorAll('.counter').forEach(el=>countObserver.observe(el));
  const navItems=document.querySelectorAll('.nav-links a[data-section]'),sections=[...document.querySelectorAll('main section[id]')];
  if(navItems.length&&sections.length){const navObs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)navItems.forEach(a=>a.classList.toggle('active',a.dataset.section===e.target.id))}),{rootMargin:'-35% 0px -55% 0px'});sections.forEach(s=>navObs.observe(s))}
  // Project category filters
  const filters=document.querySelectorAll('[data-filter]'),items=document.querySelectorAll('[data-category]');
  filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>b.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;items.forEach(item=>item.hidden=!(f==='all'||item.dataset.category===f))}));
  // Screenshot lightbox
  const box=document.querySelector('.lightbox'),boxImg=box?.querySelector('img');
  document.querySelectorAll('[data-lightbox]').forEach(img=>img.addEventListener('click',()=>{if(box&&boxImg){boxImg.src=img.src;box.classList.add('open');document.body.style.overflow='hidden'}}));
  const close=()=>{if(box){box.classList.remove('open');document.body.style.overflow=''}};
  box?.querySelector('.lightbox-close')?.addEventListener('click',close);
  box?.addEventListener('click',e=>{if(e.target===box)close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
});