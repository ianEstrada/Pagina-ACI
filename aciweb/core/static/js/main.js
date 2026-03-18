/* ===========================================
   SCRIPT DE MODO OSCURO/CLARO (TEMA) - VIDEO E IMÁGENES
   =========================================== */
   const themeToggle = document.getElementById('theme-toggle');
   const body = document.body;
   
   // Elementos Multimedia
   const bannerVideo = document.getElementById('banner-video');
   const videoSource = document.getElementById('video-source');
   const elegirnosImg = document.getElementById('elegirnos-img'); // Nuevo elemento imagen

   
   
   
   // --- Función Principal para aplicar el tema ---
   function applyTheme(theme) {
     // 1. LÓGICA DEL VIDEO
     if (bannerVideo && videoSource) {
       const vDark = bannerVideo.getAttribute('data-video-dark');
       const vLight = bannerVideo.getAttribute('data-video-light');
       
       if (vDark && vLight) {
           // Solo recargamos si la fuente es diferente para no reiniciar el video innecesariamente
           const targetSrc = (theme === 'light') ? vLight : vDark;
           
           // Verificación simple para no recargar si ya tiene esa fuente
           if (!videoSource.src.includes(targetSrc)) {
               videoSource.src = targetSrc;
               bannerVideo.load();
               bannerVideo.play().catch(e => console.log("Autoplay background update"));
           }
       }
     }
   
     // 2. LÓGICA DE LA IMAGEN (Por qué elegirnos)
     if (elegirnosImg) {
       const iDark = elegirnosImg.getAttribute('data-img-dark');
       const iLight = elegirnosImg.getAttribute('data-img-light');
   
       if (iDark && iLight) {
           elegirnosImg.src = (theme === 'light') ? iLight : iDark;
       }
     }
   }
   
   // --- Inicialización al cargar la página ---
   document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

      menuToggle.addEventListener("click", () => {
      menuToggle.classList.toggle("open");
      navMenu.classList.toggle("active");
    });

     const savedTheme = localStorage.getItem('theme');
     
     // LÓGICA DE DEFAULT:
     // Si es 'dark' explícitamente -> Oscuro. De lo contrario -> Claro (Default).
     if (savedTheme === 'dark') {
       body.classList.remove('light-mode');
       if(themeToggle) themeToggle.checked = false; 
       applyTheme('dark'); 
     } else {
       // MODO POR DEFECTO (CLARO)
       body.classList.add('light-mode');
       if(themeToggle) themeToggle.checked = true;
       applyTheme('light'); 
     }
   });
   
   // --- Escucha el cambio del interruptor ---
   if (themeToggle) {
       themeToggle.addEventListener('change', () => {
         if (themeToggle.checked) {
           // MODO CLARO
           body.classList.add('light-mode');
           localStorage.setItem('theme', 'light');
           applyTheme('light'); 
         } else {
           // MODO OSCURO
           body.classList.remove('light-mode');
           localStorage.setItem('theme', 'dark');
           applyTheme('dark'); 
         }
       });
   }