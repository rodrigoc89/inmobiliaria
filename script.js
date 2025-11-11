// ===== Menu Toggle =====
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  menuToggle.classList.toggle('active');
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.nav-menu a').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    menuToggle.classList.remove('active');
  });
});

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== Hero Slider =====
const slides = document.querySelectorAll('.hero-slide');
let currentSlide = 0;

function nextSlide() {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add('active');
}

// Cambiar slide cada 5 segundos
setInterval(nextSlide, 5000);

// ===== Contador de Estadísticas =====
const statNumbers = document.querySelectorAll('.stat-number');

function animateCounter(element) {
  const target = parseInt(element.getAttribute('data-target'));
  const duration = 2000; // 2 segundos
  const increment = target / (duration / 16); // 60 FPS
  let current = 0;

  const updateCounter = () => {
    current += increment;
    if (current < target) {
      element.textContent = Math.floor(current);
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target;
    }
  };

  updateCounter();
}

// Intersection Observer para animar cuando el elemento es visible
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 },
);

statNumbers.forEach((stat) => {
  statsObserver.observe(stat);
});

// ===== Filtros de Propiedades =====
const filterBtns = document.querySelectorAll('.filter-btn');
const propertyCards = document.querySelectorAll('.property-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    // Remover clase active de todos los botones
    filterBtns.forEach((b) => b.classList.remove('active'));
    // Agregar clase active al botón clickeado
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    propertyCards.forEach((card) => {
      const category = card.getAttribute('data-category');

      if (filter === 'all') {
        card.style.display = 'block';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 10);
      } else if (category.includes(filter)) {
        card.style.display = 'block';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 10);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.8)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 300);
      }
    });
  });
});

// ===== Search Tabs =====
const searchTabs = document.querySelectorAll('.search-tab');

searchTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    searchTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));

    if (target) {
      const offsetTop = target.offsetTop - 80; // 80px para el navbar
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  });
});

// ===== Animación de elementos al hacer scroll =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px',
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observar elementos para animación
const animatedElements = document.querySelectorAll(
  '.property-card, .service-card, .testimonial-card',
);
animatedElements.forEach((el) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// ===== Botón favorito en propiedades =====
const favoriteButtons = document.querySelectorAll(
  '.property-overlay .btn-icon:first-child',
);

favoriteButtons.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const icon = btn.querySelector('i');

    if (icon.classList.contains('fa-heart')) {
      icon.classList.remove('fa-heart');
      icon.classList.add('fa-heart', 'fas');
      btn.style.background = '#e74c3c';
      btn.style.color = '#fff';
    } else {
      icon.classList.remove('fas');
      icon.classList.add('far', 'fa-heart');
      btn.style.background = '#fff';
      btn.style.color = '#1a1a1a';
    }
  });
});

// ===== Botón compartir en propiedades =====
const shareButtons = document.querySelectorAll(
  '.property-overlay .btn-icon:last-child',
);

shareButtons.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();

    // Simulación de compartir
    const propertyTitle = btn
      .closest('.property-card')
      .querySelector('.property-title').textContent;

    if (navigator.share) {
      navigator
        .share({
          title: propertyTitle,
          text: 'Mira esta increíble propiedad',
          url: window.location.href,
        })
        .then(() => {
          console.log('Compartido exitosamente');
        })
        .catch((err) => {
          console.log('Error al compartir:', err);
        });
    } else {
      // Fallback: copiar al portapapeles
      navigator.clipboard.writeText(window.location.href);
      alert('Enlace copiado al portapapeles');
    }
  });
});

// ===== Ver detalles de propiedad =====
const propertyButtons = document.querySelectorAll('.property-btn');

propertyButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const propertyCard = btn.closest('.property-card');
    const propertyTitle =
      propertyCard.querySelector('.property-title').textContent;
    const propertyPrice =
      propertyCard.querySelector('.property-price').textContent;

    // Aquí puedes implementar un modal o redireccionar a una página de detalles
    alert(`Detalles de: ${propertyTitle}\nPrecio: ${propertyPrice}`);

    // En una implementación real, podrías:
    // window.location.href = `/propiedad/${propertyId}`;
    // O abrir un modal con más información
  });
});

// ===== Búsqueda de propiedades =====
const searchBtn = document.querySelector('.search-btn');
const searchInput = document.querySelector('.search-field input');

function performSearch() {
  // Scroll a la sección de propiedades
  const propertiesSection = document.getElementById('propiedades');
  propertiesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Obtener valores de búsqueda
  const location = document.querySelector('.search-field input').value.toLowerCase().trim();
  const propertyType = document.querySelectorAll('.search-field select')[0].value;
  const priceRange = document.querySelectorAll('.search-field select')[1].value;
  const searchType = document.querySelector('.search-tab.active').getAttribute('data-type');

  // Esperar a que termine el scroll
  setTimeout(() => {
    filterProperties(location, propertyType, priceRange, searchType);
  }, 500);
}

searchBtn.addEventListener('click', performSearch);

// Permitir búsqueda con Enter
searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    performSearch();
  }
});

// Función para filtrar propiedades según criterios de búsqueda
function filterProperties(location, propertyType, priceRange, searchType) {
  const propertyCards = document.querySelectorAll('.property-card');
  let visibleCount = 0;

  propertyCards.forEach(card => {
    let showCard = true;

    // Filtrar por tipo de transacción (compra/alquiler)
    const category = card.getAttribute('data-category');
    if (searchType === 'comprar' && !category.includes('venta')) {
      showCard = false;
    } else if (searchType === 'alquilar' && !category.includes('alquiler')) {
      showCard = false;
    }

    // Filtrar por ubicación
    if (location && showCard) {
      const propertyLocation = card.querySelector('.property-location').textContent.toLowerCase();
      if (!propertyLocation.includes(location)) {
        showCard = false;
      }
    }

    // Filtrar por tipo de propiedad
    if (propertyType && propertyType !== 'Tipo de propiedad' && showCard) {
      const propertyTitle = card.querySelector('.property-title').textContent.toLowerCase();
      const typeMap = {
        'Casa': ['casa', 'villa', 'mansión'],
        'Apartamento': ['apartamento', 'penthouse'],
        'Villa': ['villa'],
        'Oficina': ['oficina'],
        'Local Comercial': ['local', 'comercial']
      };
      
      if (typeMap[propertyType]) {
        const matchesType = typeMap[propertyType].some(keyword => 
          propertyTitle.includes(keyword.toLowerCase())
        );
        if (!matchesType) {
          showCard = false;
        }
      }
    }

    // Filtrar por rango de precios
    if (priceRange && priceRange !== 'Rango de precio' && showCard) {
      const priceText = card.querySelector('.property-price').textContent;
      const price = parseInt(priceText.replace(/[^0-9]/g, ''));
      
      const ranges = {
        '$50,000 - $100,000': [50000, 100000],
        '$100,000 - $200,000': [100000, 200000],
        '$200,000 - $500,000': [200000, 500000],
        '$500,000+': [500000, Infinity]
      };
      
      if (ranges[priceRange]) {
        const [min, max] = ranges[priceRange];
        if (price < min || price > max) {
          showCard = false;
        }
      }
    }

    // Mostrar u ocultar tarjeta con animación
    if (showCard) {
      card.style.display = 'block';
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
      }, 10);
      visibleCount++;
    } else {
      card.style.opacity = '0';
      card.style.transform = 'scale(0.8)';
      setTimeout(() => {
        card.style.display = 'none';
      }, 300);
    }
  });

  // Actualizar filtros visuales
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => btn.classList.remove('active'));
  
  if (searchType === 'comprar') {
    document.querySelector('.filter-btn[data-filter="venta"]').classList.add('active');
  } else if (searchType === 'alquilar') {
    document.querySelector('.filter-btn[data-filter="alquiler"]').classList.add('active');
  } else {
    document.querySelector('.filter-btn[data-filter="all"]').classList.add('active');
  }

  // Mostrar mensaje si no hay resultados
  showSearchResults(visibleCount, location, propertyType, searchType);
}

// Mostrar mensaje de resultados
function showSearchResults(count, location, propertyType, searchType) {
  // Remover mensaje anterior si existe
  const existingMessage = document.querySelector('.search-results-message');
  if (existingMessage) {
    existingMessage.remove();
  }

  // Crear nuevo mensaje
  const message = document.createElement('div');
  message.className = 'search-results-message';
  message.style.cssText = `
    text-align: center;
    padding: 20px;
    margin: 30px 0;
    background: #f8f9fa;
    border-radius: 10px;
    font-size: 16px;
    color: #6c757d;
  `;

  let messageText = `Se encontraron ${count} propiedad(es)`;
  if (location || propertyType) {
    messageText += ' que coinciden con tu búsqueda';
  }
  if (searchType) {
    messageText += ` para ${searchType}`;
  }

  if (count === 0) {
    messageText = '😔 No se encontraron propiedades que coincidan con tu búsqueda. Intenta con otros criterios.';
    message.style.background = '#fff3cd';
    message.style.color = '#856404';
  } else {
    message.style.background = '#d4edda';
    message.style.color = '#155724';
  }

  message.textContent = messageText;

  const propertiesGrid = document.querySelector('.properties-grid');
  propertiesGrid.parentNode.insertBefore(message, propertiesGrid);

  // Remover mensaje después de 5 segundos
  setTimeout(() => {
    message.style.opacity = '0';
    message.style.transition = 'opacity 0.5s';
    setTimeout(() => message.remove(), 500);
  }, 5000);

  // Mostrar botón de limpiar filtros
  const clearBtn = document.querySelector('.clear-filters-btn');
  if (clearBtn) {
    clearBtn.style.display = 'inline-flex';
  }
}

// ===== Botón limpiar filtros =====
const clearFiltersBtn = document.querySelector('.clear-filters-btn');

if (clearFiltersBtn) {
  clearFiltersBtn.addEventListener('click', () => {
    // Limpiar campos de búsqueda
    document.querySelector('.search-field input').value = '';
    document.querySelectorAll('.search-field select').forEach(select => {
      select.selectedIndex = 0;
    });

    // Resetear tabs de búsqueda
    document.querySelectorAll('.search-tab').forEach(tab => {
      tab.classList.remove('active');
    });
    document.querySelector('.search-tab[data-type="comprar"]').classList.add('active');

    // Mostrar todas las propiedades
    const propertyCards = document.querySelectorAll('.property-card');
    propertyCards.forEach(card => {
      card.style.display = 'block';
      card.style.opacity = '1';
      card.style.transform = 'scale(1)';
    });

    // Resetear filtros visuales
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => btn.classList.remove('active'));
    document.querySelector('.filter-btn[data-filter="all"]').classList.add('active');

    // Ocultar botón de limpiar filtros
    clearFiltersBtn.style.display = 'none';

    // Remover mensaje de resultados si existe
    const message = document.querySelector('.search-results-message');
    if (message) {
      message.remove();
    }

    // Mostrar notificación
    const notification = document.createElement('div');
    notification.className = 'search-results-message';
    notification.style.cssText = `
      text-align: center;
      padding: 15px;
      margin: 20px 0;
      background: #d1ecf1;
      border-radius: 10px;
      font-size: 16px;
      color: #0c5460;
    `;
    notification.textContent = '✨ Filtros limpiados. Mostrando todas las propiedades.';
    
    const propertiesGrid = document.querySelector('.properties-grid');
    propertiesGrid.parentNode.insertBefore(notification, propertiesGrid);

    setTimeout(() => {
      notification.style.opacity = '0';
      notification.style.transition = 'opacity 0.5s';
      setTimeout(() => notification.remove(), 500);
    }, 3000);
  });
}

// ===== Navegación activa según sección visible =====
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (window.pageYOffset >= sectionTop - 100) {
      current = section.getAttribute('id');
    }
  });

  document.querySelectorAll('.nav-menu a').forEach((link) => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// ===== Efecto parallax en hero =====
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const heroContent = document.querySelector('.hero-content');

  if (heroContent && scrolled < window.innerHeight) {
    heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
    heroContent.style.opacity = 1 - scrolled / 600;
  }
});

// ===== Lazy loading de imágenes =====
const images = document.querySelectorAll('img[data-src]');

const imageObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.getAttribute('data-src');
      img.removeAttribute('data-src');
      imageObserver.unobserve(img);
    }
  });
});

images.forEach((img) => imageObserver.observe(img));

// ===== Precargar siguiente slide del hero =====
let preloadedImages = new Set();

function preloadNextSlide() {
  const nextSlideIndex = (currentSlide + 1) % slides.length;
  const nextSlide = slides[nextSlideIndex];
  const bgImage = nextSlide.style.backgroundImage;
  const imageUrl = bgImage.match(/url\(["']?([^"']*)["']?\)/)?.[1];

  if (imageUrl && !preloadedImages.has(imageUrl)) {
    const img = new Image();
    img.src = imageUrl;
    preloadedImages.add(imageUrl);
  }
}

// Precargar siguiente slide cada vez que cambia
setInterval(preloadNextSlide, 5000);

// ===== Performance: reducir animaciones en dispositivos lentos =====
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('*').forEach((el) => {
    el.style.transition = 'none';
    el.style.animation = 'none';
  });
}

// ===== Inicialización =====
console.log('PremiumHomes Website cargado correctamente');

// Agregar año actual al footer
const currentYear = new Date().getFullYear();
const footerText = document.querySelector('.footer-bottom p');
if (footerText) {
  footerText.textContent = `© ${currentYear} PremiumHomes. Todos los derechos reservados.`;
}
