// Add new milestones here, in chronological order.
const milestones = [
 {year:'2015', month:'', shortTitle:'Lanzhou', title:'Lanzhou University', description:'Enrolled at Lanzhou University.'},
 {year:'2019', month:'', shortTitle:'Shanghai', title:'Fudan University', description:'Enrolled at Fudan University.'},
 {year:'2022', month:'February', shortTitle:'Publication', title:'The Journal of Neuroscience', description:'Publication in The Journal of Neuroscience.'},
 {year:'2022', month:'October', shortTitle:'Neuroscience Bulletin', title:'Neuroscience Bulletin', description:'Joined Neuroscience Bulletin.'},
 {year:'2023', month:'March', shortTitle:'Research Assistant', title:'Chengyu Li’s Lab', description:'Joined Chengyu Li’s Lab as a research assistant.'},
 {year:'2023', month:'November', shortTitle:'Lausanne', title:'University of Lausanne', description:'Began PhD studies at the University of Lausanne.'},
 {year:'2024', month:'August', shortTitle:'Publication', title:'Advanced Science', description:'Publication in Advanced Science.'}
];
// Future segment: 0 = last milestone, 1 = arrow tip.
// Change this value to choose where the dark line becomes grey.
const futureTransition = 0.25;
const svg = document.getElementById('Layer_1');
const timeline = document.getElementById('timeline');
const dialog = document.getElementById('event-dialog');
const ns = 'http://www.w3.org/2000/svg';
function add(tag, attrs, parent = timeline, text = '') {
 const el = document.createElementNS(ns, tag);
 for (const [key,value] of Object.entries(attrs)) el.setAttribute(key,value);
 if(text) el.textContent = text;
 parent.appendChild(el);
 return el;
}
function openMilestone(event) {
 document.getElementById('event-date').textContent = [event.month,event.year].filter(Boolean).join(' ');
 document.getElementById('event-title').textContent = event.title;
 document.getElementById('event-description').textContent = event.description;
 const image = document.getElementById('event-image');
 image.hidden = !event.image;
 if(event.image) { image.src = event.image; image.alt = event.title; } else image.removeAttribute('src');
 const link = document.getElementById('event-link');
 link.hidden = !event.link;
 if(event.link) link.href = event.link; else link.removeAttribute('href');
 dialog.showModal();
}
function formatDate(event) {
 const months = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
 const raw = String(event.month || '').trim().toLowerCase();
 const n = /^\d{1,2}$/.test(raw) ? Number(raw) : months.indexOf(raw.slice(0,3))+1;
 return n >= 1 && n <= 12 ? `${event.year}.${String(n).padStart(2,'0')}` : String(event.year);
}
function renderTimeline() {
 timeline.replaceChildren();
 const rows = Math.max(3, Math.ceil(milestones.length / 3));
 const height = 450 + (rows-3)*80;
 svg.setAttribute('viewBox', `0 0 680 ${height}`);

 let d = 'M55,195';
 for(let row=0;row<rows;row++) {
  const y=195+row*80, forward=row%2===0;
  if(row===rows-1) {
   const lastIndex=milestones.length-1;
   const lastOnRow=Math.floor(lastIndex/3)===row;
   const lastX=lastIndex===6?190:forward?135+(lastIndex%3)*200:535-(lastIndex%3)*200;
   d += ` H${lastOnRow?lastX:(forward?100:580)}`;
  }
  else if(forward) d += ` H580 C610,${y} 625,${y+13.3} 625,${y+40} S610,${y+80} 580,${y+80}`;
  else d += ` H100 C70,${y} 55,${y+13.3} 55,${y+40} S70,${y+80} 100,${y+80}`;
 }
 add('path',{class:'st10',d});
 const forward=(rows-1)%2===0, x=forward?625:55, y=195+(rows-1)*80;
 const lastIndex=milestones.length-1;
 const lastOnRow=Math.floor(lastIndex/3)===rows-1;
 const lastX=lastIndex===6?190:forward?135+(lastIndex%3)*200:535-(lastIndex%3)*200;
 const start=lastOnRow?lastX:(forward?100:580);
 const fraction = Math.max(0, Math.min(1, futureTransition));
 const transitionX = start + (x-start)*fraction;
 const futureX = x+(forward?-45:45);
 // Extend the completed-colour line to the chosen transition point.
 add('path',{class:'st10',d:`M${start},${y} H${transitionX}`});
 const tail=x+(forward?-10:10);
 add('path',{class:'future-path',d:`M${transitionX},${y} H${x} M${tail},${y-6} L${x},${y} L${tail},${y+6}`});
 add('circle',{class:'future-node',cx:futureX,cy:y,r:4.5,'aria-hidden':'true'});
 milestones.forEach((event,i)=>{
  const row=Math.floor(i/3), col=i%3;
  // Preserve the original third-row first node at x=190.
  const x=i===6?190:row%2===0?135+col*200:535-col*200;
  const y=195+row*80;
  const g=add('g',{class:'milestone',role:'button',tabindex:0,'aria-haspopup':'dialog','aria-label':[event.month,event.year,event.title].filter(Boolean).join(' '),transform:`translate(${x} ${y})`});
  add('circle',{class:'hit',r:15},g);
  add('circle',{class:'st8',r:4},g);
  add('text',{class:'milestone-title',y:-15,'text-anchor':'middle'},g,event.shortTitle || event.title);
  add('text',{class:'st1 st5 st6',y:22,'text-anchor':'middle'},g,formatDate(event));
  g.addEventListener('click',()=>openMilestone(event));
  g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openMilestone(event);}});
 });

 // Keep the original label position unless the last node would overlap it.
 const lastRowCount=milestones.length-(rows-1)*3;
 const labelY=y+(lastRowCount>=3?55:25);
 add('text',{class:'st11 st14 st15',x:forward?625:55,'text-anchor':forward?'end':'start',y:labelY},timeline,'To be continued...');
}
document.getElementById('close-dialog').onclick=()=>dialog.close();
renderTimeline();

// Center the navigation as a group using actual rendered font widths.
function centerNavigation() {
 const items = [...document.querySelectorAll('#navigation text')];
 const gap = 46;
 const widths = items.map(item => item.getComputedTextLength());
 let x = (680 - widths.reduce((a,b)=>a+b,0) - gap*(items.length-1))/2;
 items.forEach((item,i)=>{item.setAttribute('x',x); x += widths[i]+gap;});
}
centerNavigation();
if (document.fonts) document.fonts.ready.then(centerNavigation);
