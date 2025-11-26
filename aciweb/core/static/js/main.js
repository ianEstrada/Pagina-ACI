/* ===========================================
   SCRIPT DE MODO OSCURO/CLARO (TEMA)
   =========================================== */
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Elementos de video
const bannerVideo = document.getElementById('banner-video');
const videoSource = document.getElementById('video-source');

// Variables para las rutas
let videoDark = '';
let videoLight = '';

// Leemos las rutas generadas por Django desde el HTML
if (bannerVideo) {
    videoDark = bannerVideo.getAttribute('data-video-dark');
    videoLight = bannerVideo.getAttribute('data-video-light');
}

function setVideoTheme(theme) {
  // Verificamos que existan el video y las rutas sean válidas
  if (bannerVideo && videoSource && videoDark && videoLight) {
    if (theme === 'light') {
      videoSource.src = videoLight;
    } else { 
      videoSource.src = videoDark;
    }
    // IMPORTANTE: Forzar la recarga del video
    bannerVideo.load();
    bannerVideo.play().catch(e => console.log("Autoplay prevenido por el navegador")); 
  }
}

// 1. Revisa la preferencia guardada al cargar la página
document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');
  
  // LÓGICA DE DEFAULT:
  // Solo activamos modo oscuro si EXPLICITAMENTE está guardado como 'dark'.
  // Si es 'light' O si es null (primera visita), entra en el else.
  if (savedTheme === 'dark') {
    body.classList.remove('light-mode');
    if(themeToggle) themeToggle.checked = false; // Switch apagado = Oscuro
    setVideoTheme('dark'); 
  } else {
    // MODO POR DEFECTO (CLARO)
    body.classList.add('light-mode');
    if(themeToggle) themeToggle.checked = true;  // Switch encendido = Claro
    setVideoTheme('light'); 
  }
});

// 2. Escucha los clics en el interruptor
if (themeToggle) {
    themeToggle.addEventListener('change', () => {
      if (themeToggle.checked) {
        // MODO CLARO
        body.classList.add('light-mode');
        localStorage.setItem('theme', 'light');
        setVideoTheme('light'); 
      } else {
        // MODO OSCURO
        body.classList.remove('light-mode');
        localStorage.setItem('theme', 'dark');
        setVideoTheme('dark'); 
      }
    });
}