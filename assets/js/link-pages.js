(() => {
  'use strict';
  const styles = { esencial: 'Esencial', editorial: 'Editorial', contraste: 'Contraste' };
  const accents = { lima: '#c9ee85', lavanda: '#dbd3fa', azul: '#b9def4', melocoton: '#ffd0b6' };
  const labels = { instagram: 'Instagram', linkedin: 'LinkedIn', phone: 'teléfono', web: 'web', portfolio: 'portfolio', whatsapp: 'WhatsApp', tiktok: 'TikTok', email: 'correo' };
  const nameInput = document.querySelector('#page-display-name');
  if (!nameInput) return;
  const bioInput = document.querySelector('#page-bio');
  const cardInput = document.querySelector('#page-include-card');
  const dialog = document.querySelector('#full-page-example');
  const contactPath = document.body.dataset.static === 'true' ? 'contacto.html' : 'contacto.php';
  const pricing = JSON.parse(document.querySelector('#biography-pricing').textContent);
  const formatPrice = value => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value);
  const requested = new URLSearchParams(location.hash.slice(1)).get('estilo');
  let style = Object.hasOwn(styles, requested) ? requested : 'esencial';
  let accent = 'lima';

  function update() {
    const name = nameInput.value.trim() || 'Tu nombre';
    const bio = bioInput.value.trim() || 'Tu trabajo, tus redes y tu forma de conectar.';
    const initials = name.split(/\s+/).slice(0, 2).map(word => [...word][0]).join('').toLocaleUpperCase('es');
    const channels = [...document.querySelectorAll('[data-page-channel]:checked')].map(input => input.dataset.pageChannel);
    document.querySelectorAll('[data-profile-preview]').forEach(preview => {
      preview.classList.remove(...Object.keys(styles).map(key => `bio-${key}`));
      preview.classList.add(`bio-${style}`);
      preview.style.setProperty('--bio-accent', accents[accent]);
      preview.querySelector('[data-preview-name]').textContent = name;
      preview.querySelector('[data-preview-bio]').textContent = bio;
      preview.querySelector('[data-preview-initials]').textContent = initials;
      preview.querySelectorAll('[data-preview-link]').forEach(link => { link.hidden = !channels.includes(link.dataset.previewLink); });
      preview.querySelector('[data-preview-feedback]').textContent = channels.length ? '' : 'Puedes añadir enlaces con las opciones de la izquierda.';
    });
    document.querySelectorAll('[data-template]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.template === style)));
    document.querySelectorAll('[data-template-card]').forEach(card => card.classList.toggle('is-selected', card.dataset.templateCard === style));
    document.querySelectorAll('[data-current-template]').forEach(label => { label.textContent = styles[style]; });
    document.querySelector('#full-page-title').textContent = `Ejemplo ${styles[style]}`;
    const params = new URLSearchParams({ modelo: cardInput.checked ? 'tarjeta-pagina' : 'pagina-personal', estilo: style, acento: accent, enlaces: channels.join(',') });
    if (nameInput.value.trim()) params.set('persona', nameInput.value.trim());
    if (bioInput.value.trim()) params.set('presentacion', bioInput.value.trim());
    document.querySelector('#page-service-price').textContent = cardInput.checked ? `Tarjeta + biografía: ${formatPrice(pricing.cardAndPage)}.` : `Creación de la biografía: ${formatPrice(pricing.page)}.`;
    document.querySelector('#page-design-consult').href = `${contactPath}#${params}`;
  }

  document.querySelectorAll('[data-template]').forEach(button => button.addEventListener('click', () => {
    style = button.dataset.template;
    update();
    if (button.closest('.link-template-card')) {
      document.querySelector('#tu-estilo').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
    }
  }));
  document.querySelectorAll('[data-page-accent]').forEach(button => button.addEventListener('click', () => {
    accent = button.dataset.pageAccent;
    document.querySelectorAll('[data-page-accent]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    update();
  }));
  [nameInput, bioInput, cardInput, ...document.querySelectorAll('[data-page-channel]')].forEach(input => input.addEventListener('input', update));
  document.querySelectorAll('[data-profile-preview]').forEach(preview => preview.addEventListener('click', event => {
    const link = event.target.closest('button[data-preview-link]');
    if (!link) return;
    preview.querySelector('[data-preview-feedback]').textContent = `Aquí se abrirá el enlace de ${labels[link.dataset.previewLink]} que nos indiques.`;
  }));
  document.querySelector('#expand-page-preview').addEventListener('click', () => {
    dialog.showModal();
    document.body.classList.add('modal-open');
  });
  dialog.addEventListener('close', () => {
    document.querySelector('#expand-page-preview').focus({ preventScroll: true });
  });
  update();
})();
