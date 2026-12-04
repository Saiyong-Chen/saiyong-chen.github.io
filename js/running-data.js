'use strict';
// Shared validation and statistics; distance in km, duration in integer seconds.
window.RunningData = (()=>{
 const validDate=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
 const valid=r=>r&&typeof r.id==='string'&&r.id.length>0&&validDate(r.date)&&(r.distance===null||Number.isFinite(r.distance)&&r.distance>0)&&Number.isSafeInteger(r.duration)&&r.duration>0&&(r.elevationGain===null||Number.isFinite(r.elevationGain)&&r.elevationGain>=0||!Object.hasOwn(r,"elevationGain")&&Number.isFinite(r.incline));
 function validate(rows){if(!Array.isArray(rows)||!rows.every(valid)||new Set(rows.map(r=>r.id)).size!==rows.length)throw Error('Invalid running data. No records were overwritten.');return rows.map(r=>Object.hasOwn(r,"elevationGain")?r:{...r,elevationGain:null});}
 const sorted=rows=>[...rows].sort((a,b)=>b.date.localeCompare(a.date));
 const stats=rows=>rows.reduce((a,r)=>({distance:a.distance+(r.distance??0),duration:a.duration+r.duration}),{distance:0,duration:0});
 const monthly=(rows,year)=>Array.from({length:12},(_,i)=>rows.filter(r=>r.date.slice(0,4)===String(year)&&Number(r.date.slice(5,7))===i+1).reduce((a,r)=>a+(r.distance??0),0));
 const time=s=>[Math.floor(s/3600),Math.floor(s%3600/60),s%60].map(n=>String(n).padStart(2,'0')).join(':');
 const distanceText=r=>r.distance===null?"Unknown":r.distance.toFixed(2)+" km";
 const elevationText=r=>r.elevationGain==null?"Unknown":r.elevationGain+" m";
 return {validate,valid,sorted,stats,monthly,time,distanceText,elevationText};
})();
