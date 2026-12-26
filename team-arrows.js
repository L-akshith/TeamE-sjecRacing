window.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('teamModal');
  if (!modal) return;

  const style = document.createElement('style');
  style.textContent = '.team-arrow { position: fixed; top: 50%; transform: translateY(-50%); z-index: 10; border-radius: 50%; cursor: pointer; } .team-arrow-prev { left: 12px; } .team-arrow-next { right: 24px; }';
  document.head.appendChild(style);

  let current = 0;
  const open = window.openTeamModal;
  window.openTeamModal = index => {
    current = index;
    open(index);
    modal.querySelectorAll('*').forEach(el => { el.scrollTop = 0; });
  };

  const move = step => {
    const total = SITE_DATA.teams.length;
    openTeamModal((current + step + total) % total);
  };

  [['prev', -1, 'Previous team'], ['next', 1, 'Next team']].forEach(([name, step, label]) => {
    const button = document.createElement('button');
    button.className = 'team-arrow team-arrow-' + name;
    button.setAttribute('aria-label', label);
    button.addEventListener('click', () => move(step));
    modal.appendChild(button);
  });

  window.addEventListener('keydown', e => {
    if (!modal.classList.contains('open') || document.querySelector('.pv.open')) return;
    if (e.key === 'ArrowLeft') move(-1);
    if (e.key === 'ArrowRight') move(1);
  });
});