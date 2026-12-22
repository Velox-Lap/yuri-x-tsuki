const galleryCards=[...document.querySelectorAll('.memory-card')];
let currentPhotoIndex=0;
function openPhoto(card){
 const target=card?.classList?.contains('memory-card')?card:card?.closest?.('.memory-card');
 if(!target)return;
 currentPhotoIndex=galleryCards.indexOf(target);
 renderLightbox();
 document.getElementById('lightbox').classList.add('open');
 document.body.style.overflow='hidden';
}
function renderLightbox(){
 const card=galleryCards[currentPhotoIndex];
 if(!card)return;
 const img=card.querySelector('.photo img'),caption=card.querySelector('.caption');
 document.getElementById('lightboxImage').src=img.src;
 document.getElementById('lightboxImage').alt=img.alt;
 document.getElementById('lightboxCaption').textContent=caption?.textContent||'';
 document.getElementById('lightboxCount').textContent=String(currentPhotoIndex+1).padStart(2,'0')+' / '+String(galleryCards.length).padStart(2,'0');
 const fav=card.dataset.favorite==='true';
 const btn=document.getElementById('lightboxFavorite');
 btn.classList.toggle('is-favorite',fav);btn.textContent=fav?'♥ เก็บไว้แล้ว':'♡ เก็บภาพนี้';
}
function changePhoto(direction){
 currentPhotoIndex=(currentPhotoIndex+direction+galleryCards.length)%galleryCards.length;
 renderLightbox();
 const image=document.getElementById('lightboxImage');
 image.animate([{opacity:.35,transform:'scale(.975)'},{opacity:1,transform:'scale(1)'}],{duration:280,easing:'ease-out'});
}
function closePhoto(event){
 if(event && event.target.closest('button'))return;
 if(event && event.target.id==='lightboxImage')return;
 document.getElementById('lightbox').classList.remove('open');document.body.style.overflow='';
}
function toggleFavorite(event,button){
 event.stopPropagation();
 const card=button.closest('.memory-card');
 const active=card.dataset.favorite!=='true';
 card.dataset.favorite=String(active);
 button.classList.toggle('is-favorite',active);
 button.innerHTML=active?'♥ <span>เก็บแล้ว</span>':'♡ <span>เก็บไว้</span>';
 try{localStorage.setItem('yuri-tsuki-favorites',JSON.stringify(galleryCards.map(c=>c.dataset.favorite==='true')))}catch(e){}
}
function favoriteLightbox(event){
 event.stopPropagation();
 const card=galleryCards[currentPhotoIndex],button=card.querySelector('.memory-action');
 toggleFavorite(event,button);
 renderLightbox();
}
function flipMemory(event,button){
 event.stopPropagation();
 button.closest('.memory-card').classList.toggle('flipped');
}
function restoreFavorites(){
 let saved=[];
 try{saved=JSON.parse(localStorage.getItem('yuri-tsuki-favorites')||'[]')}catch(e){}
 galleryCards.forEach((card,index)=>{
  if(saved[index]){
   card.dataset.favorite='true';
   const button=card.querySelector('.memory-action');
   if(button){button.classList.add('is-favorite');button.innerHTML='♥ <span>เก็บแล้ว</span>'}
  }
 });
}
restoreFavorites();
let touchStartX=0;
document.getElementById('lightbox').addEventListener('touchstart',e=>{touchStartX=e.changedTouches[0].screenX},{passive:true});
document.getElementById('lightbox').addEventListener('touchend',e=>{
 const delta=e.changedTouches[0].screenX-touchStartX;
 if(Math.abs(delta)>55)changePhoto(delta<0?1:-1);
},{passive:true});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')closePhoto();
 if(document.getElementById('lightbox').classList.contains('open')){
  if(e.key==='ArrowRight')changePhoto(1);
  if(e.key==='ArrowLeft')changePhoto(-1);
 }
});
function toggleLetter(){
 const e=document.getElementById('envelope'),p=document.getElementById('letterPaper');
 const opened=e.classList.toggle('open');
 p.style.display=opened?'block':'none';
 e.setAttribute('aria-expanded',String(opened));
}
const starNotes=[
 'ขอบคุณที่เข้ามาเป็นส่วนหนึ่งในวันธรรมดา ๆ ของผมนะครับ',
 'บางครั้งแค่ได้คุยกับพี่ ก็ทำให้วันของผมดีขึ้นแล้ว',
 'ถึงเราจะอยู่ไกลกัน แต่ผมก็อยากตั้งใจทำให้พี่รู้สึกว่าไม่ได้อยู่ลำพัง',
 'ผมไม่ได้คาดหวังให้ทุกอย่างสมบูรณ์แบบ แค่อยากเรียนรู้และปรับไปด้วยกัน',
 'วันที่ 23 ธันวาคม 2569 เป็นวันที่ผมรวบรวมความกล้ามาถามคำถามนี้',
 'ถ้าพี่พร้อม ผมอยากให้เรื่องราวบทต่อไปมีชื่อของเราสองคนอยู่ด้วยกัน ♡'
];
const starTitles=['จุดเริ่มต้น','รอยยิ้ม','ระยะทาง','ความตั้งใจ','วันพรุ่งนี้','บทต่อไป'];
const discoveredStars=new Set();
function showStar(i){
 const box=document.getElementById('starMessage');
 document.getElementById('starMessageTitle').textContent=starTitles[i];
 document.getElementById('starMessageText').textContent=starNotes[i];
 box.style.display='block';
 box.animate([{opacity:0,transform:'translateY(16px) scale(.97)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.75,.2,1)'});
 document.querySelectorAll('.star').forEach((el,index)=>{
  el.classList.toggle('is-discovered',index===i||discoveredStars.has(index));
  el.classList.toggle('active',index===i);
 });
 if(!discoveredStars.has(i)){
  discoveredStars.add(i);
  document.getElementById('starCount').textContent=discoveredStars.size;
 }
}
function showAnswer(which){
 document.getElementById('yesAnswer').style.display=which==='yes'?'block':'none';
 document.getElementById('timeAnswer').style.display=which==='time'?'block':'none';
 if(which==='yes') launchConfetti();
}
function launchConfetti(){
 const symbols=['♡','✦','✧','💜','🪻'];
 for(let i=0;i<34;i++){
  const el=document.createElement('span');el.className='confetti';
  el.textContent=symbols[Math.floor(Math.random()*symbols.length)];
  el.style.left=Math.random()*100+'vw';
  el.style.animationDuration=(3+Math.random()*3)+'s';
  el.style.fontSize=(14+Math.random()*16)+'px';
  el.style.color=['#8063b7','#b9a5e8','#d9c8f5','#e9aeda'][i%4];
  document.body.appendChild(el);setTimeout(()=>el.remove(),6500);
 }
}
const observer=new IntersectionObserver(entries=>{
 entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}});
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const player=document.getElementById('player');
player.addEventListener('error',()=>{document.getElementById('audioStatus').textContent='ไม่สามารถโหลดวิดีโอ MP4 ได้ กรุณาตรวจสอบชื่อไฟล์และตำแหน่งใน Repository';});
const progress=document.getElementById('progressBar'),topButton=document.getElementById('topButton');
function updateScrollUI(){
 const max=document.documentElement.scrollHeight-innerHeight;
 progress.style.width=(max>0?(scrollY/max)*100:0)+'%';
 topButton.classList.toggle('show',scrollY>500);
}
addEventListener('scroll',updateScrollUI,{passive:true});updateScrollUI();
let sparkleCount=0;
function addSparkle(){
 if(sparkleCount>12)return;
 const el=document.createElement('span');el.className='sparkle';el.textContent=['✦','✧','⋆'][Math.floor(Math.random()*3)];
 el.style.left=Math.random()*100+'vw';el.style.bottom='-20px';el.style.fontSize=(10+Math.random()*13)+'px';
 el.style.animationDuration=(6+Math.random()*4)+'s';document.body.appendChild(el);sparkleCount++;
 setTimeout(()=>{el.remove();sparkleCount--;},10000);
}
setInterval(addSparkle,950);

/* Theme switch — remembers the visitor's preference */
(function(){
 const toggle=document.getElementById('themeToggle');
 const icon=document.getElementById('themeIcon');
 const meta=document.querySelector('meta[name="theme-color"]');
 let saved=null;
 try{saved=localStorage.getItem('yuri-tsuki-theme')}catch(e){}
 const initial=saved==='dark'||saved==='light'?saved:'light';
 function applyTheme(theme){
  document.body.dataset.theme=theme;
  const dark=theme==='dark';
  icon.textContent=dark?'☀':'☾';
  toggle.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
  toggle.setAttribute('aria-pressed',String(dark));
  toggle.title=dark?'Switch to light mode':'Switch to dark mode';
  meta.setAttribute('content',dark?'#171020':'#f7f3ff');
  try{localStorage.setItem('yuri-tsuki-theme',theme)}catch(e){}
 }
 applyTheme(initial);
 toggle.addEventListener('click',()=>{
  applyTheme(document.body.dataset.theme==='dark'?'light':'dark');
 });
})();


/* ===== Two-octave piano keyboard + pitch-gated neon roll ===== */
(function(){
 const player=document.getElementById('player');
 const keysRoot=document.getElementById('pianoKeys');
 const canvas=document.getElementById('pianoRoll');
 const status=document.getElementById('pianoStatus');
 if(!player||!keysRoot||!canvas||!status)return;
 const ctx=canvas.getContext('2d');
 const startMidi=60,endMidi=83,whitePitchSet=new Set([0,2,4,5,7,9,11]);
 const noteNames=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
 const laneCenters={},keyElements=new Map(),keyTimers=new Map();
 const trackStates=new Map(),manualVoices=new Map(),fallingNotes=[];
 let whiteIndex=0;
 function flashKey(midi,duration=145){
  const key=keyElements.get(midi);
  if(!key)return;
  clearTimeout(keyTimers.get(midi));
  key.classList.add('is-lit');
  key.style.setProperty('--key-energy','.85');
  const timer=setTimeout(()=>{
   if(!manualVoices.has(midi)){
    key.classList.remove('is-lit');
    key.style.removeProperty('--key-energy');
   }
   keyTimers.delete(midi);
  },duration);
  keyTimers.set(midi,timer);
 }
 for(let midi=startMidi;midi<=endMidi;midi++){
  const pitch=midi%12,isWhite=whitePitchSet.has(pitch);
  const key=document.createElement('button');
  key.type='button';key.className='piano-key '+(isWhite?'white':'black');
  key.dataset.midi=String(midi);
  const octave=Math.floor(midi/12)-1;
  key.setAttribute('aria-label',noteNames[pitch]+octave);
  key.innerHTML='<span class="key-label">'+(pitch===0?'C'+octave:'')+'</span>';
  if(isWhite){
   key.style.left=(whiteIndex/14*100)+'%';
   key.style.width=(100/14)+'%';
   laneCenters[midi]=(whiteIndex+.5)/14;
   whiteIndex++;
  }else{
   key.style.left=(whiteIndex/14*100)+'%';
   key.style.width=(100/14*.64)+'%';
   key.style.transform='translateX(-50%)';
   laneCenters[midi]=whiteIndex/14;
  }
  key.addEventListener('pointerdown',event=>{
   if(event.button!==undefined&&event.button!==0)return;
   event.preventDefault();
   try{key.setPointerCapture(event.pointerId)}catch(error){}
   pressManualKey(midi,key);
  });
  key.addEventListener('pointerup',()=>releaseManualKey(midi));
  key.addEventListener('pointercancel',()=>releaseManualKey(midi));
  key.addEventListener('lostpointercapture',()=>releaseManualKey(midi));
  keysRoot.appendChild(key);
  keyElements.set(midi,key);
  trackStates.set(midi,{active:false,lastAbove:0,lastTrigger:0});
 }
 let audioContext=null,analyser=null,sourceNode=null,frequencyData=null;
 let width=0,height=0,raf=0,playing=false,lastFrame=0;
 function resizeCanvas(){
  const rect=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
  width=rect.width;height=rect.height;
  canvas.width=Math.max(1,Math.round(width*dpr));
  canvas.height=Math.max(1,Math.round(height*dpr));
  ctx.setTransform(dpr,0,0,dpr,0,0);
 }
 new ResizeObserver(resizeCanvas).observe(canvas);resizeCanvas();
 function ensureAudio(){
  if(!audioContext){
   const AudioCtx=window.AudioContext||window.webkitAudioContext;
   if(!AudioCtx)throw new Error('Web Audio API is unavailable');
   audioContext=new AudioCtx();
   analyser=audioContext.createAnalyser();
   analyser.fftSize=16384;
   analyser.smoothingTimeConstant=.34;
   analyser.minDecibels=-90;
   analyser.maxDecibels=-25;
   frequencyData=new Uint8Array(analyser.frequencyBinCount);
   sourceNode=audioContext.createMediaElementSource(player);
   sourceNode.connect(analyser);
   analyser.connect(audioContext.destination);
  }
  if(audioContext.state==='suspended')audioContext.resume();
  return audioContext;
 }
 function pressManualKey(midi,key){
  if(manualVoices.has(midi))return;
  try{
   const ac=ensureAudio(),now=ac.currentTime;
   const freq=440*Math.pow(2,(midi-69)/12);
   const gain=ac.createGain(),fundamental=ac.createOscillator(),harmonic=ac.createOscillator();
   const harmonicGain=ac.createGain();
   fundamental.type='sine';fundamental.frequency.setValueAtTime(freq,now);
   harmonic.type='sine';harmonic.frequency.setValueAtTime(freq*2.01,now);
   harmonicGain.gain.setValueAtTime(.12,now);
   gain.gain.setValueAtTime(.0001,now);
   gain.gain.exponentialRampToValueAtTime(.12,now+.025);
   gain.gain.setTargetAtTime(.055,now+.12,.055);
   fundamental.connect(gain);
   harmonic.connect(harmonicGain);
   harmonicGain.connect(gain);
   gain.connect(ac.destination);
   fundamental.start(now);harmonic.start(now);
   manualVoices.set(midi,{gain,fundamental,harmonic,key});
   key.classList.add('is-lit');
   key.style.setProperty('--key-energy','1');
   spawnNote(midi,150);
   status.innerHTML='<i></i> เล่นโน้ต '+noteNames[midi%12]+(Math.floor(midi/12)-1)+' · ปล่อยเพื่อหยุด';
  }catch(error){
   status.innerHTML='<i></i> เบราว์เซอร์นี้ไม่รองรับเสียงเปียโนทดลอง';
  }
 }
 function releaseManualKey(midi){
  const voice=manualVoices.get(midi);
  if(!voice)return;
  manualVoices.delete(midi);
  try{
   const now=audioContext.currentTime;
   voice.gain.gain.cancelScheduledValues(now);
   voice.gain.gain.setTargetAtTime(.0001,now,.035);
   voice.fundamental.stop(now+.2);
   voice.harmonic.stop(now+.2);
  }catch(error){}
  const key=keyElements.get(midi);
  if(key){
   setTimeout(()=>{
    if(!manualVoices.has(midi)){
     key.classList.remove('is-lit');
     key.style.removeProperty('--key-energy');
    }
   },130);
  }
 }
 function releaseAllManualKeys(){
  for(const midi of [...manualVoices.keys()])releaseManualKey(midi);
 }
 function spawnNote(midi,energy){
  fallingNotes.push({
   midi,y:-8,
   length:Math.min(76,35+energy*.2),
   speed:1.15+Math.min(energy,180)/180,
   alpha:Math.min(.95,.62+energy/500)
  });
  if(fallingNotes.length>36)fallingNotes.shift();
 }
 function notePeak(midi,binHz){
  const freq=440*Math.pow(2,(midi-69)/12);
  const center=freq/binHz;
  const spread=Math.max(1,Math.ceil(center*.022));
  const low=Math.max(2,Math.floor(center)-spread);
  const high=Math.min(frequencyData.length-3,Math.ceil(center)+spread);
  let peak=0,peakBin=-1;
  for(let bin=low;bin<=high;bin++){
   const value=frequencyData[bin];
   if(value>peak){peak=value;peakBin=bin;}
  }
  if(peakBin<0)return 0;
  const before=frequencyData[peakBin-1],after=frequencyData[peakBin+1];
  // Reject flat/noisy bands; keep distinct spectral peaks only.
  if(peak<before||peak<after||peak-Math.min(before,after)<2)return 0;
  return peak;
 }
 function readTrack(){
  if(!analyser||!frequencyData||player.paused||player.ended)return;
  analyser.getByteFrequencyData(frequencyData);
  const binHz=audioContext.sampleRate/analyser.fftSize;
  const now=performance.now();
  const thresholdOn=108,thresholdOff=88,releaseMs=145;
  const candidates=[];
  for(let midi=startMidi;midi<=endMidi;midi++){
   const energy=notePeak(midi,binHz);
   const state=trackStates.get(midi);
   if(energy>=thresholdOn){
    state.lastAbove=now;
    if(!state.active&&now-state.lastTrigger>170){
     candidates.push({midi,energy});
     state.lastTrigger=now;
    }
    state.active=true;
   }else if(energy>=thresholdOff){
    state.lastAbove=now;
   }else if(state.active&&now-state.lastAbove>releaseMs){
    state.active=false;
   }
  }
  // Limit each analysis frame to the clearest detected attacks.
  candidates.sort((a,b)=>b.energy-a.energy);
  for(const note of candidates.slice(0,4)){
   spawnNote(note.midi,note.energy);
   flashKey(note.midi,135);
  }
 }
 function resetTrackStates(){
  for(const state of trackStates.values()){
   state.active=false;state.lastAbove=0;
  }
 }
 function draw(time=0){
  const delta=Math.min(34,time-(lastFrame||time));lastFrame=time;
  ctx.clearRect(0,0,width,height);
  for(let midi=startMidi;midi<=endMidi;midi++){
   const x=laneCenters[midi]*width;
   ctx.strokeStyle=(midi%12===0)?'rgba(218,190,255,.12)':'rgba(196,164,230,.055)';
   ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,height);ctx.stroke();
  }
  const landing=height-10;
  const edge=ctx.createLinearGradient(0,landing-8,0,landing+5);
  edge.addColorStop(0,'rgba(206,163,255,0)');
  edge.addColorStop(1,'rgba(206,163,255,.42)');
  ctx.fillStyle=edge;ctx.fillRect(0,landing-8,width,13);
  if(playing)readTrack();
  for(let i=fallingNotes.length-1;i>=0;i--){
   const n=fallingNotes[i];n.y+=n.speed*(delta/16.67);
   const x=laneCenters[n.midi]*width;
   const trail=Math.min(n.length,n.y+8);
   const grad=ctx.createLinearGradient(x,n.y-trail,x,n.y+5);
   grad.addColorStop(0,'rgba(183,137,255,0)');
   grad.addColorStop(.48,'rgba(196,149,255,'+(n.alpha*.45)+')');
   grad.addColorStop(1,'rgba(255,222,255,'+n.alpha+')');
   ctx.save();
   ctx.shadowBlur=18;ctx.shadowColor='#c997ff';
   ctx.strokeStyle=grad;
   ctx.lineWidth=(n.midi%12===1||n.midi%12===3||n.midi%12===6||n.midi%12===8||n.midi%12===10)?4:5;
   ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,n.y-trail);ctx.lineTo(x,n.y+2);ctx.stroke();
   ctx.fillStyle='#fff0ff';ctx.shadowBlur=22;
   ctx.beginPath();ctx.arc(x,n.y+2,2.2,0,Math.PI*2);ctx.fill();
   ctx.restore();
   if(n.y>height+35)fallingNotes.splice(i,1);
  }
  raf=requestAnimationFrame(draw);
 }
 function startVisualizer(){
  try{
   ensureAudio();resetTrackStates();playing=true;
   status.classList.add('playing');
   status.innerHTML='<i></i> ตรวจจับจังหวะเริ่มโน้ตจากเสียงเพลง';
  }catch(error){
   playing=false;status.classList.remove('playing');
   status.innerHTML='<i></i> กดคีย์เปียโนด้านล่างเพื่อทดลองเล่น';
  }
  if(!raf)raf=requestAnimationFrame(draw);
 }
 player.addEventListener('play',startVisualizer);
 player.addEventListener('pause',()=>{
  playing=false;resetTrackStates();status.classList.remove('playing');
  status.innerHTML='<i></i> หยุดชั่วคราว · แตะคีย์เพื่อทดลองเล่น';
 });
 player.addEventListener('ended',()=>{
  playing=false;resetTrackStates();status.classList.remove('playing');
 });
 keysRoot.addEventListener('keydown',event=>{
  const key=event.target.closest('.piano-key');
  if(!key||event.repeat||!(event.key===' '||event.key==='Enter'))return;
  event.preventDefault();
  pressManualKey(Number(key.dataset.midi),key);
 });
 keysRoot.addEventListener('keyup',event=>{
  const key=event.target.closest('.piano-key');
  if(key&&(event.key===' '||event.key==='Enter')){
   event.preventDefault();releaseManualKey(Number(key.dataset.midi));
  }
 });
 window.addEventListener('blur',releaseAllManualKeys);
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden)releaseAllManualKeys();
 });
 if(!raf)raf=requestAnimationFrame(draw);
})();

/* ===== Cursor aura and sparkle trail for mouse users ===== */
(function(){
 const aura=document.getElementById('cursorAura');
 if(!aura||!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 let last=0,shown=false;
 addEventListener('pointermove',e=>{
  aura.style.left=e.clientX+'px';aura.style.top=e.clientY+'px';
  if(!shown){aura.classList.add('visible');shown=true}
  const now=performance.now();
  if(now-last>48){
   const particle=document.createElement('span');particle.className='mouse-spark';
   particle.textContent=Math.random()>.5?'✧':'·';
   particle.style.left=e.clientX+'px';particle.style.top=e.clientY+'px';
   particle.style.fontSize=(9+Math.random()*10)+'px';
   document.body.appendChild(particle);setTimeout(()=>particle.remove(),800);last=now;
  }
 },{passive:true});
 addEventListener('pointerleave',()=>{aura.classList.remove('visible');shown=false});
})();


/* ===== Score page follows the music video timeline ===== */
(function(){
 const player=document.getElementById('player');
 const sheet=document.getElementById('scoreSheet');
 if(!player||!sheet)return;
 const pages=[
  {src:'PAINO1.png',alt:'โน้ตเปียโน เพลงรัก Three Man Down หน้า 1',from:1,to:29,limit:.475},
  {src:'PAINO2.png',alt:'โน้ตเปียโน เพลงรัก Three Man Down หน้า 2',from:30,to:53,limit:.869},
  {src:'PAINO3.png',alt:'โน้ตเปียโน เพลงรัก Three Man Down หน้า 3',from:54,to:61,limit:1}
 ];
 const tabs=[...document.querySelectorAll('[data-score-page]')];
 const laser=document.getElementById('scoreLaser');
 const measure=document.getElementById('scoreMeasure');
 const label=document.getElementById('scorePageLabel');
 const fill=document.getElementById('scoreSyncFill');
 let selected=0,manual=false;
 function setPage(index,follow=false){
  selected=Math.max(0,Math.min(2,index));
  sheet.src=pages[selected].src;sheet.alt=pages[selected].alt;
  tabs.forEach((tab,i)=>tab.classList.toggle('active',i===selected));
  label.textContent='หน้า '+(selected+1)+' จาก 3';
  if(!follow)manual=true;
 }
 tabs.forEach((tab)=>tab.addEventListener('click',()=>setPage(Number(tab.dataset.scorePage))));
 document.getElementById('scorePrev')?.addEventListener('click',()=>setPage(selected-1));
 document.getElementById('scoreNext')?.addEventListener('click',()=>setPage(selected+1));
 player.addEventListener('timeupdate',()=>{
  const duration=player.duration||0,progress=duration?player.currentTime/duration:0;
  const measureNumber=duration?Math.min(61,Math.max(1,Math.floor(progress*61)+1)):1;
  let pageIndex=measureNumber<=29?0:measureNumber<=53?1:2;
  if(!manual||!player.paused)setPage(pageIndex,true);
  const currentPage=pages[pageIndex];
  measure.textContent='APPROX. SECTION '+String(measureNumber).padStart(2,'0')+' / 61';
  fill.style.width=(progress*100)+'%';
  // Move a restrained laser highlight down the displayed page as playback progresses.
  if(pageIndex===selected){
   const pageProgress=(measureNumber-currentPage.from)/Math.max(1,currentPage.to-currentPage.from+1);
   laser.style.top=(Math.max(.04,Math.min(.94,pageProgress)) * 100)+'%';
   laser.classList.add('active');
  }
 });
 player.addEventListener('loadedmetadata',()=>{
  if(Number.isFinite(player.duration)){
   measure.textContent='พร้อมเล่น · '+Math.round(player.duration)+' วินาที';
  }
 });
 player.addEventListener('play',()=>{manual=false;});
 player.addEventListener('seeked',()=>{manual=false;});
 player.addEventListener('pause',()=>{});
 setPage(0,true);
})();
