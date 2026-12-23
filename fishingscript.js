const lightbox = document.getElementById('lightbox');
const lightboxBody = document.getElementById('lightbox-body');
const iconButtons = document.querySelectorAll('.icon-btn');

// Open lightbox and clone template content
iconButtons.forEach(button => {
  button.addEventListener('click', () => {
    const templateId = button.dataset.target;
    const template = document.getElementById(templateId);

    if (template) {
      lightboxBody.innerHTML = ''; // Clear previous content
      lightboxBody.appendChild(template.content.cloneNode(true));
      lightboxBody.scrollTop = 0;
      
      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
    }
  });
});

// Close lightbox
function closeLightbox() {
  lightbox.classList.remove('active');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('active')) {
    closeLightbox();
  }
});
