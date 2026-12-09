(() => {
  'use strict';
  const guide = document.getElementById('welcomeGuide');
  const openBtn = document.getElementById('guideReopen');
  if (!guide || !openBtn) return;
  const KEY = 'vl_welcome_guide_disabled_v1';
  const closeBtn = document.getElementById('guideClose');
  const doneBtn = document.getElementById('guideStart');
  const neverBtn = document.getElementById('guideNever');
  const open = () => {
    guide.hidden = false;
    guide.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus({ preventScroll: true });
  };
  const close = () => {
    guide.hidden = true;
    guide.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  openBtn.addEventListener('click', open);
  closeBtn?.addEventListener('click', close);
  doneBtn?.addEventListener('click', close);
  neverBtn?.addEventListener('click', () => {
    try { localStorage.setItem(KEY, '1'); } catch (_) {}
    close();
  });
  guide.addEventListener('click', event => {
    if (event.target === guide) close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !guide.hidden) close();
  });
  let disabled = false;
  try { disabled = localStorage.getItem(KEY) === '1'; } catch (_) {}
  if (!disabled) open();
})();