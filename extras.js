(() => {
  const grid = document.getElementById('galleryContainer');
  if (!grid) return;
  const items = [...grid.querySelectorAll('.gallery-item')];
  if (items.length <= 9) return;
  items.slice(9).forEach(el => el.classList.add('more'));
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn btn-primary view-more';
  btn.textContent = 'View more';
  btn.onclick = () => {
    items.forEach(el => el.classList.remove('more', 'wait'));
    btn.remove();
  };
  grid.after(btn);
})();
