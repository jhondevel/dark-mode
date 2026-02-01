const themeBtn = document.getElementById('theme-btn');
const themeIcon = themeBtn.querySelector('i');
const html = document.documentElement;

// Función para detectar el tema del sistema (más robusta para Windows)
function detectSystemTheme() {
  try {
    // Método 1: Usar prefers-color-scheme (el más moderno)
    if (window.matchMedia) {
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      console.log('prefers-color-scheme detectó:', isDark ? 'dark' : 'light');
      return isDark ? 'dark' : 'light';
    }
  } catch (e) {
    console.error('Error detectando prefers-color-scheme:', e);
  }

  // Método 2: Fallback - usar preferencia clara por defecto
  console.log('Usando tema por defecto: light');
  return 'light';
}

// Función para aplicar el tema
function applyTheme(theme) {
  console.log('Aplicando tema:', theme);
  html.setAttribute('data-theme', theme);

  if (theme === 'dark') {
    themeIcon.classList.replace('ph-moon', 'ph-sun');
  } else {
    themeIcon.classList.replace('ph-sun', 'ph-moon');
  }

  // Guardar en localStorage
  localStorage.setItem('theme', theme);
}

// Función para obtener el tema preferido
function getPreferredTheme() {
  // 1. Verificar si hay tema guardado en localStorage
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    console.log('✅ Tema guardado encontrado:', savedTheme);
    return savedTheme;
  }

  // 2. Si no hay guardado, detectar del sistema
  const systemTheme = detectSystemTheme();
  console.log('✅ Usando tema del sistema:', systemTheme);
  return systemTheme;
}

// ========== INICIALIZACIÓN ==========
console.log('🔍 Detectando preferencias de tema...');

const initialTheme = getPreferredTheme();
applyTheme(initialTheme);

// ========== EVENTOS ==========

// Click en el botón para cambiar tema
themeBtn.addEventListener('click', () => {
  const currentTheme = html.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  console.log('🔄 Cambiando de', currentTheme, 'a', newTheme);
  applyTheme(newTheme);
});

// Escuchar cambios en la preferencia del sistema
window
  .matchMedia('(prefers-color-scheme: dark)')
  .addEventListener('change', (e) => {
    // Solo aplicar si el usuario NO ha guardado una preferencia manual
    if (!localStorage.getItem('theme')) {
      const newTheme = e.matches ? 'dark' : 'light';
      console.log('🔄 Preferencia del sistema cambió a:', newTheme);
      applyTheme(newTheme);
    } else {
      console.log(
        'ℹ️ Usuario tiene preferencia manual guardada, ignorando cambio del sistema',
      );
    }

    // Aplicar tema sin importar que el usuario haya guardado una preferencia manual
    // const newTheme = e.matches ? 'dark' : 'light';
    // console.log('🔄 Preferencia del sistema cambió a:', newTheme);
    // applyTheme(newTheme);
  });

// Función para cambiar icono menu movil
function changeIcon() {
  const menuBtn = document.querySelector('.menu-btn');
  const menuIcon = menuBtn.querySelector('i');
  const currentIcon = menuIcon.classList.value;

  if (currentIcon === 'ph ph-list') {
    menuIcon.classList.replace('ph-list', 'ph-atom');
  } else {
    menuIcon.classList.replace('ph-atom', 'ph-list');
  }
}

// Seleccionar elementos
const menuBtn = document.querySelector('.menu-btn');
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelector('.nav-links');
const menuOverlay = document.querySelector('.menu-overlay');

// Abrir/Cerrar menú al hacer click en el botón
menuBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  navbar.classList.toggle('menu-open');
  changeIcon();
});

// Cerrar menú al hacer click en un link
document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navbar.classList.remove('menu-open');
    changeIcon();
  });
});

// Cerrar menú al hacer click en el overlay
menuOverlay.addEventListener('click', () => {
  navbar.classList.remove('menu-open');
  changeIcon();
});

// Cerrar menú con la tecla ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    navbar.classList.remove('menu-open');
    changeIcon();
  }
});
