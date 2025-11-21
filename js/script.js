// ===============================================
// OPTIMIZACIÓN FINAL DE RENDIMIENTO
// ===============================================

// Configurar optimizaciones inmediatas
(function() {
  'use strict';
  
  // Optimizar scroll para mejor rendimiento
  document.documentElement.style.scrollBehavior = 'smooth';
  
  // Optimizar rendering en dispositivos de baja potencia
  if (window.matchMedia('(max-width: 768px)').matches) {
    // Reducir frecuencia de animaciones en móviles
    document.documentElement.style.setProperty('--reduced-motion', '1');
  }
})();

// ===============================================
// TOGGLE THEME FUNCTIONALITY
// ===============================================

// NOTA: El tema inicial se aplica en el script inline de cada HTML
// NOTA: El BroadcastChannel también se maneja en el script inline
// Este archivo solo maneja el click del botón

// Canal de comunicación entre pestañas
const themeChannel = new BroadcastChannel('theme-channel');

function initializeTheme() {
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  const body = document.body;
  
  // Función para aplicar tema localmente (optimizada)
  function applyTheme(theme) {
    // Usar requestAnimationFrame para optimizar cambios DOM
    requestAnimationFrame(() => {
      body.setAttribute('data-theme', theme);
      document.documentElement.setAttribute('data-theme', theme);
    });
    console.log('✅ [SCRIPT.JS] Tema aplicado:', theme);
  }
  
  // Obtener el tema actual del DOM (no leer localStorage)
  const currentTheme = body.getAttribute('data-theme') || 'dark';
  console.log('🔧 [SCRIPT.JS] Tema actual del DOM:', currentTheme);
  
  // NO necesitamos listener aquí - el script inline ya lo maneja
  // Solo manejar el click del botón
  
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", function() {
      const currentTheme = body.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      console.log('🖱️ [SCRIPT.JS] Click en botón. Cambiando de', currentTheme, 'a', newTheme);
      
      // Aplicar el tema localmente en ESTA pestaña
      applyTheme(newTheme);
      
      // Guardar en localStorage
      localStorage.setItem('theme', newTheme);
      console.log('💾 [SCRIPT.JS] Guardado en localStorage:', newTheme);
      
      // Enviar mensaje a TODAS las demás pestañas via BroadcastChannel
      themeChannel.postMessage({
        type: 'theme-change',
        theme: newTheme,
        timestamp: Date.now()
      });
      console.log('📢 [SCRIPT.JS] BroadcastChannel enviado:', newTheme);
      
      // Add a smooth transition effect
      body.style.transition = 'all 0.3s ease';
      setTimeout(() => {
        body.style.transition = '';
      }, 300);
    });
  } else {
    console.warn('⚠️ Botón de tema no encontrado en esta página');
  }
}

// ===============================================
// MENU FUNCTIONALITY
// ===============================================
const botonDesplegar = document.getElementById("desplegar-menu");
const menuDesplegable = document.querySelector(".menu-desplegable");

if (botonDesplegar && menuDesplegable) {
  botonDesplegar.addEventListener("mouseover", function() {
    // Mostrar el menú desplegable
    menuDesplegable.style.display = "block";
  });

  menuDesplegable.addEventListener("mouseleave", function() {
    // Ocultar el menú desplegable cuando se sale de él
    menuDesplegable.style.display = "none";
  });

  function toggleMenu() {
    if (menuDesplegable.style.display === "block") {
      menuDesplegable.style.display = "none";
    } else {
      menuDesplegable.style.display = "block";
    }
  }

  document.addEventListener("click", function(event) {
    // Verificar si el objetivo del clic está dentro del menú desplegable
    const isClickInsideMenu = menuDesplegable.contains(event.target);

    if (!isClickInsideMenu) {
      // Si el clic es fuera del menú, ocultar el menú desplegable
      menuDesplegable.style.display = "none";
    }
  });

  botonDesplegar.addEventListener("click", function(event) {
    // Verificar si el dispositivo es móvil
    if (window.innerWidth < 768) {
      // Detener la propagación del evento click para evitar que se cierre inmediatamente
      event.stopPropagation();
      toggleMenu();
    }
  });

  botonDesplegar.addEventListener("touchstart", function(event) {
    // Verificar si el dispositivo es móvil
    if (window.innerWidth < 768) {
      event.preventDefault(); // Evitar el comportamiento táctil predeterminado (como hacer zoom en la página)
      toggleMenu();
    }
  });

  // Evento click en cualquier parte del documento para cerrar el menú desplegable en dispositivos móviles
  document.addEventListener("click", function() {
    // Verificar si el dispositivo es móvil
    if (window.innerWidth < 768) {
      menuDesplegable.style.display = "none";
    }
  });
}

// ===============================================
// CAROUSEL FUNCTIONALITY
// ===============================================
// Precarga de imágenes
function preloadCarouselImages() {
  return Promise.all(
    imagenes.map((imagen, index) => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          console.log(`Imagen ${index + 1} cargada exitosamente: ${imagen.url}`);
          resolve();
        };
        img.onerror = () => {
          console.error(`Error al cargar imagen ${index + 1}: ${imagen.url}`);
          resolve(); // Continuar aunque falle una imagen
        };
        img.src = imagen.url;
      });
    })
  );
}

let imagenes = [
  {
    "url": "./img/carrusel/imagen2.webp",
    "nombre": "Ambiente",
    "descripcion": "Sumérgete en el cálido abrazo de nuestro restobar, donde la diversión y la camaradería crean recuerdos inolvidables"
  },
  {
    "url": "./img/carrusel/imagen3.webp",
    "nombre": "Métodos de Pago",
    "descripcion": "Abre un mundo de posibilidades para pagar en nuestro restobar. Descubre la libertad de elegir entre múltiples métodos de pago y disfruta de una experiencia sin límites"
  },
  {
    "url": "./img/carrusel/imagen4.webp",
    "nombre": "Control de Calidad",
    "descripcion": "Excelencia en cada detalle. Nuestro restobar, donde el control de calidad es una prioridad, para brindarte el sabor impecable que mereces."
  },
  {
    "url": "./img/carrusel/imagen5.webp",
    "nombre": "Atención al Cliente",
    "descripcion": "La combinación perfecta: Cerveza helada y atención excepcional. En nuestro restobar, vivirás una experiencia refrescante y única"
  },
  {
    "url": "./img/carrusel/imagen6.webp",
    "nombre": "Variedad",
    "descripcion": "De lo mejor en cerveza a lo más exquisito en café. Descubre la versatilidad de nuestro restobar, donde satisfacemos todos tus antojos en un solo lugar."
  },
  {
    "url": "./img/carrusel/imagen7.webp",
    "nombre": "Comidas",
    "descripcion": "Desde la frescura de la cerveza hasta la delicia de la gastronomía. Disfruta de una experiencia completa en nuestro restobar, donde cada bocado es un placer para tu paladar."
  }
];

// Variables del carrusel (se inicializarán cuando el DOM esté listo)
let atras, adelante, imagen, puntos, texto;
let actual = 0;
let intervaloCarrusel;
let transicionActiva = false;

// Función para inicializar elementos del carrusel
function inicializarElementosCarrusel() {
  console.log('DOM Estado:', document.readyState);
  console.log('Buscando elementos del carrusel...');
  
  // Verificar si estamos en la página correcta
  const carruselSection = document.getElementById('carrusel');
  console.log('Sección carrusel encontrada:', carruselSection);
  
  if (!carruselSection) {
    console.log('No estamos en la página de galería, saltando inicialización del carrusel');
    return false;
  }
  
  atras = document.getElementById('atras');
  adelante = document.getElementById('adelante');
  imagen = document.getElementById('img');
  puntos = document.getElementById('puntos');
  texto = document.getElementById('texto');
  
  console.log('Resultados de búsqueda:');
  console.log('atras:', atras);
  console.log('adelante:', adelante);
  console.log('imagen:', imagen);
  console.log('puntos:', puntos);
  console.log('texto:', texto);
  
  // Debug adicional: buscar todos los elementos por ID en la página
  console.log('Todos los elementos con ID en la página:');
  const elementsWithId = document.querySelectorAll('[id]');
  elementsWithId.forEach(el => {
    console.log(`- ID: ${el.id}, Elemento:`, el);
  });
  
  return atras && adelante && imagen && puntos && texto;
}

function cambiarImagen(direccion) {
  if (transicionActiva) {
    return;
  }

  transicionActiva = true;

 
  setTimeout(function() {
    actual += direccion;

    if (actual < 0) {
      actual = imagenes.length - 1;
    } else if (actual >= imagenes.length) {
      actual = 0;
    }

    mostrarImagenActual();

    setTimeout(function() {
      transicionActiva = false;
    }, 1000); // Duración de la transición en milisegundos
  }); // Retraso antes de cambiar de imagen en milisegundos
}

function mostrarImagenActual() {
  if (imagen && texto) {
    const imgSrc = imagenes[actual].url;
    console.log(`Mostrando imagen: ${imgSrc}`);
    
    imagen.innerHTML = `<img class="img animate__animated animate__fadeIn" src="${imgSrc}" alt="${imagenes[actual].nombre}" loading="lazy" onerror="this.style.display='none'; console.error('Error cargando imagen: ${imgSrc}')"></img>`;
    texto.innerHTML = ` <h3 class="animate__animated animate__fadeIn">${imagenes[actual].nombre}</h3>
      <p class="animate__animated animate__fadeIn">${imagenes[actual].descripcion}</p>
    `;
    posicionCarrusel();
  }
}

function posicionCarrusel() {
  if (puntos) {
    puntos.innerHTML = "";
    for (var i = 0; i < imagenes.length; i++) {
      if (i === actual) {
        puntos.innerHTML += '<p class="bold">.<p>';
      } else {
        puntos.innerHTML += '<p>.<p>';
      }
    }
  }
}

function iniciarCarrusel() {
  intervaloCarrusel = setInterval(cambiarImagen, 10000, 1);
}

function detenerCarrusel() {
  clearInterval(intervaloCarrusel);
}

// Función para configurar los event listeners del carrusel
function configurarEventListenersCarrusel() {
  if (atras) {
    atras.addEventListener('click', function() {
      detenerCarrusel();
      cambiarImagen(-1);
      iniciarCarrusel();
    });
  }

  if (adelante) {
    adelante.addEventListener('click', function() {
      detenerCarrusel();
      cambiarImagen(1);
      iniciarCarrusel();
    });
  }
}

// ===============================================
// INITIALIZATION
// ===============================================
window.addEventListener('DOMContentLoaded', () => {
  console.log('DOMContentLoaded disparado');
  
  // Initialize theme functionality
  initializeTheme();
  
  // Usar un pequeño timeout para asegurar que todo esté completamente cargado
  setTimeout(() => {
    console.log('Iniciando inicialización del carrusel con timeout...');
    
    // Inicializar elementos del carrusel
    if (inicializarElementosCarrusel()) {
      console.log('Todos los elementos del carrusel encontrados, inicializando...');
      
      // Configurar event listeners
      configurarEventListenersCarrusel();
      
      // Precargar imágenes e iniciar carrusel
      preloadCarouselImages().then(() => {
        console.log('Imágenes precargadas, mostrando primera imagen...');
        mostrarImagenActual();
        iniciarCarrusel();
      }).catch(error => {
        console.error('Error al precargar imágenes:', error);
        mostrarImagenActual(); // Intentar mostrar de todas formas
      });
    }
    // No mostrar errores si no estamos en la página de galería
  }, 100); // 100ms de delay
});