// Auto mundo - Carrusel básico con 3 imágenes (ampliable)
// Soporta: autoplay, pausa al pasar el mouse, flechas del teclado, dots.
(function(){
  const carousel = document.querySelector('.carousel');
  if(!carousel) return;

  const slides = Array.from(carousel.querySelectorAll('.slide'));
  const dotsWrap = carousel.querySelector('.dots');
  const prevBtn = carousel.querySelector('.btn.prev');
  const nextBtn = carousel.querySelector('.btn.next');

  if(slides.length === 0) return;

  // Genera dots si no existen
  if(dotsWrap && dotsWrap.children.length === 0){
    slides.forEach((_,i)=>{
      const b = document.createElement('button');
      b.className = 'dot' + (i===0?' active':'');
      b.setAttribute('aria-label', 'Ir al slide '+(i+1));
      b.addEventListener('click', ()=> go(i));
      dotsWrap.appendChild(b);
    });
  }

  const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll('.dot')) : [];

  let idx = 0;
  let timer = null;

  function show(i){
    slides.forEach((s,k)=> s.classList.toggle('active', k===i));
    dots.forEach((d,k)=> d.classList.toggle('active', k===i));
    idx = i;
  }

  function prev(){ go((idx - 1 + slides.length) % slides.length); }
  function next(){ go((idx + 1) % slides.length); }
  function go(i){ show(i); }

  function start(){ stop(); timer = setInterval(next, 4000); }
  function stop(){ if(timer){ clearInterval(timer); timer=null; } }

  prevBtn && prevBtn.addEventListener('click', prev);
  nextBtn && nextBtn.addEventListener('click', next);

  // Teclado
  window.addEventListener('keydown', (e)=>{
    if(e.key === 'ArrowLeft') prev();
    else if(e.key === 'ArrowRight') next();
  });

  // Pausa en hover
  carousel.addEventListener('mouseenter', stop);
  carousel.addEventListener('mouseleave', start);

  // init
  show(0);
  start();
})();