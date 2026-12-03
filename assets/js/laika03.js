document.addEventListener('DOMContentLoaded',()=>{
 // Ecos cian/magenta del glitch. El título ahora es texto (.hero-title-text), así que los ecos
 // se insertan DENTRO del título para que coincidan exactamente con su posición y tamaño.
 const ghost=(el,cls)=>{const html=el.innerHTML;['cyan','mag'].forEach(c=>{
   const x=document.createElement('span');
   x.className=cls+' '+c; x.setAttribute('aria-hidden','true');
   x.innerHTML=html; el.appendChild(x);
 })};
 const hero=document.querySelector('.hero');
 const title=hero&&hero.querySelector('.hero-title-text');
 if(title) ghost(title,'hero-glitch-title');
 const photo=hero&&hero.querySelector('.hero-photo img');
 if(photo){['cyan','mag'].forEach(c=>{const x=photo.cloneNode(true);x.className='hero-glitch-photo '+c;x.alt='';x.setAttribute('aria-hidden','true');x.removeAttribute('fetchpriority');hero.appendChild(x)})}
 const fin=document.querySelector('#contacto .final-title');
 if(fin) ghost(fin,'final-title-ghost');
});

const modal=document.getElementById('modal'),mv=document.getElementById('modalVideo'),mt=document.getElementById('modalTitle'),closeBtn=document.getElementById('close');
let lastFocus=null;
function openVideo(src,title){
  lastFocus=document.activeElement;
  mv.src=src; mt.textContent=title||'';
  modal.classList.add('open'); modal.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden'; mv.play().catch(()=>{});
  closeBtn.focus();
}
function closeVideo(){
  if(!modal.classList.contains('open')) return;
  mv.pause(); mv.removeAttribute('src'); mv.load();
  modal.classList.remove('open'); modal.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
  if(lastFocus) lastFocus.focus();
}
document.querySelectorAll('.openvideo').forEach(el=>{
  el.addEventListener('click',()=>openVideo(el.dataset.video,el.dataset.title));
  el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openVideo(el.dataset.video,el.dataset.title)}});
});
closeBtn.addEventListener('click',closeVideo);
modal.addEventListener('click',e=>{if(e.target===modal)closeVideo()});
addEventListener('keydown',e=>{
  if(!modal.classList.contains('open')) return;
  if(e.key==='Escape') closeVideo();
  if(e.key==='Tab'){ // mantiene el foco dentro del modal
    const f=[closeBtn,mv]; const i=f.indexOf(document.activeElement);
    e.preventDefault(); f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus();
  }
});

// Videos de fondo: se descargan y reproducen solo cuando están en pantalla
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const bgVideos=document.querySelectorAll('video.bg-video');
if('IntersectionObserver' in window){
  const vio=new IntersectionObserver(entries=>entries.forEach(({target:v,isIntersecting})=>{
    if(isIntersecting){
      if(!v.src){v.src=v.dataset.src}
      if(!reduceMotion) v.play().catch(()=>{});
    }else if(!v.paused){v.pause()}
  }),{rootMargin:'200px 0px'});
  bgVideos.forEach(v=>vio.observe(v));
  // Pausa las animaciones CSS de las pantallas que no se ven
  const sio=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>target.classList.toggle('is-offscreen',!isIntersecting)),{rootMargin:'100px 0px'});
  document.querySelectorAll('.screen').forEach(s=>sio.observe(s));
}else{
  bgVideos.forEach(v=>{v.src=v.dataset.src; if(!reduceMotion) v.play().catch(()=>{})});
}