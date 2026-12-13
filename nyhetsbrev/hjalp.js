/* Optional guide. Its only form contract is data-vsi-help-target selectors. */
(() => {
  'use strict';
  const dialog = document.getElementById('vsi-help-dialog');
  const status = document.getElementById('vsi-help-status');
  if (!dialog) return;
  let highlighted = null, timer = null;
  function clearHighlight() {
    clearTimeout(timer);
    highlighted?.classList.remove('vsi-help-flash');
    highlighted = null;
  }
  document.addEventListener('click', event => {
    const opener = event.target.closest('[data-vsi-help-open]');
    if (opener) {
      clearHighlight();
      if (!dialog.open) dialog.showModal();
      return;
    }
    if (event.target.closest('[data-vsi-help-close]')) { dialog.close(); return; }
    const show = event.target.closest('[data-vsi-help-target]');
    if (!show || !dialog.contains(show)) return;
    let target;
    try { target = document.querySelector(show.dataset.vsiHelpTarget); } catch { return; }
    if (!target) return;
    clearHighlight();
    dialog.close();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'center' });
    target.classList.add('vsi-help-flash');
    target.focus({ preventScroll: true });
    highlighted = target;
    status.textContent = 'Nu visas: ' + show.dataset.vsiHelpLabel + '.';
    timer = setTimeout(clearHighlight, 3000);
  });
})();
