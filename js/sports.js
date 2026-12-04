'use strict';
(()=>{
const $=id=>document.getElementById(id);
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
const tabs=[...document.querySelectorAll('.sports-tabs button')];
const parts=[...document.querySelectorAll('body > header,body > main,body > footer')];
const carousels=[];
let selected='hiking',viewing=false,returning=false,frames=[],lastFrame=null,runLoaded=false;
const stops=[];
function stopPreviews(){stops.forEach(fn=>fn());}
function activate(name){selected=name;stopPreviews();tabs.forEach(t=>{const yes=t.id==='sport-'+name;t.setAttribute('aria-selected',String(yes));t.tabIndex=yes?0:-1;$(t.getAttribute('aria-controls')).hidden=!yes;});if(name==='running'&&!runLoaded)loadRuns();}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>{activate(t.id.slice(6));history.replaceState(null,'','#'+selected);});t.addEventListener('keydown',e=>{let j;if(e.key==='ArrowRight')j=(i+1)%3;else if(e.key==='ArrowLeft')j=(i+2)%3;else if(e.key==='Home')j=0;else if(e.key==='End')j=2;else return;e.preventDefault();tabs[j].click();tabs[j].focus();});});
// Dedicated new-tab viewer. Overlay controls are scoped to the actual photo.
const viewer=el('main','photo-page-view');viewer.hidden=true;
const full=el('button','photo-page-image');full.type='button';full.setAttribute('aria-label','Return to Hiking');
const image=el('img'),video=el('video','photo-view-video');video.playsInline=true;video.preload='none';video.hidden=true;
const replay=el('button','photo-live-replay','◉ LIVE · Play with sound');replay.type='button';replay.hidden=true;
const prev=el('button','hike-view-arrow hike-view-prev','‹'),next=el('button','hike-view-arrow hike-view-next','›'),counter=el('span','hike-view-counter');
prev.type=next.type='button';prev.setAttribute('aria-label','Previous photo');next.setAttribute('aria-label','Next photo');counter.setAttribute('aria-live','polite');
const stage=el('div','hike-view-stage');
// SVG chevrons, with no filled button surface.
for(const [btn,path] of [[prev,'M15 4 L7 12 L15 20'],[next,'M9 4 L17 12 L9 20']]){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  const line=document.createElementNS(svg.namespaceURI,'path');line.setAttribute('d',path);svg.append(line);btn.replaceChildren(svg);
}
full.append(image,video);stage.append(full,replay,prev,next,counter);viewer.append(stage);document.body.append(viewer);
let idleTimer;
function hideControls(immediate=false){clearTimeout(idleTimer);stage.classList.toggle('controls-instant',immediate);stage.classList.remove('controls-visible');}
function revealControls(){if(!viewing)return;clearTimeout(idleTimer);stage.classList.remove('controls-instant');stage.classList.add('controls-visible');idleTimer=setTimeout(()=>hideControls(),1000);}
stage.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')revealControls();});
stage.addEventListener('pointermove',revealControls);
stage.addEventListener('pointerleave',()=>hideControls(true));
// Keyboard focus reveals the relevant control without relying on hover.
stage.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')&&e.target!==full)revealControls();});
// On touch screens, tapping the surrounding background reveals navigation.
viewer.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&!stage.contains(e.target))revealControls();});
let playId=0;
function stopVideo(){++playId;video.pause();video.hidden=true;image.hidden=false;video.removeAttribute('src');video.load();}
function playVideo(sound=false){if(!viewing||!lastFrame?.live)return;stopVideo();const id=playId;video.muted=!sound;video.src=lastFrame.live;video.play().then(()=>{if(id===playId&&viewing&&!video.paused){video.hidden=false;image.hidden=true;}}).catch(()=>{if(id===playId)stopVideo();});}
video.addEventListener('ended',stopVideo);replay.addEventListener('click',()=>playVideo(true));
function show(index){const frame=frames[index];if(!frame)return;const wasViewing=viewing;activate('hiking');stopVideo();lastFrame=frame;const count=frame.group.length;prev.hidden=next.hidden=count<2;counter.hidden=count<2;counter.textContent=`${frame.group.indexOf(index)+1}/${count}`;viewing=true;returning=false;parts.forEach(n=>n.hidden=true);image.src=frame.src;image.alt=frame.title;viewer.hidden=false;document.body.classList.add('viewing-photo');window.scrollTo({top:0,behavior:'instant'});replay.hidden=!frame.live;if(!wasViewing){hideControls(true);if(matchMedia('(hover: none)').matches)revealControls();}else if(stage.matches(':hover')||matchMedia('(hover: none)').matches)revealControls();else hideControls(true);if(frame.live&&!matchMedia('(prefers-reduced-motion: reduce)').matches)playVideo();}
function restore(y=0){hideControls(true);stopVideo();viewing=false;returning=false;viewer.hidden=true;document.body.classList.remove('viewing-photo');parts.forEach(n=>n.hidden=false);activate('hiking');lastFrame?.button.focus({preventScroll:true});window.scrollTo({top:y,behavior:'instant'});}
function open(index){const url=new URL(location.href);url.hash='hiking-image-'+(index+1);window.open(url.href,'_blank','noopener');}
function step(delta){if(!viewing||!lastFrame)return;const group=lastFrame.group;const i=group.indexOf(frames.indexOf(lastFrame));const index=group[(i+delta+group.length)%group.length];history.replaceState({hikeView:true,index},'','#hiking-image-'+(index+1));show(index);}
prev.addEventListener('click',()=>step(-1));next.addEventListener('click',()=>step(1));
function back(){if(!viewing||returning)return;returning=true;window.close();setTimeout(()=>{if(!window.closed){history.replaceState(null,'','#hiking');restore();}},100);}
full.addEventListener('click',back);document.addEventListener('keydown',e=>{if(!viewing)return;if(e.key==='Tab'){revealControls();return;}if(['Escape','Backspace'].includes(e.key)){e.preventDefault();back();}else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1);}});
history.scrollRestoration='manual';
window.addEventListener('popstate',e=>{if(e.state?.hikeView&&frames[e.state.index])show(e.state.index);else if(viewing||e.state?.hikeGallery)restore(e.state?.scrollY||0);else activate(['running','others'].includes(location.hash.slice(1))?location.hash.slice(1):'hiking');});
document.addEventListener('visibilitychange',()=>{if(document.hidden){hideControls(true);stopPreviews();stopVideo();}});
function cover(w){
  if(!w.source)return el('div','hike-no-cover','No cover photo');
  const shell=el('div','hike-carousel'),b=el('button','photo-image-button hike-cover');b.type='button';
  const im=el('img');im.loading='lazy';im.decoding='async';const v=el('video','photo-live-preview');v.muted=true;v.playsInline=true;v.preload='none';v.hidden=true;
  const mark=el('span','photo-live-mark','◉ LIVE');b.append(im,v,mark);shell.append(b);
  const sources=[{src:w.source,live:w.liveSource},...(Array.isArray(w.gallery)?w.gallery.map(x=>typeof x==='string'?{src:x}:x&&{src:x.source,live:x.liveSource}).filter(x=>x&&x.src):[])];
  const group=[];for(const f of sources)group.push(frames.push({...f,title:w.title,button:b,group})-1);
  let current=0,id=0,hover=false;const dots=[];
  function stop(){++id;v.pause();v.hidden=true;v.removeAttribute('src');v.load();}stops.push(stop);
  function display(i){stop();current=(i+sources.length)%sources.length;im.src=sources[current].src;im.alt=w.title;b.setAttribute('aria-label',`View ${w.title}, photo ${current+1} of ${sources.length} (new tab)`);mark.hidden=!sources[current].live;dots.forEach((d,j)=>d.setAttribute('aria-current',j===current?'true':'false'));}
  b.addEventListener('click',()=>open(group[current]));
  b.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse'||!sources[current].live||matchMedia('(prefers-reduced-motion: reduce)').matches)return;stopPreviews();const token=id;v.src=sources[current].live;v.play().then(()=>{if(token===id&&!v.paused)v.hidden=false;}).catch(()=>{if(token===id)stop();});});b.addEventListener('pointerleave',stop);v.addEventListener('ended',stop);
  if(sources.length>1){const nav=el('div','hike-dots');nav.setAttribute('aria-label','Choose preview photo');sources.forEach((_,i)=>{const d=el('button','hike-dot');d.type='button';d.setAttribute('aria-label',`Show photo ${i+1}`);d.addEventListener('click',()=>display(i));dots.push(d);nav.append(d);});shell.append(nav);shell.addEventListener('pointerenter',()=>hover=true);shell.addEventListener('pointerleave',()=>hover=false);carousels.push(()=>{if(!document.hidden&&!viewing&&selected==='hiking'&&!hover&&!shell.contains(document.activeElement)&&!matchMedia('(prefers-reduced-motion: reduce)').matches)display(current+1);});}
  display(0);return shell;
}
setInterval(()=>carousels.forEach(fn=>fn()),5000);
const hikes=[...(window.activities||[])].filter(w=>w.type==='hiking').sort((a,b)=>b.date.localeCompare(a.date));
for(const w of hikes){const row=el('article','hike-entry'),info=el('div','hike-info');info.append(el('h2','',w.title),el('p','hike-date',w.date.replaceAll('-','/')));if(w.location)info.append(el('p','hike-location',w.location));const stats=el('div','hike-stats');for(const [label,value,unit] of [['Distance',w.distance,' km'],['Elevation gain',w.elevationGain,' m'],['Duration',w.duration,''],['Max altitude',w.maxAltitude,' m']]){const d=el('div','hike-stat');d.append(el('span','',label),el('strong','',value==null?'—':typeof value==='number'?(label==='Distance'&&w.distanceEstimated?'~':'')+value.toLocaleString('en-US')+unit:value));stats.append(d);}info.append(stats);const photos=el('div','hike-photos');photos.append(cover(w));const trail=el('div','hike-trail');trail.id='hike-trail-'+$('panel-hiking').children.length;
const toggle=el('button','hike-trail-toggle','View trail →');toggle.type='button';toggle.setAttribute('aria-controls',trail.id);toggle.setAttribute('aria-expanded','false');
if(w.trail){const trailPhoto=cover({title:w.title+' — Trail',source:w.trail});trailPhoto.hidden=true;trail.append(trailPhoto);toggle.addEventListener('click',()=>{const expanded=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!expanded));trailPhoto.hidden=expanded;toggle.textContent=expanded?'View trail →':'Hide trail ←';});}else{toggle.disabled=true;toggle.title='Trail not available';}
info.append(toggle);row.append(photos,info,trail);$('panel-hiking').append(row);}
if(!hikes.length)$('panel-hiking').append(el('p','empty-arts','More to come…'));
let runs=[];
function chart(){const year=$('running-year').value,values=RunningData.monthly(runs,year),max=Math.max(1,...values),target=$('monthly-chart');target.replaceChildren();['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].forEach((m,i)=>{const c=el('div','month-column');c.tabIndex=0;c.setAttribute('aria-label',`${m}: ${values[i].toFixed(2)} km`);const space=el('div','month-bar-space'),bar=el('span','month-bar');bar.style.height=100*values[i]/max+'%';space.append(bar);c.append(space,el('span','month-name',m),el('span','month-tooltip',`${m}: ${values[i].toFixed(2)} km`));target.append(c);});}
function renderRuns(){const {distance,duration}=RunningData.stats(runs);$('total-distance').textContent=distance.toFixed(1);const t=$('total-time');t.replaceChildren(el('strong','',Math.floor(duration/3600)),document.createTextNode(' h '),el('strong','',Math.floor(duration%3600/60)),document.createTextNode(' min'));const current=String(new Date().getFullYear()),years=[...new Set([current,...runs.map(r=>r.date.slice(0,4))])].sort().reverse();$('running-year').replaceChildren(...years.map(y=>{const o=el('option','',y);o.value=y;return o;}));$('running-year').value=current;chart();const rows=$('running-rows');rows.replaceChildren();for(const r of RunningData.sorted(runs)){const tr=el('tr');[r.date.replaceAll('-','/'),RunningData.distanceText(r),RunningData.time(r.duration),RunningData.elevationText(r)].forEach(s=>tr.append(el('td','',s)));rows.append(tr);}$('running-status').textContent=!runs.length?'No running activities recorded yet.':runs.some(r=>r.distance===null)?'Distance totals and monthly chart exclude unknown distances. All activity times are included.':'';}
$('running-year').addEventListener('change',chart);
async function loadRuns(){runLoaded=true;$('running-status').textContent='Loading…';try{const response=await fetch('data/running.json',{cache:'no-store'});if(!response.ok)throw Error('Load failed');runs=RunningData.validate(await response.json());renderRuns();}catch{$('running-status').textContent='Unable to load running records. Reopen this tab to retry.';runLoaded=false;}}
const match=location.hash.match(/^#hiking-image-(\d+)$/);if(match&&frames[Number(match[1])-1])show(Number(match[1])-1);else activate(['running','others'].includes(location.hash.slice(1))?location.hash.slice(1):'hiking');
})();
