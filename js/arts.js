'use strict';
const works = [...(window.artworks || [])].sort((a,b)=>Number(!!a.pinToBottom)-Number(!!b.pinToBottom)||b.date.localeCompare(a.date));
const tabs = [...document.querySelectorAll('.arts-tabs button')];
const media = [];
function el(tag, cls, text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
function activate(tab){tabs.forEach(t=>{const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!active;});if(tab.id!=='tab-music')media.forEach(m=>m.pause());}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>activate(t));t.addEventListener('keydown',e=>{let n;if(e.key==='ArrowRight')n=(i+1)%tabs.length;else if(e.key==='ArrowLeft')n=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=tabs.length-1;else return;e.preventDefault();activate(tabs[n]);tabs[n].focus();});});
function register(m){media.push(m);m.addEventListener('play',()=>media.forEach(other=>{if(other!==m)other.pause();}));}
function metadata(w){const d=el('div','work-info');d.append(el('h2','',w.title));if(w.composer)d.append(el('p','work-meta',w.composer));d.append(el('p','work-meta',`${w.type==='video'?'Video':w.type==='audio'?'Audio':w.type==='photo'?'Photography':'Creative work'} · ${w.date.replaceAll('-','/')}`));if(w.description)d.append(el('p','work-meta',w.description));return d;}
const playSvg='<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="18" cy="18" r="15"/><path d="M15 11 L25 18 L15 25Z" fill="currentColor" stroke="none"/></svg>';
const pauseSvg='<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="18" cy="18" r="15"/><path d="M14 11v14M22 11v14" stroke-width="3"/></svg>';
const discSvg='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="24" cy="24" r="19" stroke-width="2"/><circle cx="24" cy="24" r="5" stroke-width="2"/><path d="M10 23a14 14 0 0 1 13-13M38 25a14 14 0 0 1-13 13" stroke-width="1.5" stroke-linecap="round"/></svg>';
function time(s){return Number.isFinite(s)?`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`:'–:––';}
let audioContext;
async function peaksFor(src){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw Error('Web Audio unavailable');audioContext ||= new AC();const response=await fetch(src);if(!response.ok)throw Error('Audio unavailable');const buffer=await audioContext.decodeAudioData(await response.arrayBuffer());const n=120, values=[];for(let i=0;i<n;i++){let p=0;const start=Math.floor(i*buffer.length/n),end=Math.floor((i+1)*buffer.length/n);for(let ch=0;ch<buffer.numberOfChannels;ch++){const data=buffer.getChannelData(ch);for(let j=start;j<end;j++)p=Math.max(p,Math.abs(data[j]));}values.push(p);}const max=Math.max(...values,0.001);return values.map(p=>p/max);}
function audioRow(w){
 const row=el('article','music-item audio-item'),disc=el('div','disc');disc.innerHTML=discSvg;disc.setAttribute('aria-hidden','true');
 const info=metadata(w),status=el('p','media-status');info.append(status);
 const a=el('audio');a.preload='metadata';a.src=w.source;register(a);
 const speed=el('button','speed-button','1x');speed.type='button';speed.setAttribute('aria-label','Playback speed: 1x');const rates=[1,1.5,2,.5];let rateIndex=0;
 speed.addEventListener('click',()=>{rateIndex=(rateIndex+1)%rates.length;a.playbackRate=rates[rateIndex];a.preservesPitch=true;speed.textContent=rates[rateIndex]+'x';speed.setAttribute('aria-label','Playback speed: '+speed.textContent);});
 const seek=el('div','seek'),canvas=el('canvas','waveform'),range=el('input');range.type='range';range.min=0;range.max=1000;range.value=0;range.step=1;range.disabled=true;range.setAttribute('aria-label',`Seek ${w.title}`);seek.append(canvas,range);
 const clock=el('span','audio-clock','0:00 / –:––'),play=el('button','media-button compact-play');play.type='button';
 const icon=(paused)=>`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="currentColor"/>${paused?'<path d="M9 7.5 L16 12 L9 16.5Z" fill="white"/>':'<path d="M9 8v8m6-8v8" stroke="white" stroke-width="2"/>'}</svg>`;
 let peaks=null, durationHint=0, requested=false;
 function duration(){return Number.isFinite(a.duration)&&a.duration>0?a.duration:durationHint;}
 function paint(){if(!peaks)return;const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;const ratio=window.devicePixelRatio||1;canvas.width=Math.round(rect.width*ratio);canvas.height=Math.round(rect.height*ratio);const c=canvas.getContext('2d');c.scale(ratio,ratio);const n=Math.min(peaks.length,Math.max(1,Math.floor(rect.width/2.4))),step=rect.width/n,progress=duration()?a.currentTime/duration():0;for(let i=0;i<n;i++){const from=Math.floor(i*peaks.length/n),to=Math.max(from+1,Math.floor((i+1)*peaks.length/n));const v=Math.max(...peaks.slice(from,to));const h=Math.max(1.5,v*(rect.height-5));c.fillStyle=i/n<progress?'#354b56':'#b6b8b5';c.fillRect(i*step,(rect.height-h)/2,Math.max(1,step*.62),h);}if(progress>0){c.fillStyle='#354b56';c.fillRect(Math.min(rect.width-1,progress*rect.width),0,1,rect.height);}}
 function update(){const d=duration();range.disabled=!(d>0);range.value=d?Math.round(1000*a.currentTime/d):0;range.setAttribute('aria-valuetext',`${time(a.currentTime)} of ${time(d||NaN)}`);clock.textContent=`${time(a.currentTime)} / ${time(d||NaN)}`;paint();}
 function state(){play.innerHTML=icon(a.paused);play.setAttribute('aria-label',`${a.paused?'Play':'Pause'} ${w.title}`);update();}
 function install(p){peaks=p;seek.classList.add('has-wave');update();}
 async function loadPeaks(){if(requested)return;requested=true;try{if(w.waveform){const r=await fetch(w.waveform);if(!r.ok)throw Error('Waveform missing');const data=await r.json();if(!Array.isArray(data.peaks)||!data.peaks.length)throw Error('Invalid waveform');durationHint=data.duration;install(data.peaks);return;}}catch(e){}try{install(await peaksFor(w.source));}catch(e){/* usable native seek fallback */}}
 range.addEventListener('input',()=>{if(duration())a.currentTime=Number(range.value)/1000*duration();update();});
 play.addEventListener('click',async()=>{if(!a.paused){a.pause();return;}status.textContent='';try{await a.play();}catch(e){status.textContent='Recording unavailable. Please check the media file.';}});
 for(const event of ['play','pause','ended'])a.addEventListener(event,state);
 for(const event of ['timeupdate','loadedmetadata','durationchange','seeked'])a.addEventListener(event,update);
 a.addEventListener('error',()=>{status.textContent='Recording unavailable. Please check the media file.';});
 const player=el('div','inline-player');player.append(speed,seek,clock,play);row.append(disc,info,player,a);state();loadPeaks();if(window.ResizeObserver)new ResizeObserver(paint).observe(seek);return row;
}
function videoRow(w){const row=el('article','music-item video-item'),frame=el('div'),v=el('video','video-frame');v.controls=true;v.preload='auto';v.playsInline=true;v.src=w.source;if(w.poster)v.poster=w.poster;const status=el('p','media-status');v.addEventListener('error',()=>status.textContent='Video unavailable. Please check the media file.');frame.append(v,status);register(v);row.append(frame,metadata(w));return row;}
const music=document.getElementById('panel-music');works.filter(w=>['audio','video'].includes(w.type)).forEach(w=>music.append(w.type==='audio'?audioRow(w):videoRow(w)));if(!music.children.length)music.append(el('p','empty-arts','More to come…'));
const dialog=el('dialog');dialog.id='art-lightbox';const close=el('button','','×');close.type='button';close.setAttribute('aria-label','Close image');const full=el('img');dialog.append(close,full);document.body.append(dialog);close.addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
for(const [id,type] of [['other','other']]){const panel=document.getElementById('panel-'+id),entries=works.filter(w=>w.type===type);if(!entries.length){panel.append(el('p','empty-arts','More to come…'));continue;}const gallery=el('div','gallery');entries.forEach(w=>{const item=el('article','art-work'),button=el('button'),img=el('img');button.type='button';button.setAttribute('aria-label',`View ${w.title}`);img.src=w.source;img.alt=w.title;img.loading='lazy';button.append(img);button.addEventListener('click',()=>{full.src=w.source;full.alt=w.title;dialog.showModal();});item.append(button,metadata(w));gallery.append(item);});panel.append(gallery);}

// V6.2.3 — photo series and Live Photo playback.
const photoPanel = document.getElementById('panel-photo');
const photos = works.filter(w => w.type === 'photo').sort((a,b)=>b.date.localeCompare(a.date));
// Keep old `images` records compatible; source may now be a string or array.
function photoSources(w) {
  const sources = Array.isArray(w.source) ? w.source :
    Array.isArray(w.images) && w.images.length ? w.images : [w.source];
  return sources.map((src,i) => ({src, live: Array.isArray(w.liveSource) ? w.liveSource[i] : i===0 ? w.liveSource : null}))
    .filter(p => typeof p.src === 'string' && p.src.trim());
}
if (!photos.length) photoPanel.append(el('p', 'empty-arts', 'More to come…'));
else {
  const timeline = el('div', 'photography-timeline');
  const frames = [];
  // A separate in-tab view, not a modal or new window.
  const viewer = el('main','photo-page-view');
  viewer.hidden = true;
  const viewButton = el('button','photo-page-image');
  viewButton.type = 'button';
  viewButton.setAttribute('aria-label','Return to Photography');
  const viewImage = el('img');
  const viewVideo = el('video','photo-view-video');
  viewVideo.playsInline = true; viewVideo.preload = 'none'; viewVideo.hidden = true;
  const liveReplay = el('button','photo-live-replay','◉ LIVE · Play with sound');
  liveReplay.type = 'button'; liveReplay.hidden = true;
  viewButton.append(viewImage,viewVideo); viewer.append(viewButton,liveReplay);
  let viewRun = 0;
  function stopViewVideo() {
    ++viewRun; viewVideo.pause(); viewVideo.hidden=true; viewImage.hidden=false;
    viewVideo.removeAttribute('src'); viewVideo.load();
  }
  function playViewVideo(sound=false) {
    if (!lastFrame?.live || !viewing) return;
    stopViewVideo(); const run=viewRun;
    viewVideo.muted=!sound; viewVideo.src=lastFrame.live;
    viewVideo.play().then(()=>{
      if(run===viewRun && viewing && !viewVideo.paused){viewVideo.hidden=false;viewImage.hidden=true;}
    }).catch(()=>{if(run===viewRun)stopViewVideo();});
  }
  viewVideo.addEventListener('ended',stopViewVideo);
  liveReplay.addEventListener('click',()=>playViewVideo(true));
  document.body.append(viewer);
  const galleryParts = [...document.body.children].filter(node => ['HEADER','MAIN','FOOTER'].includes(node.tagName) && node !== viewer);
  let viewing = false, lastFrame = null, returning = false;
  const galleryUrl = () => location.pathname + location.search + '#photography';
  history.scrollRestoration = 'manual';
  function showPhoto(index) {
    const frame = frames[index]; if (!frame) return;
    activate(document.getElementById('tab-photo'));
    stopPreviews(); stopViewVideo();
    lastFrame = frame; viewing = true; returning = false;
    galleryParts.forEach(node => node.hidden = true);
    viewImage.src = frame.src; viewImage.alt = frame.title;
    viewer.hidden = false;
    document.body.classList.add('viewing-photo');
    window.scrollTo({top:0,behavior:'instant'});
    viewButton.focus({preventScroll:true});
    liveReplay.hidden = !frame.live;
    if(frame.live && !matchMedia('(prefers-reduced-motion: reduce)').matches) playViewVideo();
  }
  function restoreGallery(scrollY) {
    stopViewVideo(); viewing = false; returning = false; viewer.hidden = true;
    document.body.classList.remove('viewing-photo');
    galleryParts.forEach(node => node.hidden = false);
    activate(document.getElementById('tab-photo'));
    lastFrame?.button.focus({preventScroll:true});
    window.scrollTo({top:scrollY || 0,behavior:'instant'});
  }
  function openPhoto(index) {
    const scrollY = window.scrollY;
    history.replaceState({photoGallery:true,scrollY},'',galleryUrl());
    history.pushState({photoView:true,index,scrollY,fromGallery:true},'',galleryUrl()+'-image-'+(index+1));
    showPhoto(index);
  }
  function returnToGallery() {
    if (!viewing || returning) return;
    returning = true;
    if (history.state?.fromGallery) history.back();
    else { history.replaceState({photoGallery:true,scrollY:0},'',galleryUrl()); restoreGallery(0); }
  }
  viewButton.addEventListener('click',returnToGallery);
  document.addEventListener('keydown',e=>{
    if(viewing && (e.key==='Escape'||e.key==='Backspace')) {e.preventDefault();returnToGallery();}
  });
  window.addEventListener('popstate',e=>{
    if(e.state?.photoView && frames[e.state.index]) showPhoto(e.state.index);
    else if(viewing || e.state?.photoGallery) restoreGallery(e.state?.scrollY || 0);
  });
  // Muted one-shot hover playback. Load motion only on interaction.
  const previewStops = [];
  function stopPreviews(){previewStops.forEach(stop=>stop());}
  tabs.forEach(tab=>tab.addEventListener('click',stopPreviews));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPreviews();});
  function makeTile(w, source, sharedCaption) {
    const {src,live} = source;
    const tile=el('figure','photo-tile');
    const button=el('button','photo-image-button');button.type='button';button.setAttribute('aria-label',`View ${w.title || 'photo'}${live?' (Live Photo)':''}`);
    const img=el('img');img.src=src;img.alt=w.title || '';img.loading='lazy';img.decoding='async';
    const index=frames.push({src,live,title:w.title || '',button})-1;
    button.append(img);tile.append(button);
    if(live){
      const video=el('video','photo-live-preview');video.muted=true;video.playsInline=true;video.preload='none';video.hidden=true;
      const badge=el('span','photo-live-mark','◉ LIVE');badge.setAttribute('aria-hidden','true');button.append(video,badge);
      let run=0;
      function stop(){++run;video.pause();video.hidden=true;video.removeAttribute('src');video.load();}
      previewStops.push(stop);
      button.addEventListener('pointerenter',e=>{
        if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
        stopPreviews();const token=run;video.src=live;
        video.play().then(()=>{if(token===run&&!video.paused)video.hidden=false;}).catch(()=>{if(token===run)stop();});
      });
      button.addEventListener('pointerleave',stop);video.addEventListener('ended',stop);
    }
    if(!sharedCaption){
      if(w.title)tile.append(el('figcaption','photo-title',w.title));
      if(w.location)tile.append(el('p','photo-location',w.location));
    }
    button.addEventListener('click',()=>openPhoto(index));return tile;
  }
  const byDate = new Map();
  for (const w of photos) {
    if (!byDate.has(w.date)) byDate.set(w.date, []);
    byDate.get(w.date).push(w);
  }
  for (const [day, entries] of byDate) {
    const item=el('article','photo-entry');
    const date=el('time','photo-date',day.replaceAll('-','/'));date.dateTime=day;
    const tick=el('span','photo-tick');tick.setAttribute('aria-hidden','true');
    const content=el('div','photo-content');
    for (const w of entries) {
      const sources=photoSources(w);
      if(sources.length>1){
        const series=el('section','photo-series'),grid=el('div','photo-series-grid');
        sources.forEach(source=>grid.append(makeTile(w,source,true)));
        series.append(grid);
        if(w.title)series.append(el('p','photo-title',w.title));
        if(w.location)series.append(el('p','photo-location',w.location));
        content.append(series);
      } else if(sources.length) content.append(makeTile(w,sources[0],false));
    }
    item.append(date,tick,content);timeline.append(item);
  }
  photoPanel.append(timeline);
  // Restore a refreshed or directly linked photo view safely.
  const match = location.hash.match(/^#photography-image-(\d+)$/);
  if(match && frames[Number(match[1])-1]) showPhoto(Number(match[1])-1);
  else if(location.hash === '#photography') restoreGallery(history.state?.scrollY || 0);
}
