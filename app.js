// LAITAN · comportamiento compartido: menú, pie de página, animaciones al hacer scroll, contadores y visor de fotos.
(()=>{
const FORM='https://wearejds.com/es/diagnostico/formulario-laitan';
const WA='https://wa.me/8613451616541';
const WAICON='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2s.2-1.1.2-1.2-.2-.2-.4-.3z"/></svg>';
const LOGO=`<svg class="logo" viewBox="0 0 300 120" role="img" aria-label="laitan"><path d="M44 44 Q150 2 256 44" fill="none" stroke="#1E4FD8" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/><circle cx="44" cy="44" r="8" fill="currentColor"/><circle cx="256" cy="44" r="8" fill="#1E4FD8"/><text x="150" y="112" text-anchor="middle" font-family="Sora,sans-serif" font-weight="600" font-size="80" letter-spacing="-3" fill="currentColor">laitan</text></svg>`;
const here=(location.pathname.split('/').pop()||'index.html');
const link=(href,t)=>`<a href="${href}"${here===href?' aria-current="page"':''}>${t}</a>`;

// Menú
const nav=document.getElementById('nav');
if(nav){
  nav.className='nav';
  nav.innerHTML=`<div class="wrap"><a href="index.html" aria-label="laitan, inicio">${LOGO}</a>
  <button class="burger" aria-label="Abrir menú" aria-expanded="false"><i></i><i></i></button>
  <nav class="links">${link('index.html','Inicio')}${link('categorias.html','Categorías')}<a href="index.html#portal">Portal de clientes</a>${link('casos.html','Casos')}${link('nosotros.html','Sobre nosotros')}<a class="cta" href="${FORM}">Aplicar</a></nav></div>`;
  const b=nav.querySelector('.burger');
  b.addEventListener('click',()=>{const o=nav.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  nav.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
  const stick=()=>nav.classList.toggle('stuck',scrollY>8);stick();addEventListener('scroll',stick,{passive:true});
}

// Pie de página
const foot=document.getElementById('foot');
if(foot){
  foot.innerHTML=`<div class="wrap"><div class="top">
  <div>${LOGO}<p style="margin-top:16px;max-width:34ch">Tu exportador en China. Fabricamos tus productos con tu marca y los llevamos a tu negocio.</p></div>
  <div><h3>Sitio</h3><a href="index.html">Inicio</a><a href="categorias.html">Categorías y productos</a><a href="index.html#portal">Portal de clientes</a><a href="casos.html">Casos</a><a href="nosotros.html">Sobre nosotros</a></div>
  <div><h3>Contacto</h3><a href="${FORM}">Hacer mi diagnóstico</a><a class="wafoot" href="${WA}" target="_blank" rel="noopener">${WAICON}WhatsApp +86 134 5161 6541</a><a href="mailto:joselopez@joseduardols.com">joselopez@joseduardols.com</a><span style="display:block;padding:5px 0">Suzhou, Jiangsu, China</span></div>
  </div><div class="bot"><span>© 2026 Suzhou Laitan International Trade Co., Ltd.</span><span>苏州莱坦国际贸易有限公司</span></div></div>`;
}


// Banderas de los países a los que hemos exportado
const F={
 'México':'<rect width="24" height="48" fill="#006847"/><rect x="24" width="24" height="48" fill="#fff"/><rect x="48" width="24" height="48" fill="#CE1126"/><circle cx="36" cy="24" r="5" fill="#9C6B30"/>',
 'Chile':'<rect width="72" height="24" fill="#fff"/><rect y="24" width="72" height="24" fill="#D52B1E"/><rect width="24" height="24" fill="#0039A6"/><path d="M12 6l1.8 5.4h5.7l-4.6 3.4 1.8 5.4-4.7-3.3-4.7 3.3 1.8-5.4-4.6-3.4h5.7z" fill="#fff" transform="translate(2.4 2.4) scale(.8)"/>',
 'Estados Unidos':'<rect width="72" height="48" fill="#fff"/><g fill="#B22234"><rect width="72" height="3.7"/><rect y="7.4" width="72" height="3.7"/><rect y="14.8" width="72" height="3.7"/><rect y="22.2" width="72" height="3.7"/><rect y="29.5" width="72" height="3.7"/><rect y="36.9" width="72" height="3.7"/><rect y="44.3" width="72" height="3.7"/></g><rect width="30" height="25.9" fill="#3C3B6E"/><g fill="#fff"><circle cx="6" cy="6" r="1.3"/><circle cx="15" cy="6" r="1.3"/><circle cx="24" cy="6" r="1.3"/><circle cx="10.5" cy="13" r="1.3"/><circle cx="19.5" cy="13" r="1.3"/><circle cx="6" cy="20" r="1.3"/><circle cx="15" cy="20" r="1.3"/><circle cx="24" cy="20" r="1.3"/></g>',
 'España':'<rect width="72" height="48" fill="#AA151B"/><rect y="12" width="72" height="24" fill="#F1BF00"/>',
 'Colombia':'<rect width="72" height="24" fill="#FCD116"/><rect y="24" width="72" height="12" fill="#003893"/><rect y="36" width="72" height="12" fill="#CE1126"/>',
 'Ecuador':'<rect width="72" height="24" fill="#FFDD00"/><rect y="24" width="72" height="12" fill="#034EA2"/><rect y="36" width="72" height="12" fill="#ED1C24"/><ellipse cx="36" cy="24" rx="6" ry="7.5" fill="#7A5C2E" stroke="#fff" stroke-width="1"/>'};
document.querySelectorAll('[data-flags]').forEach(el=>{el.className='flags';el.setAttribute('data-stagger','');
  el.innerHTML=Object.entries(F).map(([n,s])=>`<div class="flag"><svg viewBox="0 0 72 48" role="img" aria-label="Bandera de ${n}">${s}</svg>${n}</div>`).join('')});

// Animaciones al hacer scroll
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt=(el,v)=>{el.textContent=(el.dataset.pre||'')+v+(el.dataset.suf||'')};
const count=el=>{const to=+el.dataset.count,t0=performance.now(),dur=1600;
  const tick=now=>{const p=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-p,3);fmt(el,Math.round(to*e));if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)};
window.laitanObserve=(root=document)=>{
  const items=[...root.querySelectorAll('.reveal:not(.in)')],nums=[...root.querySelectorAll('[data-count]:not([data-done])')];
  if(still||!('IntersectionObserver' in window)){items.forEach(i=>i.classList.add('in'));return}
  const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}},{threshold:.14,rootMargin:'0px 0px -6% 0px'});
  items.forEach(i=>io.observe(i));
  const nio=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){count(e.target);nio.unobserve(e.target)}},{threshold:.6});
  nums.forEach(n=>{n.dataset.done=1;fmt(n,0);nio.observe(n)});
};
// Numera a los hermanos para que aparezcan uno tras otro
document.querySelectorAll('[data-stagger]').forEach(g=>[...g.children].forEach((c,i)=>{c.classList.add('reveal');c.style.setProperty('--i',i)}));
laitanObserve();

// Visor de fotos (clic para ampliar)
const lb=document.createElement('div');lb.className='lb';lb.innerHTML='<img alt="">';document.body.append(lb);
document.addEventListener('click',e=>{const t=e.target.closest('[data-zoom]');if(t&&(t.tagName==='IMG'||t.querySelector('img'))){const i=t.tagName==='IMG'?t:t.querySelector('img');lb.firstChild.src=t.dataset.zoom||i.src;lb.firstChild.alt=i?i.alt:'';lb.classList.add('on')}else if(e.target.closest('.lb'))lb.classList.remove('on')});
addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});
})();
