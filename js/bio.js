// Bio V8.3.12: HTML image order determines playback order.
const HOLD_MS = 8000;
const FADE_MS = 1500;
const slides = [...document.querySelectorAll('.bio-slide')];
const toggle = document.querySelector('.bio-motion');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0, timer, paused = reduced.matches;
function schedule(delay = HOLD_MS) {
  clearTimeout(timer);
  if (paused || document.hidden || slides.length < 2) return;
  timer = setTimeout(async () => {
    const next = (current + 1) % slides.length;
    try { await slides[next].decode(); } catch { schedule(); return; }
    if (paused || document.hidden) return;
    const previous = current;
    slides[previous].style.zIndex = '1';
    slides[next].style.zIndex = '2';
    slides[next].classList.add('is-active');
    current = next;
    setTimeout(() => { slides[previous].classList.remove('is-active'); slides[previous].style.zIndex = '0'; }, reduced.matches ? 0 : FADE_MS);
    schedule(HOLD_MS + (reduced.matches ? 0 : FADE_MS));
  }, delay);
}
function sync() {
  toggle.setAttribute('aria-pressed', String(paused));
  toggle.textContent = paused ? 'Resume background slideshow' : 'Pause background slideshow';
  schedule();
}
toggle.addEventListener('click', () => { paused = !paused; sync(); });
reduced.addEventListener('change', () => { paused = reduced.matches; sync(); });
document.addEventListener('visibilitychange', () => schedule());
sync();
