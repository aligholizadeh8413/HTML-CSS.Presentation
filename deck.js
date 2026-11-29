'use strict';
const $ = id => document.getElementById(id);
const last = slides.length-1;
let current = -1, step = 0, frameURL = '', previewDelay, deviceObserver;
let labTab = 'html';
const initial = {html:'<h1>خوش آمدید</h1>\n<p>اطلاعات کتابخانه در این صفحه است.</p>\n<a href="#hours">اینجا</a>',css:'.hero {\n  padding: 4px;\n  background: #ffffff;\n  border-radius: 0;\n}'};
const improved = {html:'<h1>کتابخانه دانشکده روان‌شناسی</h1>\n<p>روز بازدیدتان را با برنامهٔ کتابخانه هماهنگ کنید.</p>\n<a href="#hours">مشاهده ساعت کار</a>',css:'.hero {\n  padding: 24px;\n  background: #e3efe9;\n  border-radius: 16px;\n}'};
let lab = {...initial}, timerEnd=0, remaining=360;
function setHash(n,s) {
  const hash = `#${n+1}-${s+1}`;
  if (location.hash!==hash) location.hash=hash;
  else sync();
}
function sync() {
  const m=/^#(\d+)(?:-(\d+))?$/.exec(location.hash);
  const n=Math.max(0,Math.min(last, m?Number(m[1])-1:0));
  const s=Math.max(0,Math.min(slides[n].steps-1,m&&m[2]?Number(m[2])-1:0));
  if (n===current && s===step) return;
  clearTimeout(previewDelay);
  deviceObserver?.disconnect();
  if(frameURL){URL.revokeObjectURL(frameURL);frameURL='';}
  const same=current===n;
  current=n;step=s;
  const slide=slides[n];
  $('slide').innerHTML=`<article class="scene ${same?'changed':''}">${slide.view(s)}</article>`;
  $('chapter').textContent=`${slide.part} · جلسه هفتم`;
  $('count').textContent=`${fa(n+1)} / ${fa(slides.length)}${slide.steps>1?' · گام '+fa(s+1)+' از '+fa(slide.steps):''}`;
  $('progress').innerHTML=slides.map((sl,i)=>`<button data-goto="${i}" aria-label="اسلاید ${fa(i+1)}، ${sl.title}" title="${sl.title}" class="${i<n?'done':i===n?'active':''}" ${i===n?'aria-current="step"':''}></button>`).join('');
  $('prev').disabled=!n&&!s;$('next').disabled=n===last&&s===slide.steps-1;
  if($('editor')) bindLab();
  if($('deviceFrame')) sizeDevice();
  if($('timer')) bindTimer();
  if(!same) window.scrollTo(0,0);
}
function move(dir) {
  if(dir>0 && step+1<slides[current].steps) setHash(current,step+1);
  else if(dir>0 && current<last) setHash(current+1,0);
  else if(dir<0 && step>0) setHash(current,step-1);
  else if(dir<0 && current>0) setHash(current-1,slides[current-1].steps-1);
}
function showPanel(mode) {
  const slide=slides[current];
  const start=slides.slice(0,current).reduce((sum,s)=>sum+s.min,0);
  $('panelTitle').textContent=mode==='notes'?'یادداشت ارائه‌دهنده':'فهرست اسلایدها';
  $('panelBody').innerHTML=mode==='notes'?`<p class="timecode">${slide.title} · دقیقهٔ ${fa(start)} تا ${fa(start+slide.min)}</p><ol>${slide.notes.map(t=>`<li>${t}</li>`).join('')}</ol>`:`<div class="menu-list">${slides.map((s,i)=>`<button data-goto="${i}"><span>${fa(i+1)} · ${fa(s.min)} دقیقه</span>${s.title}</button>`).join('')}</div>`;
  $('panel').showModal();
}
function preview() {
  if(!$('liveFrame')) return;
  const doc=new DOMParser().parseFromString(samplePage,'text/html');
  doc.querySelector('link[rel="stylesheet"]').remove();
  const style=doc.createElement('style');
  style.textContent=sampleStyle+'\n'+lab.css;
  doc.head.append(style);
  doc.querySelector('.intro').innerHTML=lab.html;
  doc.querySelector('.hero img').src=new URL(room,location.href).href;
  const old=frameURL;
  frameURL=URL.createObjectURL(new Blob(['<!doctype html>\n'+doc.documentElement.outerHTML],{type:'text/html'}));
  $('liveFrame').src=frameURL;
  if(old) URL.revokeObjectURL(old);
}
function switchTab(tab) {
  labTab=tab;
  $('editor').value=lab[tab];
  document.querySelectorAll('[data-tab]').forEach(b=>{b.classList.toggle('selected',b.dataset.tab===tab);b.setAttribute('aria-pressed',b.dataset.tab===tab);});
}
function bindLab() {
  switchTab(labTab);preview();
  $('editor').addEventListener('input',e=>{lab[labTab]=e.target.value;clearTimeout(previewDelay);previewDelay=setTimeout(preview,160);});
  $('example').onclick=()=>{lab={...improved};switchTab(labTab);preview();};
  $('resetLab').onclick=()=>{lab={...initial};switchTab(labTab);preview();};
}
function sizeDevice(){
  const frame=$('deviceFrame'), box=frame.parentElement;
  const redraw=()=>{
    const width=step===1?360:840;
    const available=box.clientWidth-20;
    const scale=Math.min(1,available/width);
    frame.style.width=width+'px';frame.style.maxWidth='none';
    frame.style.height=(box.clientHeight-20)/scale+'px';
    frame.style.transform=`translateX(-50%) scale(${scale})`;
  };
  deviceObserver=new ResizeObserver(redraw);deviceObserver.observe(box);redraw();
}
function secondsLeft(){return timerEnd?Math.max(0,Math.ceil((timerEnd-Date.now())/1000)):remaining;}
function paintTimer(){
  const secs=secondsLeft();
  if(!secs && timerEnd){remaining=0;timerEnd=0;}
  if(!$('timer')) return;
  $('timer').textContent=String(Math.floor(secs/60)).padStart(2,'0')+':'+String(secs%60).padStart(2,'0');
  $('toggleTimer').textContent=timerEnd?'مکث':secs===360?'شروع تمرین':secs?'ادامهٔ تمرین':'شروع دوباره';
}
function bindTimer(){
  paintTimer();
  $('toggleTimer').onclick=()=>{if(timerEnd){remaining=secondsLeft();timerEnd=0;}else{if(!remaining)remaining=360;timerEnd=Date.now()+remaining*1000;}paintTimer();};
  $('resetTimer').onclick=()=>{remaining=360;timerEnd=0;paintTimer();};
}
function toggleFull(){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else document.documentElement.requestFullscreen?.().catch(()=>{});}
async function copyPrompt(button){
  const val={prompt:promptText,revise:revisionText,brief:'یک سایت قشنگ برای کتابخانه بساز.'}[button.dataset.copy];
  try{await navigator.clipboard.writeText(val);button.textContent='کپی شد ✓';}
  catch{const range=document.createRange();range.selectNodeContents(button.previousElementSibling);const selection=getSelection();selection.removeAllRanges();selection.addRange(range);button.textContent='متن انتخاب شد؛ Ctrl/Cmd+C';}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.goto!==undefined){if($('panel').open)$('panel').close();setHash(+b.dataset.goto,0);}
 else if(b.dataset.step!==undefined)setHash(current,+b.dataset.step);
 else if(b.dataset.tab)switchTab(b.dataset.tab);
 else if(b.dataset.copy)copyPrompt(b);
});
$('next').onclick=()=>move(1);$('prev').onclick=()=>move(-1);
$('menu').onclick=()=>showPanel('menu');$('notes').onclick=()=>showPanel('notes');
$('closePanel').onclick=()=>$('panel').close();$('full').onclick=toggleFull;
$('black').onclick=()=>{$('black').hidden=true;};
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return;
 if(!$('black').hidden){$('black').hidden=true;e.preventDefault();return;}
 if($('panel').open||e.target.closest('textarea,input,select,[contenteditable=true]'))return;
 if(e.target.closest('a,button')&&['Enter',' '].includes(e.key))return;
 const key=e.key.toLowerCase();
 if(['arrowleft','arrowdown','pagedown',' '].includes(key))move(1);
 else if(['arrowright','arrowup','pageup'].includes(key))move(-1);
 else if(key==='home')setHash(0,0);
 else if(key==='end')setHash(last,slides[last].steps-1);
 else if(key===']')setHash(Math.min(last,current+1),0);
 else if(key==='[')setHash(Math.max(0,current-1),0);
 else if(key==='m')showPanel('menu');
 else if(key==='n')showPanel('notes');
 else if(key==='f')toggleFull();
 else if(key==='b')$('black').hidden=false;
 else if(key==='r'){const scene=document.querySelector('.scene');scene.getAnimations({subtree:true}).forEach(a=>{a.currentTime=0;a.play();});}
 else return;
 e.preventDefault();
});
let touchStart;
$('slide').addEventListener('touchstart',e=>{touchStart=e.target.closest('textarea,button,a,input,iframe,pre')?null:[e.touches[0].clientX,e.touches[0].clientY];},{passive:true});
$('slide').addEventListener('touchend',e=>{if(!touchStart)return;const dx=e.changedTouches[0].clientX-touchStart[0],dy=e.changedTouches[0].clientY-touchStart[1];touchStart=null;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.6)move(dx>0?1:-1);},{passive:true});
window.addEventListener('hashchange',sync);setInterval(paintTimer,400);sync();
