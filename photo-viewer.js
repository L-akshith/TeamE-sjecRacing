// Click a team photo to see it large
(() => {
  const style = document.createElement('style');
  style.textContent = `
    .avatar-img img { cursor: zoom-in; }
    .pv { position: fixed; inset: 0; z-index: 100000; display: none; flex-direction: column;
          align-items: center; justify-content: center; background: rgba(0,0,0,.92); }
    .pv.open { display: flex; }
    .pv img { height: 68vh; max-width: 86vw; object-fit: contain; border: 2px solid #00ff66;
              border-radius: 16px; box-shadow: 0 0 40px rgba(0,255,102,.35); }
    .pv h3 { color: #fff; margin: 16px 0 4px; font-size: 1.6rem; text-align: center; }
    .pv p { color: #00ff66; letter-spacing: 2px; text-transform: uppercase; }
    .pv button { position: absolute; width: 46px; height: 46px; border-radius: 50%; cursor: pointer;
                 background: #111; color: #fff; border: 1px solid #00ff66; font-size: 24px; }
    .pv-close { top: 16px; right: 16px; }
    .pv-prev { left: 12px; top: 45%; }
    .pv-next { right: 12px; top: 45%; }
  `;
  document.head.appendChild(style);

  const box = document.createElement('div');
  box.className = 'pv';
  box.innerHTML = '<button class="pv-close" aria-label="Close">&times;</button>' +
    '<button class="pv-prev" aria-label="Previous">&#8249;</button><img alt="">' +
    '<h3></h3><p></p><button class="pv-next" aria-label="Next">&#8250;</button>';
  document.body.appendChild(box);

  let photos = [], current = 0;
  const text = el => el ? el.textContent.trim() : '';

  function details(img) {
    let card;
    if ((card = img.closest('.captain-card'))) return [text(card.querySelector('h4')), text(card.querySelector('.role-badge'))];
    if ((card = img.closest('.tm-hod-item'))) return [text(card.querySelector('h5')), text(card.querySelector('.tm-hod-item-info span')) + ' - HOD'];
    if ((card = img.closest('.tm-sub-member'))) return [img.alt, text(card.closest('.tm-subsystem-box').querySelector('h4'))];
    return [img.alt, ''];
  }

  function show(i) {
    current = (i + photos.length) % photos.length;
    const img = photos[current], [name, role] = details(img);
    box.querySelector('img').src = img.src;
    box.querySelector('h3').textContent = name;
    box.querySelector('p').textContent = role;
  }

  const close = () => box.classList.remove('open');

  document.addEventListener('click', e => {
    const img = e.target.closest('.avatar-img img');
    if (!img) return;
    photos = [...(img.closest('.tm-content') || document).querySelectorAll('.avatar-img img')];
    show(photos.indexOf(img));
    box.classList.add('open');
  });

  box.addEventListener('click', e => {
    if (e.target === box || e.target.closest('.pv-close')) close();
    else if (e.target.closest('.pv-prev')) show(current - 1);
    else if (e.target.closest('.pv-next')) show(current + 1);
  });

  window.addEventListener('keydown', e => {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') { close(); e.stopImmediatePropagation(); }
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  }, true);
})();