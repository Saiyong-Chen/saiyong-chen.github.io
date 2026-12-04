'use strict';
(() => {
 const curtain=document.querySelector('.curtain');
 const panel=document.querySelector('#primary-panel');
 const handle=document.querySelector('.curtain-handle');
 const desktop=matchMedia('(hover:hover) and (pointer:fine)');
 let timer;
 function setOpen(open){clearTimeout(timer);curtain.classList.toggle('is-closed',!open);handle.setAttribute('aria-expanded',String(open));panel.inert=!open;}
 function scheduleClose(){clearTimeout(timer);timer=setTimeout(()=>{if(!curtain.matches(':hover')&&!curtain.contains(document.activeElement))setOpen(false);},200);}
 curtain.addEventListener('pointerenter',e=>{if(desktop.matches&&e.pointerType!=='touch')setOpen(true);});
 curtain.addEventListener('pointerleave',e=>{if(desktop.matches&&e.pointerType!=='touch')scheduleClose();});
 handle.addEventListener('click',()=>setOpen(curtain.classList.contains('is-closed')));
 curtain.addEventListener('focusout',()=>{if(desktop.matches)scheduleClose();});
 curtain.addEventListener('keydown',e=>{if(e.key==='Escape'){handle.focus();setOpen(false);}});
 // Show navigation initially for orientation, then retract when not in use.
 if(desktop.matches)timer=setTimeout(()=>{if(!curtain.matches(':hover')&&!curtain.contains(document.activeElement))setOpen(false);},1000);
 const tabs=[...document.querySelectorAll('.science-tabs a')];
 const sections=[...document.querySelectorAll('.science-section')];
 function select(){let id=location.hash.slice(1);if(!sections.some(s=>s.id===id))id='research';sections.forEach(s=>s.hidden=s.id!==id);tabs.forEach(a=>{if(a.hash==='#'+id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}
 tabs.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();if(location.hash!==a.hash)history.pushState(null,'',a.hash);select();window.scrollTo(0,0);}));
 addEventListener('hashchange',select);addEventListener('popstate',select);select();
})();
