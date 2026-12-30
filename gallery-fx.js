// Gallery scroll animation and lightbox arrows
window.addEventListener('load', () => {
  const grid = document.getElementById('galleryContainer');
  const lb = document.getElementById('lightbox');
  if (!grid || !lb) return;

  // A very tall grid may never trigger the site's own fade-in, so turn it off here
  grid.removeAttribute('data-animate');

  const items = [...grid.querySelectorAll('.gallery-item')].filter(el => el.dataset.src);
  const observer = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach((e, n) => {
      setTimeout(() => e.target.classList.remove('wait'), n * 90);
      observer.unobserve(e.target);
    });
  });
  let current = 0;
  items.forEach((el, i) => {
    el.classList.add('wait');
    observer.observe(el);
    el.addEventListener('click', () => current = i);
  });

  const step = d => {
    lb.querySelector('.lb-video').pause();
    lb.querySelectorAll('.lb-img, .lb-video').forEach(m => {
      m.style.animation = 'none'; m.offsetWidth; m.style.animation = '';
    });
    items[(current + d + items.length) % items.length].click();
  };
  [['prev', -1, '&#8249;', 'Previous'], ['next', 1, '&#8250;', 'Next']].forEach(([cls, d, icon, label]) => {
    const button = document.createElement('button');
    button.className = `lb-nav lb-${cls}`;
    button.innerHTML = icon;
    button.setAttribute('aria-label', label);
    button.onclick = () => step(d);
    lb.appendChild(button);
  });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
});
