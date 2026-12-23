/* Laitan: piezas comunes del sitio nuevo (inicio y diagnóstico) */
const LAITAN = {
  WHATSAPP: '8613451616541',
  CORREO: 'joselopez@joseduardols.com',
  /* Enlace del calendario para agendar (Calendly, Cal.com o Google Calendar).
     Mientras esté vacío, la reunión se pide por WhatsApp. */
  AGENDA: '',
  /* Formulario al que llevan todos los botones de agendar */
  FORMULARIO: 'https://wearejds.com/es/f/laitanformulario'
};
document.documentElement.classList.add('js');
{
const LOGO = '<svg class="logo" viewBox="0 0 300 120" role="img" aria-label="laitan"><path d="M44 44 Q150 2 256 44" fill="none" stroke="#1E4FD8" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/><circle cx="44" cy="44" r="8" fill="currentColor"/><circle cx="256" cy="44" r="8" fill="#1E4FD8"/><text x="150" y="112" text-anchor="middle" font-family="Sora,sans-serif" font-weight="600" font-size="80" letter-spacing="-3" fill="currentColor">laitan</text></svg>';
const ARROW = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 10 10 2M4 2h6v6"/></svg>';
const here = location.pathname.replace(/index\.html$/, '');
document.querySelectorAll('[data-menu]').forEach(n => n.innerHTML = [['/', 'Lo que hacemos'], ['/categorias.html', 'Categorías'], ['/nosotros.html', 'Sobre nosotros']].map(([h, t]) => `<a href="${h}"${here === h || here === h.replace('.html', '') ? ' aria-current="page"' : ''}>${t}</a>`).join(''));
document.querySelectorAll('[data-logo]').forEach(e => e.innerHTML = LOGO);
document.querySelectorAll('[data-arrow]').forEach(e => e.insertAdjacentHTML('beforeend', ' ' + ARROW));
document.querySelectorAll('[data-wa]').forEach(a => a.href = 'https://wa.me/' + LAITAN.WHATSAPP + '?text=' + encodeURIComponent('Hola, tengo un negocio y quiero desarrollar mi propia línea de herramientas y maquinaria con Laitan'));
const foot = document.querySelector('#pie');
if (foot) foot.innerHTML = `<div class="in">
  <div><a href="/" aria-label="Laitan, inicio">${LOGO}</a>Desarrollo de producto y abastecimiento<br>de herramientas y maquinaria desde China.</div>
  <div class="cols">
    <div><h3>Laitan</h3><a href="/">Lo que hacemos</a><a href="/categorias.html">Categorías y productos</a><a href="/#caso">Caso Tauros</a><a href="/nosotros.html">Sobre nosotros</a></div>
    <div><h3>Contacto</h3><a href="https://wearejds.com/es/f/laitanformulario">Agendar una reunión</a><a href="https://wa.me/${LAITAN.WHATSAPP}" target="_blank" rel="noopener">WhatsApp +86 134 5161 6541</a><a href="mailto:${LAITAN.CORREO}">${LAITAN.CORREO}</a></div>
  </div>
  <p class="legal">© 2026 Suzhou Laitan International Trade Co., Ltd. · 苏州莱坦国际贸易有限公司 · Suzhou Industrial Park, Jiangsu, China.<br>Importar y lanzar una marca tiene riesgo. Los resultados dependen de cada negocio.</p></div>`;

/* Aparecer al bajar */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { threshold: .14, rootMargin: '0px 0px -6% 0px' });
document.querySelectorAll('.rv,.route,.oem').forEach(e => io.observe(e));
document.querySelectorAll('[data-rv]').forEach(g => [...g.children].forEach((c, i) => { c.classList.add('rv'); c.style.setProperty('--i', i); io.observe(c); }));

/* Números que cuentan */
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cio.unobserve(e.target);
  const el = e.target, to = +el.dataset.count, from = +(el.dataset.from || 0), pre = el.dataset.pre || '';
  if (still) return;
  const t0 = performance.now(), d = 1500;
  const step = t => { const p = Math.min(1, (t - t0) / d), k = 1 - Math.pow(1 - p, 3); el.textContent = pre + Math.round(from + (to - from) * k); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}), { threshold: .6 });
document.querySelectorAll('[data-count]').forEach(e => cio.observe(e));
}
