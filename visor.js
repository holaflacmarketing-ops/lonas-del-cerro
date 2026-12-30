const visor = document.getElementById('visor');
const foto = visor.querySelector('img');
const video = visor.querySelector('video');
visor.addEventListener('close', () => { video.pause(); video.removeAttribute('src'); video.load(); });
document.querySelectorAll('.ph').forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault();
  const esVideo = a.classList.contains('vid');
  const alt = a.querySelector('img').alt;
  foto.hidden = esVideo;
  video.hidden = !esVideo;
  if (esVideo) {
    video.style.setProperty('--r', a.style.getPropertyValue('--r'));
    video.src = a.href;
    video.setAttribute('aria-label', alt);
    video.play().catch(() => {});
  } else {
    foto.src = a.href;
    foto.alt = alt;
  }
  visor.showModal();
}));
document.querySelectorAll('.car').forEach((c) => {
  const ul = c.querySelector('ul');
  const f = c.querySelector('.flechas');
  const [ant, sig] = f.children;
  const ver = () => {
    f.hidden = ul.scrollWidth <= ul.clientWidth + 4;
    ant.disabled = ul.scrollLeft < 4;
    sig.disabled = ul.scrollLeft + ul.clientWidth > ul.scrollWidth - 4;
  };
  const ir = (d) => ul.scrollBy({ left: d * ul.clientWidth * 0.8, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  ant.addEventListener('click', () => ir(-1));
  sig.addEventListener('click', () => ir(1));
  ul.addEventListener('scroll', ver, { passive: true });
  new ResizeObserver(ver).observe(ul);
  ver();
});
visor.addEventListener('click', (e) => { if (e.target !== foto && e.target !== video) visor.close(); });
