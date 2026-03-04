// script.js

// 1. Scroll suave para los enlaces de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 2. Funcionalidad del Lightbox (Visor de imágenes)
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const images = document.querySelectorAll('.gallery-img');
const closeBtn = document.querySelector('.close-btn');

// Abrir imagen al hacer clic
images.forEach(img => {
    img.addEventListener('click', () => {
        lightbox.style.display = 'flex';
        lightboxImg.src = img.src; // Copia la ruta de la imagen seleccionada
    });
});

// Cerrar al hacer clic en la "X"
closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

// Cerrar al hacer clic fuera de la imagen
lightbox.addEventListener('click', (e) => {
    if (e.target !== lightboxImg) {
        lightbox.style.display = 'none';
    }
});