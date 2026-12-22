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

/* ===== Music-only playback with best-effort autoplay ===== */
const player=document.getElementById('player');
const playButton=document.getElementById('musicToggle');
const playIcon=document.getElementById('musicToggleIcon');
const seekBar=document.getElementById('musicSeek');
const currentLabel=document.getElementById('musicCurrent');
const durationLabel=document.getElementById('musicDuration');
const audioStatus=document.getElementById('audioStatus');
const autoplayHint=document.getElementById('autoplayHint');
const formatMusicTime=(seconds)=>{
 if(!Number.isFinite(seconds))return '0:00';
 return Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0');
};
function setMusicPlaying(isPlaying){
 playButton.setAttribute('aria-pressed',String(isPlaying));
 playButton.setAttribute('aria-label',isPlaying?'หยุดเพลงชั่วคราว':'เล่นเพลง');
 playIcon.textContent=isPlaying?'Ⅱ':'▶';
 playButton.classList.toggle('is-playing',isPlaying);
 if(isPlaying){
  audioStatus.textContent='กำลังเล่นเพลง ♡';
  autoplayHint.textContent='เพลงกำลังเล่นอยู่ · ขอให้เพลิดเพลินกับเรื่องราวนี้';
  autoplayHint.classList.remove('needs-tap');
 }
}
async function startMusic(source='user'){
 try{
  await player.play();
  setMusicPlaying(true);
  return true;
 }catch(error){
  setMusicPlaying(false);
  audioStatus.textContent='แตะ Play เพื่อเริ่มฟังเพลง';
  autoplayHint.textContent='เบราว์เซอร์บล็อกการเล่นเสียงอัตโนมัติ · แตะปุ่ม Play เพื่อเปิดเพลง ♡';
  autoplayHint.classList.add('needs-tap');
  return false;
 }
}
playButton.addEventListener('click',async()=>{
 if(player.paused)await startMusic('user');
 else player.pause();
});
player.addEventListener('play',()=>setMusicPlaying(true));
player.addEventListener('pause',()=>setMusicPlaying(false));
player.addEventListener('loadedmetadata',()=>{
 durationLabel.textContent=formatMusicTime(player.duration);
 seekBar.max=Number.isFinite(player.duration)?player.duration:100;
});
player.addEventListener('timeupdate',()=>{
 currentLabel.textContent=formatMusicTime(player.currentTime);
 if(Number.isFinite(player.duration)&&!seekBar.matches(':active'))seekBar.value=player.currentTime;
});
seekBar.addEventListener('input',()=>{
 if(Number.isFinite(player.duration))player.currentTime=Number(seekBar.value);
});
player.addEventListener('error',()=>{
 audioStatus.textContent='โหลดไฟล์เพลงไม่สำเร็จ กรุณาตรวจสอบ MP4 ใน Repository';
 autoplayHint.textContent='ไม่สามารถโหลดเพลงได้ในขณะนี้';
 autoplayHint.classList.add('needs-tap');
 setMusicPlaying(false);
});
// Try audible autoplay first. If the browser blocks it, retry on the visitor's first gesture.
let autoplayResolved=false;
const attemptAutoplay=async()=>{
 if(autoplayResolved)return;
 autoplayResolved=true;
 await startMusic('autoplay');
};
window.addEventListener('pointerdown',(event)=>{
 if(event.target.closest('#musicToggle'))return;
 if(player.paused)startMusic('gesture');
},{once:true,capture:true});
window.addEventListener('keydown',(event)=>{
 if(event.target.closest('#musicToggle'))return;
 if(player.paused)startMusic('gesture');
},{once:true,capture:true});
attemptAutoplay();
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


