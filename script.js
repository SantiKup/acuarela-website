// Seleccionamos imágenes de la galería
const images = document.querySelectorAll('.grid img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.getElementById('close');

// Cuando hago clic en una imagen, abrir en el lightbox
images.forEach(img => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightbox.classList.remove('hidden');
  });
});

// Cerrar al hacer clic en la X
closeBtn.addEventListener('click', () => {
  lightbox.classList.add('hidden');
});

// También cerrar si hago clic fuera de la imagen
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.classList.add('hidden');
  }
});
