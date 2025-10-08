// 🌸 Animación de pétalos simples y elegantes
function createPetal() {
  const petal = document.createElement('div');
  
  // Solo tipos de pétalos simples, sin hojas ni formas complejas
  const petalTypes = [
    'rose-petal',    // Pétalo en forma de gota
    'round-petal',   // Pétalo redondeado  
    'long-petal',    // Pétalo alargado
    'small-petal',   // Pétalo pequeño
    'oval-petal',    // Pétalo ovalado
    'heart-petal'    // Pétalo en forma de corazón
  ];
  
  // Hacer que los pétalos más bonitos aparezcan más frecuentemente
  const weightedTypes = [
    'rose-petal', 'rose-petal', 'rose-petal', 'rose-petal', // 4 veces
    'round-petal', 'round-petal', 'round-petal',            // 3 veces
    'oval-petal', 'oval-petal',                             // 2 veces
    'heart-petal', 'heart-petal',                           // 2 veces
    'long-petal',                                           // 1 vez
    'small-petal'                                           // 1 vez
  ];
  
  const randomType = weightedTypes[Math.floor(Math.random() * weightedTypes.length)];
  petal.className = `petal ${randomType}`;
  
  // Posición horizontal aleatoria
  petal.style.left = Math.random() * 100 + 'vw';
  
  // Duración más lenta para apreciar los pétalos
  const duration = Math.random() * 8 + 10; // Entre 10 y 18 segundos
  const delay = Math.random() * 3;
  
  petal.style.animationDuration = duration + 's';
  petal.style.animationDelay = delay + 's';
  
  // Escala variable para variedad
  const scale = Math.random() * 0.6 + 0.6; // Entre 0.6 y 1.2
  petal.style.transform = `scale(${scale})`;
  
  // Rotación inicial aleatoria
  const initialRotation = Math.random() * 360;
  petal.style.setProperty('--initial-rotation', initialRotation + 'deg');
  
  document.getElementById('petals').appendChild(petal);
  
  // Limpiar el pétalo después de que termine la animación
  setTimeout(() => {
    if (petal.parentNode) {
      petal.remove();
    }
  }, (duration + delay + 1) * 1000);
}

// Función para crear una suave lluvia de pétalos
function createGentlePetalShower() {
  for (let i = 0; i < 4; i++) {
    setTimeout(() => createPetal(), i * 150);
  }
}

// Crear pétalos de manera más espaciada y elegante
setInterval(createPetal, 800); // Un pétalo cada 0.8 segundos
setInterval(createGentlePetalShower, 6000); // Lluvia suave cada 6 segundos

// Crear pétalos iniciales
for (let i = 0; i < 15; i++) {
  setTimeout(createPetal, i * 200);
}

// 📅 Modal
function openRSVP() {
  document.getElementById('rsvpModal').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('rsvpModal').style.display = 'none';
  document.body.style.overflow = 'auto';
}

function openLocation() {
  window.open('https://maps.app.goo.gl/kwowfn6jd7SMA7Xp9', '_blank');
}

function downloadPDF() {
  window.open("invitacion_rosa90.pdf", "_blank");
}

// 🎯 Parallax
let ticking = false;
function updateParallax() {
  const scrolled = window.pageYOffset;
  const roses = document.querySelector('.watercolor-roses');
  if (roses) {
    roses.style.transform = `translateY(${scrolled * 0.3}px)`;
  }
  ticking = false;
}

function requestTick() {
  if (!ticking) {
    requestAnimationFrame(updateParallax);
    ticking = true;
  }
}

window.addEventListener('scroll', requestTick);
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});

// 🕒 Cuenta regresiva
function updateCountdown() {
  const targetDate = new Date("October 18, 2025 12:00:00").getTime();
  const now = new Date().getTime();
  const distance = targetDate - now;

  if (distance <= 0) {
    document.getElementById("countdown").innerHTML = "¡Ya llegó el gran día!";
    return;
  }

  document.getElementById("days").textContent = Math.floor(distance / (1000 * 60 * 60 * 24));
  document.getElementById("hours").textContent = Math.floor((distance / (1000 * 60 * 60)) % 24);
  document.getElementById("minutes").textContent = Math.floor((distance / (1000 * 60)) % 60);
  document.getElementById("seconds").textContent = Math.floor((distance / 1000) % 60);
}

setInterval(updateCountdown, 1000);
updateCountdown();

// 📦 Conexión Supabase
const supabaseUrl = 'https://ovbwtolgiyhwlfpjrmth.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im92Ynd0b2xnaXlod2xmcGpybXRoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM4MzczNTgsImV4cCI6MjA2OTQxMzM1OH0.PiXNVWiSfU1rMdgJAgmiEvFSqqrklCQ_53J8wJrFisw';
const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);

// 📌 Guardar confirmación
document.getElementById("rsvpForm").addEventListener("submit", async function(e) {
  e.preventDefault();
  const nombre = e.target.nombre.value;
  const acompanantes = parseInt(e.target.acompanantes.value, 10);

  const { data, error } = await supabase
    .from('confirmations')
    .insert([{ name: nombre, guests: acompanantes, confirmed: true }]);

  if (error) {
    console.error('Error al guardar en Supabase:', error);
    alert("Hubo un error al confirmar tu asistencia. Intenta de nuevo.");
  } else {
    alert(`Gracias ${nombre}, confirmaste tu asistencia con ${acompanantes} acompañante(s).`);
    closeModal();
    e.target.reset();
  }
});

// 🎪 Cerrar modal al hacer clic fuera
document.getElementById('rsvpModal').addEventListener('click', function(e) {
  if (e.target === this) {
    closeModal();
  }
});

// ⌨️ Cerrar modal con Escape
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeModal();
  }
});

// 🔄 Inicialización
document.addEventListener('DOMContentLoaded', function() {
  console.log('🌹 Invitación Rosa Elvira 90 años cargada exitosamente con pétalos simples');
});

// Carrusel de imágenes
function initCarousel() {
  const track = document.querySelector('.carousel-track');
  const slides = document.querySelectorAll('.carousel-slide');
  const indicators = document.querySelectorAll('.carousel-indicator');
  const prevButton = document.querySelector('.carousel-prev');
  const nextButton = document.querySelector('.carousel-next');
  
  if (!track || slides.length === 0) return;
  
  let currentIndex = 0;
  let autoSlideInterval;
  
  // Función para mostrar slide específico
  function showSlide(index) {
    // Oculta todos los slides
    slides.forEach(slide => slide.classList.remove('active'));
    
    // Muestra el slide actual
    slides[index].classList.add('active');
    
    // Actualiza indicadores
    indicators.forEach(indicator => indicator.classList.remove('active'));
    indicators[index].classList.add('active');
    
    currentIndex = index;
  }
  
  // Función para siguiente slide
  function nextSlide() {
    let nextIndex = currentIndex + 1;
    if (nextIndex >= slides.length) {
      nextIndex = 0;
    }
    showSlide(nextIndex);
  }
  
  // Función para slide anterior
  function prevSlide() {
    let prevIndex = currentIndex - 1;
    if (prevIndex < 0) {
      prevIndex = slides.length - 1;
    }
    showSlide(prevIndex);
  }
  
  // Iniciar auto slide
  function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 5000);
  }
  
  // Detener auto slide
  function stopAutoSlide() {
    clearInterval(autoSlideInterval);
  }
  
  // Event listeners
  nextButton.addEventListener('click', () => {
    stopAutoSlide();
    nextSlide();
    startAutoSlide();
  });
  
  prevButton.addEventListener('click', () => {
    stopAutoSlide();
    prevSlide();
    startAutoSlide();
  });
  
  // Indicadores
  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      stopAutoSlide();
      showSlide(index);
      startAutoSlide();
    });
  });
  
  // Pausar auto slide al hacer hover
  const carouselContainer = document.querySelector('.carousel-container');
  if (carouselContainer) {
    carouselContainer.addEventListener('mouseenter', stopAutoSlide);
    carouselContainer.addEventListener('mouseleave', startAutoSlide);
  }
  
  // Touch events para móviles
  let startX = 0;
  let endX = 0;
  
  if (carouselContainer) {
    carouselContainer.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      stopAutoSlide();
    });
    
    carouselContainer.addEventListener('touchend', (e) => {
      endX = e.changedTouches[0].clientX;
      if (startX - endX > 50) {
        nextSlide(); // Swipe izquierda
      } else if (endX - startX > 50) {
        prevSlide(); // Swipe derecha
      }
      startAutoSlide();
    });
  }
  
  // Iniciar
  startAutoSlide();
}

// Inicializar carrusel cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
  initCarousel();
});