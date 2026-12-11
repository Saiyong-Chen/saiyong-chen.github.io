'use strict';
// V8.4.7 — Discoverable curtain navigation; preserve the shared page controller.
(() => {
 const curtain=document.querySelector('.curtain');
 const panel=document.querySelector('#primary-panel');
 const handle=document.querySelector('.curtain-handle');
 const navigation=document.querySelector('.science-navigation');
 if(!curtain||!panel||!handle||!navigation)return;
 const mobile=matchMedia('(hover:none), (pointer:coarse)').matches || (navigator.maxTouchPoints>0 && (matchMedia('(max-width: 1024px)').matches || /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)));
 document.body.classList.toggle('is-touch',mobile);
 const style=document.createElement('style');
 style.id='curtain-navigation-v8-4-7';
 style.textContent=`
body.science-page { --science-edge:28px; }
body.bio-page { --bio-edge:28px; }
.science-navigation .curtain .curtain-handle {
  box-sizing:border-box; display:flex; align-items:center; justify-content:center;
  gap:5px; width:100%; height:28px; padding:0; border:0;
  background:#fff; color:#657780; font:400 12px/1 Helvetica,Arial,sans-serif;
  cursor:pointer; position:relative;
}
.science-navigation .curtain .curtain-handle .curtain-menu-label {
  display:none; width:auto; height:auto; background:none; border-radius:0; opacity:1;
}
.science-navigation .curtain.is-closed .curtain-handle .curtain-menu-label {display:inline;}
.science-navigation .curtain .curtain-handle .curtain-menu-arrow {display:block; width:12px; height:12px; flex:none; transform:rotate(180deg);}
.science-navigation .curtain.is-closed .curtain-handle .curtain-menu-arrow {transform:none;}
.science-navigation .curtain .curtain-handle:hover {color:#354b56;}
.science-navigation .curtain .curtain-handle:focus-visible {outline:2px solid #b76b43; outline-offset:-2px;}
.science-navigation .curtain .curtain-handle::after {display:none;}
body.science-page.is-touch {--science-edge:44px;}
body.bio-page.is-touch {--bio-edge:44px;}
body.is-touch .science-navigation .curtain .curtain-handle {height:44px;touch-action:none;}
`;
 document.head.append(style);
 handle.innerHTML='<span class="curtain-menu-label" aria-hidden="true">Menu</span><svg class="curtain-menu-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m3 6 5 5 5-5"/></svg>';
 let initial=true, pinned=false, blockedHover=false;
 let initialTimer, closeTimer, hoverTimer;
 let mobileTouch=false, start=null, suppressClickUntil=0;
 const isOpen=()=>!curtain.classList.contains('is-closed');
 function setOpen(open){
   clearTimeout(closeTimer); clearTimeout(hoverTimer);
   curtain.classList.toggle('is-closed',!open);
   handle.setAttribute('aria-expanded',String(open));
   handle.setAttribute('aria-label',open?'Close main menu':'Open main menu');
   panel.inert=!open;
 }
 function endInitial(){initial=false;clearTimeout(initialTimer);}
 function openPinned(){endInitial();pinned=true;blockedHover=false;setOpen(true);}
 function closeExplicitly(){endInitial();pinned=false;blockedHover=!mobile;setOpen(false);}
 function scheduleClose(){
   clearTimeout(closeTimer);
   if(initial||pinned||mobile)return;
   closeTimer=setTimeout(()=>{if(!curtain.matches(':hover')&&!curtain.contains(document.activeElement))setOpen(false);},800);
 }
 curtain.addEventListener('pointerenter',e=>{
   if(mobile||e.pointerType==='touch'||blockedHover)return;
   clearTimeout(closeTimer);
   if(!isOpen())hoverTimer=setTimeout(()=>{if(!blockedHover&&curtain.matches(':hover'))setOpen(true);},180);
 });
 curtain.addEventListener('pointerleave',e=>{
   if(mobile||e.pointerType==='touch')return;
   blockedHover=false;clearTimeout(hoverTimer);scheduleClose();
 });
 handle.addEventListener('click',()=>{
   if(mobile&&Date.now()<suppressClickUntil)return;
   if(isOpen())closeExplicitly();else openPinned();
 });
 // A downward gesture on the visible navigation reveals the menu and leaves it open.
 navigation.addEventListener('touchstart',e=>{
   if(!mobile||e.touches.length!==1)return;
   suppressClickUntil=0;
   const t=e.touches[0];
   start=isOpen()?null:{id:t.identifier,x:t.clientX,y:t.clientY};
   mobileTouch=true;
 },{passive:true});
 navigation.addEventListener('click',e=>{
   if(mobile&&Date.now()<suppressClickUntil){e.preventDefault();e.stopImmediatePropagation();}
 },{capture:true});
 navigation.addEventListener('touchmove',e=>{
   if(!start)return;
   const t=Array.from(e.touches).find(t=>t.identifier===start.id);if(!t)return;
   const dy=t.clientY-start.y,dx=t.clientX-start.x;
   if(dy>Math.abs(dx)&&dy>5&&e.cancelable)e.preventDefault();
   if(dy>=24&&dy>Math.abs(dx)){start=null;suppressClickUntil=Date.now()+800;openPinned();}
 },{passive:false});
 function releaseTouch(e){if(!e.touches.length){mobileTouch=false;start=null;if(suppressClickUntil>Date.now())suppressClickUntil=Date.now()+500;}}
 window.addEventListener('touchend',releaseTouch,{passive:true});
 window.addEventListener('touchcancel',releaseTouch,{passive:true});
 curtain.addEventListener('focusout',()=>{if(!mobile)scheduleClose();});
 curtain.addEventListener('keydown',e=>{if(e.key==='Escape'&&isOpen()){e.preventDefault();handle.focus();closeExplicitly();}});
 // Five seconds for orientation; manual opening is not subject to a timer.
 setOpen(isOpen());
 function finishInitial(){
   if(!initial)return;
   if(mobile&&mobileTouch){initialTimer=setTimeout(finishInitial,150);return;}
   endInitial();
   if(!pinned&&!curtain.contains(document.activeElement)&&(mobile||!curtain.matches(':hover')))setOpen(false);
 }
 initialTimer=setTimeout(finishInitial,5000);
 // Detail pages use ordinary links back to the Science section.
 if (!document.querySelector('#research.science-section')) return;
 const tabs=[...document.querySelectorAll('.science-tabs a')];
 const sections=[...document.querySelectorAll('.science-section')];
 function select(){let id=location.hash.slice(1);if(!sections.some(s=>s.id===id))id='research';sections.forEach(s=>s.hidden=s.id!==id);tabs.forEach(a=>{if(a.hash==='#'+id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}
 tabs.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();if(location.hash!==a.hash)history.pushState(null,'',a.hash);select();window.scrollTo(0,0);}));
 addEventListener('hashchange',select);addEventListener('popstate',select);select();
})();

// V8.3.13 — enhance existing Research markup without replacing user-authored text or SVGs.
(() => {
 const topics=[
  {color:'#ef856e',level:'01 / SOCIAL EMOTIONS',title:'Love & Hatred',paths:['love-hatred.html','hatred.html']},
  {color:'#50bfa0',level:'02 / SOCIAL BEHAVIOR',title:'Neural Mechanisms of Social Buffering of Fear',paths:['social-buffering-of-fear.html']},
  {color:'#ec4899',level:'03 / NEURAL CIRCUITS',title:'Functional Architecture of Reciprocal mPFC–BLA Circuits',paths:['reciprocal-mpfc-bla.html']},
  {color:'#7799ef',level:'04 / SYNAPTIC PLASTICITY',title:'Multicolor Optical Interrogation and Modulation of Neural Circuits',paths:['synaptic-plasticity.html']}
 ];
 const filename=url=>new URL(url,location.href).pathname.split('/').pop();
 const modeURL=(href,mode)=>{const u=new URL(href,location.href);u.searchParams.set('view',mode);return u.href;};
 const modes=[['overview','Overview'],['scientific','Scientific Details']];
 const svg=(mode)=>mode==='overview'
  ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="3.2"/><path d="M7.5 9h9M7.5 15h9"/></svg>'
  : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10.9 5.1 6.2 13M13.1 5.1 17.8 13M7.7 15h8.6M2 21h7.8M14.2 21H22"/><circle cx="12" cy="3.5" r="2"/><circle cx="5.7" cy="15" r="2"/><circle cx="18.3" cy="15" r="2"/><circle cx="12" cy="21" r="2.2"/></svg>';
 document.querySelectorAll('#research .research-topic').forEach((topic,i)=>{
  const old=topic.querySelector('a.research-card[href]');
  if(!old)return;
  const image=old.querySelector('.research-illustration');
  const academic=old.querySelector('.research-academic');
  if(!image||!academic)return;
  const href=old.getAttribute('href');
  const info=topics.find(t=>t.paths.includes(filename(href)))||topics[i];
  if(info)topic.style.setProperty('--research-accent',info.color);
  const name=academic.querySelector('span')?.textContent.trim()||academic.textContent.trim();
  const card=document.createElement('div');card.className=old.className+' research-audience-card';
  // Move rather than clone all existing content, retaining user changes.
  while(old.firstChild)card.append(old.firstChild);
  old.replaceWith(card);
  const imageLink=document.createElement('a');imageLink.className='research-image-link';imageLink.href=modeURL(href,'overview');imageLink.setAttribute('aria-label','Overview: '+name);
  image.replaceWith(imageLink);imageLink.append(image);
  const label=document.createElement('span');label.className='research-academic-name';label.textContent=name;
  const links=document.createElement('span');links.className='research-audience-links';
  modes.forEach(([mode,title])=>{const a=document.createElement('a');a.className='research-audience-link';a.href=modeURL(href,mode);a.setAttribute('aria-label',title+': '+name);a.innerHTML=svg(mode);const tip=document.createElement('span');tip.className='research-audience-label';tip.setAttribute('aria-hidden','true');tip.textContent=title;a.append(tip);links.append(a);});
  academic.replaceChildren(label,links);
 });
 // V8.3.17 — leave unfinished research pages as authored placeholders.
 // Only explicitly authored audience panels receive the view switch behavior.
 const detail=document.querySelector('.research-detail');if(!detail)return;
 const info=topics.find(t=>t.paths.includes(filename(location.href)));if(!info)return;
 detail.style.setProperty('--research-accent',info.color);
 const panels=[...detail.querySelectorAll('[data-research-view]')];
 if(!panels.length)return;
 const links=[...detail.querySelectorAll('[data-view-link]')];
 function select(){const mode=new URL(location.href).searchParams.get('view')==='scientific'?'scientific':'overview';
 const heading=detail.querySelector('.research-audience-header h1[data-title-overview][data-title-scientific]');
 if(heading){const title=mode==='scientific'?heading.dataset.titleScientific:heading.dataset.titleOverview;heading.textContent=title;document.title=title+' | Saiyong Chen';}
 panels.forEach(p=>p.hidden=p.dataset.researchView!==mode);links.forEach(a=>{a.href=modeURL(location.href,a.dataset.viewLink);if(a.dataset.viewLink===mode)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}
 links.forEach(a=>a.addEventListener('click',e=>{if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();if(a.href!==location.href)history.pushState(null,'',a.href);select();}));
 window.addEventListener('popstate',select);select();
})();

// V8.4.4 — SBF Overview: opening copy, first caption, justified body text.
// Scoped to Overview only. Scientific Details, Figure 4 and all other pages are untouched.
(() => {
 const overview=document.querySelector('.sbf-detail .sbf-overview[data-research-view="overview"]');
 if(!overview)return;
 const copy=overview.querySelector('[aria-labelledby="sbf-overview-1"] .research-view-copy');
 const paragraphs=copy?.querySelectorAll('p');
 if(paragraphs?.length===2){
  paragraphs[0].textContent='Imagine walking alone through a dark, unfamiliar place. A sudden noise may make you freeze or cause your heart rate to increase. Now imagine walking through the same place with someone you trust. Nothing about your surroundings has changed, yet you may feel much safer.';
  paragraphs[1].textContent='The presence of a social companion can reduce our fear, even when the potential threat remains unchanged. This phenomenon is known as the social buffering of fear (SBF). Interestingly, this phenomenon is not unique to humans. Similar effects have also been observed in rats, providing an opportunity to explore the neural mechanisms underlying this companionship-induced reduction in fear.';
 }
 const caption=overview.querySelector('#sbf-overview-fig-1 figcaption');
 if(caption)caption.textContent='Social companionship can immediately reduce fear.';
 const style=document.createElement('style');
 style.id='sbf-overview-v8-4-4';
 style.textContent=`
.sbf-detail .sbf-overview .research-view-copy p {
  text-align:justify;
  text-align-last:left;
  hyphens:auto;
}
.sbf-detail .sbf-overview #sbf-overview-fig-1 figcaption {
  text-align:center;
}
@media(max-width:760px) {
  .sbf-detail .sbf-overview .research-view-copy p {
    text-align:left;
    hyphens:manual;
  }
}`;
 document.head.append(style);
})();


// V8.4.5 — SBF Overview: retention narrative and centered second caption.
(() => {
 const overview=document.querySelector('.sbf-detail .sbf-overview[data-research-view="overview"]');
 if(!overview)return;
 const copy=overview.querySelector('[aria-labelledby="sbf-overview-2"] .research-view-copy');
 if(copy){
  const heading=copy.querySelector('#sbf-overview-2');
  const paragraphs=copy.querySelectorAll('p');
  if(heading)heading.textContent='Can the fear-reducing effect persist?';
  if(paragraphs.length===2||paragraphs.length===3){
   paragraphs[0].textContent='Interestingly, our laboratory discovered that the fear-reducing effect of social companionship is not limited to the moment of social interaction. In rats, it can last until the following day, even when they face the same situation alone.';
   paragraphs[1].textContent='In our experiments, rats first learn to associate a sound with an unpleasant experience on the first day. When exposed to the same sound the next day, rats accompanied by another rat show less fear than those accompanied by a dummy rat. More remarkably, when exposed to the sound alone on the third day, rats that previously experienced social companionship still exhibit reduced freezing, a common behavioral sign of fear, indicating that the fear-reducing effect persists. This raises an intriguing question: could the experience of facing fear with a companion lead to the formation of a long-lasting safety memory?';
   if(paragraphs.length===3)paragraphs[2].remove();
  }
 }
 const caption=overview.querySelector('#sbf-overview-fig-2 figcaption');
 if(caption)caption.textContent='Rats show reduced fear in the presence of a social companion on the day after fear learning. This fear-reducing effect can persist for at least 24 hours.';
 const style=document.createElement('style');
 style.id='sbf-overview-v8-4-5';
 style.textContent=`
.sbf-detail .sbf-overview #sbf-overview-fig-2 figcaption {
  text-align:center;
}`;
 document.head.append(style);
})();


// V8.4.6 — Center the third and fourth SBF Overview figure captions only.
(() => {
 const overview=document.querySelector('.sbf-detail .sbf-overview[data-research-view="overview"]');
 if(!overview)return;
 const style=document.createElement('style');
 style.id='sbf-overview-v8-4-6';
 style.textContent=`
.sbf-detail .sbf-overview #sbf-overview-fig-3 figcaption,
.sbf-detail .sbf-overview #sbf-overview-fig-4 figcaption {
  text-align:center;
}`;
 document.head.append(style);
})();
