// V8.3.11 — Accessible, in-page Full Bio dialog.
(() => {
  const dialog = document.getElementById('full-bio-dialog');
  const opener = document.getElementById('open-full-bio');
  const closer = document.getElementById('close-full-bio');
  const scroller = dialog.querySelector('.full-bio-scroll');
  let outsidePress = false;
  function outside(e) {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  }
  opener.addEventListener('click', () => {
    if (dialog.open) return;
    document.documentElement.classList.add('full-bio-open');
    dialog.showModal();
    scroller.scrollTop = 0;
  });
  closer.addEventListener('click', () => dialog.close());
  dialog.addEventListener('pointerdown', e => { outsidePress = e.target === dialog && outside(e); });
  dialog.addEventListener('click', e => {
    if (outsidePress && e.target === dialog && outside(e)) dialog.close();
    outsidePress = false;
  });
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('full-bio-open');
    opener.focus({preventScroll:true});
  });
})();
