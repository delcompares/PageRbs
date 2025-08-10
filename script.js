// script.js

// Menu Mobile
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('nav');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// Dark Mode
const darkModeToggle = document.getElementById('darkModeToggle');
const icon = darkModeToggle.querySelector('i');

darkModeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  if (document.body.classList.contains('dark-mode')) {
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
    darkModeToggle.innerHTML = '<i class="fas fa-sun"></i> Modo Claro';
  } else {
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
    darkModeToggle.innerHTML = '<i class="fas fa-moon"></i> Modo Escuro';
  }
});

// Loader
window.addEventListener('load', function() {
  const loader = document.querySelector('.loader');
  setTimeout(() => {
    loader.style.opacity = '0';
    setTimeout(() => loader.style.display = 'none', 600);
  }, 1200);
});

// Autoplay de vídeos ao rolar a página
const videos = document.querySelectorAll('.auto-video');

const videoObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.play().catch(e => console.log('Autoplay bloqueado:', e));
    } else {
      entry.target.pause();
    }
  });
}, { threshold: 0.6 });

videos.forEach(video => {
  videoObserver.observe(video);
});

// Evita erro de autoplay no Safari
document.addEventListener('click', () => {
  videos.forEach(video => {
    video.play().catch(() => {});
  });
}, { once: true });

