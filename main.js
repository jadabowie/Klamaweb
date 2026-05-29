function openModal(e) {
    e.preventDefault();
    document.getElementById('modal').classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    document.getElementById('modal').classList.remove('active');
    document.body.style.overflow = '';
  }

  document.getElementById('modal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });

  function handleSubmit() {
    const inputs = document.querySelectorAll('.modal input, .modal select');
    let ok = true;
    inputs.forEach(i => { if (!i.value.trim()) ok = false; });
    if (!ok) { alert('Por favor completa todos los campos.'); return; }
    closeModal();
    alert('¡Gracias por registrarte! Pronto nos pondremos en contacto contigo. 🎉');
    inputs.forEach(i => i.value = '');
  }

  // Smooth scroll with offset for fixed nav
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 72;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // Nav color change on scroll
  window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 60) {
      nav.style.background = 'rgba(13, 5, 32, 0.98)';
    } else {
      nav.style.background = 'rgba(26, 10, 60, 0.95)';
    }
  });