'use strict';
(() => {
 const curtain=document.querySelector('.curtain');
 const panel=document.querySelector('#primary-panel');
 const handle=document.querySelector('.curtain-handle');
 const mobile=matchMedia('(hover:none), (pointer:coarse)').matches || (navigator.maxTouchPoints>0 && (matchMedia('(max-width: 1024px)').matches || /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)));
 const desktop={matches:!mobile};
 document.body.classList.toggle('is-touch',mobile);
 let timer;
 function setOpen(open){clearTimeout(timer);curtain.classList.toggle('is-closed',!open);handle.setAttribute('aria-expanded',String(open));panel.inert=!open;}
 function scheduleClose(){clearTimeout(timer);timer=setTimeout(()=>{if(!curtain.matches(':hover')&&!curtain.contains(document.activeElement))setOpen(false);},2000);}
 curtain.addEventListener('pointerenter',e=>{if(desktop.matches&&e.pointerType!=='touch')setOpen(true);});
 curtain.addEventListener('pointerleave',e=>{if(desktop.matches&&e.pointerType!=='touch')scheduleClose();});
 let mobileTouch=false, start=null, suppressClickUntil=0;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 function mobileClose(delay){clearTimeout(timer);timer=setTimeout(function close(){if(mobileTouch){timer=setTimeout(close,150);return;}if(panel.contains(document.activeElement))document.activeElement.blur();setOpen(false);},delay);}
 function revealMobile(){setOpen(true);mobileClose(2000+(motion.matches?0:400));}
 handle.addEventListener('click',()=>{if(desktop.matches){setOpen(curtain.classList.contains('is-closed'));return;}if(Date.now()<suppressClickUntil)return;if(curtain.classList.contains('is-closed'))revealMobile();else setOpen(false);});
 // Native touch events also work on mobile browsers with incomplete Pointer Events support.
 const navigation=document.querySelector('.science-navigation');
 navigation.addEventListener('touchstart',e=>{
   if(!mobile||e.touches.length!==1)return;
   const t=e.touches[0];
   if(curtain.classList.contains('is-closed')){start={id:t.identifier,x:t.clientX,y:t.clientY};}
   mobileTouch=true;
 },{passive:true});
 navigation.addEventListener('click',e=>{if(mobile&&Date.now()<suppressClickUntil){e.preventDefault();e.stopImmediatePropagation();}},{capture:true});
 navigation.addEventListener('touchmove',e=>{
   if(!start)return;
   const t=Array.from(e.touches).find(t=>t.identifier===start.id);if(!t)return;
   const dy=t.clientY-start.y,dx=t.clientX-start.x;
   if(dy>Math.abs(dx)&&dy>5&&e.cancelable)e.preventDefault();
   if(dy>=24&&dy>Math.abs(dx)){start=null;suppressClickUntil=Date.now()+800;revealMobile();}
 },{passive:false});
 function releaseTouch(e){if(!e.touches.length){mobileTouch=false;start=null;if(suppressClickUntil>Date.now())suppressClickUntil=Date.now()+500;}}
 window.addEventListener('touchend',releaseTouch,{passive:true});window.addEventListener('touchcancel',releaseTouch,{passive:true});
 curtain.addEventListener('focusout',()=>{if(desktop.matches)scheduleClose();});
 curtain.addEventListener('keydown',e=>{if(e.key==='Escape'){handle.focus();setOpen(false);}});
 // Show navigation initially for orientation, then retract when not in use.
 if(desktop.matches)timer=setTimeout(()=>{if(!curtain.matches(':hover')&&!curtain.contains(document.activeElement))setOpen(false);},2000);
 else mobileClose(2000);
 // Detail pages use ordinary links back to the Science section.
 if (!document.querySelector('#research.science-section')) return;
 const tabs=[...document.querySelectorAll('.science-tabs a')];
 const sections=[...document.querySelectorAll('.science-section')];
 function select(){let id=location.hash.slice(1);if(!sections.some(s=>s.id===id))id='research';sections.forEach(s=>s.hidden=s.id!==id);tabs.forEach(a=>{if(a.hash==='#'+id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}
 tabs.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();if(location.hash!==a.hash)history.pushState(null,'',a.hash);select();window.scrollTo(0,0);}));
 addEventListener('hashchange',select);addEventListener('popstate',select);select();
})();
