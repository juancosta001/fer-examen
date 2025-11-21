// ===============================================
// OPTIMIZACIONES FINALES DE RENDIMIENTO
// ===============================================

(function() {
  'use strict';
  
  // Detectar dispositivos móviles y aplicar optimizaciones específicas
  const isMobile = window.matchMedia('(max-width: 768px)').matches;
  const isLowPower = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  // Optimizaciones inmediatas
  if (isMobile) {
    // Configurar viewport para mejor rendimiento en móviles
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport) {
      viewport.content = 'width=device-width, initial-scale=1.0, viewport-fit=cover, user-scalable=no';
    }
    
    // Optimizar scroll en móviles
    document.documentElement.style.webkitOverflowScrolling = 'touch';
    document.documentElement.style.scrollBehavior = 'auto'; // Más rápido en móviles
  }
  
  // Precargar recursos críticos
  function preloadCriticalResources() {
    // Precargar fuentes críticas
    const fontLink = document.createElement('link');
    fontLink.rel = 'preload';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Dancing+Script&display=swap';
    fontLink.as = 'style';
    fontLink.onload = () => fontLink.rel = 'stylesheet';
    document.head.appendChild(fontLink);
  }
  
  // Optimizar imágenes lazy loading
  function optimizeImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
      // Añadir loading="lazy" a imágenes que no lo tengan
      if (!img.hasAttribute('loading')) {
        img.loading = 'lazy';
      }
      
      // Optimizar decode para mejor rendimiento
      img.decoding = 'async';
    });
  }
  
  // Debounce para eventos de scroll y resize
  function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        timeout = null;
        if (!immediate) func(...args);
      };
      const callNow = immediate && !timeout;
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
      if (callNow) func(...args);
    };
  }
  
  // Optimizar eventos de scroll
  let ticking = false;
  function optimizeScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        // Cualquier lógica de scroll aquí
        ticking = false;
      });
      ticking = true;
    }
  }
  
  // Aplicar optimizaciones cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      preloadCriticalResources();
      optimizeImages();
      
      // Eventos optimizados
      window.addEventListener('scroll', optimizeScroll, { passive: true });
      window.addEventListener('resize', debounce(() => {
        // Lógica de resize aquí si es necesaria
      }, 250), { passive: true });
    });
  } else {
    preloadCriticalResources();
    optimizeImages();
  }
  
  // Limpiar recursos al cerrar
  window.addEventListener('beforeunload', () => {
    // Cancelar cualquier requestAnimationFrame pendiente
    if (typeof cancelAnimationFrame !== 'undefined') {
      // Cleanup aquí si es necesario
    }
  }, { passive: true });
  
})();