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
 let mobileTouch=false, start=null, suppressClickUntil=0;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 function mobileClose(delay){clearTimeout(timer);timer=setTimeout(function close(){if(mobileTouch){timer=setTimeout(close,150);return;}if(panel.contains(document.activeElement))document.activeElement.blur();setOpen(false);},delay);}
 function revealMobile(){setOpen(true);mobileClose(2000+(motion.matches?0:400));}
 handle.addEventListener('click',()=>{if(desktop.matches){setOpen(curtain.classList.contains('is-closed'));return;}if(Date.now()<suppressClickUntil)return;if(curtain.classList.contains('is-closed'))revealMobile();else setOpen(false);});
 handle.addEventListener('pointerdown',e=>{if(desktop.matches||e.pointerType!=='touch'||!curtain.classList.contains('is-closed'))return;start={id:e.pointerId,x:e.clientX,y:e.clientY};handle.setPointerCapture(e.pointerId);});
 handle.addEventListener('pointermove',e=>{if(!start||start.id!==e.pointerId)return;const dy=e.clientY-start.y,dx=e.clientX-start.x;if(dy>=24&&dy>Math.abs(dx)){start=null;suppressClickUntil=Date.now()+800;revealMobile();}});
 function endGesture(e){if(start&&start.id===e.pointerId)start=null;else if(e.pointerType==='touch'&&suppressClickUntil) suppressClickUntil=Date.now()+500;}
 handle.addEventListener('pointerup',endGesture);handle.addEventListener('pointercancel',endGesture);
 curtain.addEventListener('touchstart',()=>{if(!desktop.matches)mobileTouch=true;},{passive:true});
 function releaseTouch(e){if(!e.touches.length)mobileTouch=false;}
 window.addEventListener('touchend',releaseTouch,{passive:true});window.addEventListener('touchcancel',releaseTouch,{passive:true});
 curtain.addEventListener('focusout',()=>{if(desktop.matches)scheduleClose();});
 curtain.addEventListener('keydown',e=>{if(e.key==='Escape'){handle.focus();setOpen(false);}});
 // Show navigation initially for orientation, then retract when not in use.
 if(desktop.matches)timer=setTimeout(()=>{if(!curtain.matches(':hover')&&!curtain.contains(document.activeElement))setOpen(false);},1000);
 else mobileClose(1000);
 const tabs=[...document.querySelectorAll('.science-tabs a')];
 const sections=[...document.querySelectorAll('.science-section')];
 function select(){let id=location.hash.slice(1);if(!sections.some(s=>s.id===id))id='research';sections.forEach(s=>s.hidden=s.id!==id);tabs.forEach(a=>{if(a.hash==='#'+id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}
 tabs.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();if(location.hash!==a.hash)history.pushState(null,'',a.hash);select();window.scrollTo(0,0);}));
 addEventListener('hashchange',select);addEventListener('popstate',select);select();
})();
