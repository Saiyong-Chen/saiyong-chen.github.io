// Bio V8.3.12: HTML image order determines playback order.
const HOLD_MS = 8000;
const FADE_MS = 1500;
// V8.4.11 — Exclude the Qinghai photo before initializing the slideshow.
document.querySelectorAll('.bio-backgrounds .bio-slide[src$="/03_Qinghai_Lake_Background.webp"]').forEach(image => image.remove());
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

// Video Bio: additive, bilingual player; no HTML changes required.
(() => {
  const links = document.querySelector('.bio-links');
  const cv = links?.querySelector('.bio-cv-pending');
  if (!links || !cv || document.getElementById('open-video-bio')) return;
  const style = document.createElement('style');
  style.id = 'video-bio-styles';
  style.textContent = `.video-bio-zh, html[lang^="zh"] .video-bio-en { display:none; }
html[lang^="zh"] .video-bio-zh { display:inline; }
#video-bio-dialog { box-sizing:border-box; width:min(80vw,1000px); max-width:none; max-height:90vh; max-height:90dvh; margin:auto; padding:0; border:1px solid rgba(226,236,242,.26); border-radius:18px; background:rgba(132,146,156,.96); color:#18232b; font:16px/1.5 Helvetica,Arial,sans-serif; overflow:auto; box-shadow:0 24px 72px rgba(6,12,18,.44); }
#video-bio-dialog::backdrop { background:rgba(6,10,14,.62); backdrop-filter:blur(5px); }
#video-bio-dialog .video-bio-header { display:flex; align-items:center; justify-content:space-between; gap:16px; padding:18px 26px; border-bottom:1px solid rgba(235,241,245,.22); }
#video-bio-title { margin:0; font-size:18px; font-weight:600; color:#162129; text-transform:none; }
#close-video-bio { appearance:none; width:36px; height:36px; flex:none; display:grid; place-items:center; border:1px solid rgba(22,33,41,.16); border-radius:50%; padding:0; background:rgba(255,255,255,.16); color:#162129; font:26px/1 Helvetica,Arial,sans-serif; cursor:pointer; }
#close-video-bio:hover { background:rgba(255,255,255,.3); }
#close-video-bio:focus-visible { outline:1px solid currentColor; outline-offset:3px; }
#video-bio-dialog .video-bio-content { padding:18px 26px 26px; }
#video-bio-player { display:block; width:100%; aspect-ratio:16/9; max-height:calc(90vh - 128px); max-height:calc(90dvh - 128px); background:#0b1015; border-radius:8px; object-fit:contain; }
#video-bio-status { margin:12px 0 0; text-align:center; }
html.video-bio-open { overflow:hidden; }
@media(max-width:760px) { #video-bio-dialog { width:94vw; border-radius:16px; } #video-bio-dialog .video-bio-header { padding:14px 16px; } #video-bio-dialog .video-bio-content { padding:12px 12px 16px; } }
#video-bio-status[hidden] { display:none !important; }
`;
  document.head.append(style);
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'bio-full-link';
  button.id = 'open-video-bio';
  button.setAttribute('aria-haspopup', 'dialog');
  button.setAttribute('aria-controls', 'video-bio-dialog');
  button.innerHTML = '<span class="video-bio-en" lang="en">Video Bio</span><span class="video-bio-zh" lang="zh-CN">视频介绍</span>';
  links.insertBefore(button, cv);
  const modal = document.createElement('dialog');
  modal.id = 'video-bio-dialog';
  modal.setAttribute('aria-labelledby', 'video-bio-title');
  modal.innerHTML = `
    <header class="video-bio-header">
      <h2 id="video-bio-title"><span class="video-bio-en" lang="en">Video Bio</span><span class="video-bio-zh" lang="zh-CN">视频介绍</span></h2>
      <button id="close-video-bio" type="button" aria-label="Close video biography" autofocus>×</button>
    </header>
    <div class="video-bio-content">
      <video id="video-bio-player" data-src="videos/bio/video-bio.mp4" controls playsinline preload="none" aria-labelledby="video-bio-title"></video>
      <p id="video-bio-status" role="status" hidden><span class="video-bio-en" lang="en">Video unavailable. Please check back later.</span><span class="video-bio-zh" lang="zh-CN">视频暂时无法播放，敬请期待。</span></p>
    </div>`;
  document.body.append(modal);
})();

(() => {
  const dialog = document.getElementById('video-bio-dialog');
  const opener = document.getElementById('open-video-bio');
  const closer = document.getElementById('close-video-bio');
  const video = document.getElementById('video-bio-player');
  const status = document.getElementById('video-bio-status');
  if (!dialog || !opener || !closer || !video || !status) return;
  let outsidePress = false;
  const outside = e => { const r = dialog.getBoundingClientRect(); return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom; };
  opener.addEventListener('click', () => {
    if (dialog.open) return;
    status.hidden = true;
    closer.setAttribute('aria-label', document.documentElement.lang.startsWith('zh') ? '关闭视频介绍' : 'Close video biography');
    dialog.showModal();
    document.documentElement.classList.add('video-bio-open');
    if (!video.hasAttribute('src') || video.error) { video.src = video.dataset.src; video.load(); }
  });
  video.addEventListener('error', () => { status.hidden = false; });
  video.addEventListener('loadeddata', () => { status.hidden = true; });
  closer.addEventListener('click', () => dialog.close());
  dialog.addEventListener('pointerdown', e => { outsidePress = e.target === dialog && outside(e); });
  dialog.addEventListener('click', e => { if (outsidePress && e.target === dialog && outside(e)) dialog.close(); outsidePress = false; });
  dialog.addEventListener('close', () => { video.pause(); document.documentElement.classList.remove('video-bio-open'); opener.focus({preventScroll:true}); });
})();

// Curriculum Vitae: preserve the existing bilingual hook and open a PDF in a modal.
(() => {
  const original = document.querySelector('.bio-links .bio-cv-pending');
  if (!original || document.getElementById('cv-dialog')) return;
  const pdfURL = 'documents/bio/curriculum-vitae.pdf';
  const style = document.createElement('style');
  style.id = 'cv-dialog-styles';
  style.textContent = `
.cv-zh, html[lang^="zh"] .cv-en { display:none; }
html[lang^="zh"] .cv-zh { display:inline; }
/* Match the other Bio links in both states; override the old pending-CV opacity. */
.bio-short-page .bio-links button#open-cv {
  opacity:1;
  color:inherit;
  border-bottom-color:currentColor;
}
.bio-short-page .bio-links button#open-cv:hover {
  opacity:1;
  color:#fff;
  border-bottom-color:currentColor;
}
#cv-dialog { box-sizing:border-box; width:min(82vw,1100px); max-width:none; height:90vh; height:90dvh; max-height:90vh; max-height:90dvh; margin:auto; padding:0; border:1px solid rgba(226,236,242,.26); border-radius:18px; background:rgba(132,146,156,.96); color:#18232b; font:16px/1.5 Helvetica,Arial,sans-serif; overflow:hidden; box-shadow:0 24px 72px rgba(6,12,18,.44); }
#cv-dialog[open] { display:flex; flex-direction:column; }
#cv-dialog::backdrop { background:rgba(6,10,14,.62); backdrop-filter:blur(5px); }
#cv-dialog .cv-header { flex:none; display:flex; align-items:center; justify-content:space-between; gap:12px; padding:14px 24px; border-bottom:1px solid rgba(235,241,245,.22); flex-wrap:wrap; }
#cv-title { margin:0; color:#162129; font-size:18px; font-weight:600; text-transform:none; }
#cv-dialog .cv-actions { display:flex; align-items:center; flex-wrap:wrap; gap:14px; margin-left:auto; }
#cv-dialog .cv-actions a { color:#162129; font:inherit; font-size:14px; text-decoration:underline; text-underline-offset:3px; }
#cv-dialog .cv-actions a:hover { color:#fff; }
#close-cv { appearance:none; width:36px; height:36px; flex:none; display:grid; place-items:center; padding:0; border:1px solid rgba(22,33,41,.16); border-radius:50%; background:rgba(255,255,255,.16); color:#162129; font:26px/1 Helvetica,Arial,sans-serif; cursor:pointer; }
#close-cv:hover { background:rgba(255,255,255,.3); }
#cv-dialog :focus-visible { outline:2px solid #162129; outline-offset:3px; }
#cv-dialog .cv-content { flex:1 1 auto; min-height:0; display:flex; flex-direction:column; gap:8px; padding:12px 18px 18px; }
#cv-frame { display:block; width:100%; flex:1 1 auto; min-height:0; border:0; border-radius:6px; background:#fff; }
#cv-note, #cv-status { margin:0; font-size:13px; text-align:center; }
#cv-status[hidden], #cv-frame[hidden] { display:none !important; }
html.cv-open { overflow:hidden; }
@media(max-width:760px) { #cv-dialog { width:94vw; height:94vh; height:94dvh; max-height:94vh; max-height:94dvh; border-radius:16px; } #cv-dialog .cv-header { padding:12px; } #cv-dialog .cv-actions { gap:10px; } #cv-dialog .cv-content { padding:8px; } }
`;
  document.head.append(style);
  const opener = document.createElement('button');
  opener.type = 'button';
  // Keep .bio-cv-pending because the existing language switch uses it.
  opener.className = 'bio-full-link bio-cv-pending';
  opener.id = 'open-cv';
  opener.textContent = original.textContent;
  opener.setAttribute('aria-haspopup', 'dialog');
  opener.setAttribute('aria-controls', 'cv-dialog');
  original.replaceWith(opener);
  const dialog = document.createElement('dialog');
  dialog.id = 'cv-dialog';
  dialog.setAttribute('aria-labelledby','cv-title');
  dialog.innerHTML = `
    <header class="cv-header">
      <h2 id="cv-title"><span class="cv-en" lang="en">Curriculum Vitae</span><span class="cv-zh" lang="zh-CN">个人简历</span></h2>
      <div class="cv-actions">
        <a href="${pdfURL}" target="_blank" rel="noopener noreferrer"><span class="cv-en" lang="en">Open PDF</span><span class="cv-zh" lang="zh-CN">打开 PDF</span></a>
        <a href="${pdfURL}" download="curriculum-vitae.pdf"><span class="cv-en" lang="en">Download</span><span class="cv-zh" lang="zh-CN">下载</span></a>
        <button id="close-cv" type="button" aria-label="Close curriculum vitae" autofocus>×</button>
      </div>
    </header>
    <div class="cv-content">
      <iframe id="cv-frame" title="Curriculum Vitae PDF" src="about:blank"></iframe>
      <p id="cv-status" role="status" hidden><span class="cv-en" lang="en">The PDF is not available yet.</span><span class="cv-zh" lang="zh-CN">个人简历 PDF 暂未上传。</span></p>
      <p id="cv-note"><span class="cv-en" lang="en">If the preview does not display correctly, use Open PDF above.</span><span class="cv-zh" lang="zh-CN">如果预览显示异常，请点击上方的「打开 PDF」。</span></p>
    </div>`;
  document.body.append(dialog);
  const closer = dialog.querySelector('#close-cv');
  const frame = dialog.querySelector('#cv-frame');
  const status = dialog.querySelector('#cv-status');
  // The previous language switch also sets the old 'CV not yet available' title.
  const syncLanguage = () => {
    const zh = document.documentElement.lang.startsWith('zh');
    const title = zh ? '查看个人简历' : 'View curriculum vitae';
    if (opener.title !== title) opener.title = title;
    closer.setAttribute('aria-label', zh ? '关闭个人简历' : 'Close curriculum vitae');
    frame.title = zh ? '个人简历 PDF' : 'Curriculum Vitae PDF';
  };
  syncLanguage();
  new MutationObserver(syncLanguage).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  new MutationObserver(syncLanguage).observe(opener, {attributes:true, attributeFilter:['title']});
  let outsidePress = false;
  let requestId = 0;
  const outside = e => { const r = dialog.getBoundingClientRect(); return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom; };
  opener.addEventListener('click', async () => {
    if (dialog.open) return;
    const id = ++requestId;
    syncLanguage();
    status.hidden = true;
    frame.hidden = false;
    dialog.showModal();
    document.documentElement.classList.add('cv-open');
    // Local file:// previews cannot reliably use fetch; load the PDF directly there.
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      try {
        const response = await fetch(pdfURL, {method:'HEAD'});
        if (id !== requestId || !dialog.open) return;
        if (response.status === 404 || response.status === 410) { frame.hidden = true; status.hidden = false; return; }
      } catch (_) { /* Fall back to the native PDF viewer. */ }
    }
    if (id === requestId && dialog.open) frame.src = pdfURL;
  });
  closer.addEventListener('click', () => dialog.close());
  dialog.addEventListener('pointerdown', e => { outsidePress = e.target === dialog && outside(e); });
  dialog.addEventListener('click', e => { if (outsidePress && e.target === dialog && outside(e)) dialog.close(); outsidePress = false; });
  dialog.addEventListener('close', () => {
    ++requestId;
    frame.src = 'about:blank';
    document.documentElement.classList.remove('cv-open');
    opener.focus({preventScroll:true});
  });
})();
