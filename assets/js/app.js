(() => {
  'use strict';

  const config = window.TACTO_CONFIG || {};
  const contactPage = document.body.dataset.static === 'true' ? 'contacto.html' : 'contacto.php';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const icon = (name, className = 'icon') => `<svg class="${className}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const models = [
    { id: 'google', name: 'Google Reseñas', category: 'reviews', label: 'Reseñas y reputación', headline: 'Tu opinión<br>cuenta.', micro: 'LAS BUENAS EXPERIENCIAS SE COMPARTEN', bottom: 'Google Reseñas', theme: 'white', description: 'Pon el enlace de reseñas de tu negocio al alcance de un gesto.', detail: 'Facilita el acceso al formulario de reseñas de tu ficha de Google. El cliente abre el enlace y decide si quiere escribir y publicar su opinión.', note: 'Necesitaremos el enlace de reseñas de tu negocio. La tarjeta no genera ni publica valoraciones automáticamente.' },
    { id: 'instagram', name: 'Instagram', category: 'social', label: 'Redes sociales', headline: 'Nos vemos<br>en Instagram.', micro: 'TU CONTENIDO, MÁS CERCA', bottom: '@tunegocio', theme: 'instagram', description: 'Lleva a tus clientes a tu perfil, sin tener que buscar tu nombre.', detail: 'Conecta tu espacio físico con tu perfil de Instagram. Una forma sencilla de enseñar tus publicaciones, novedades y la personalidad de tu negocio.', note: 'Configuramos el enlace a tu perfil. Seguir la cuenta es una acción que decide el visitante.' },
    { id: 'tiktok', name: 'TikTok', category: 'social', label: 'Redes sociales', headline: 'Tu próximo<br>descubrimiento.', micro: 'DALE AL PLAY A TU NEGOCIO', bottom: 'Encuéntranos en TikTok', theme: 'tiktok', description: 'Abre tu perfil y da protagonismo a tus vídeos y a tu contenido.', detail: 'Haz que tus clientes lleguen a tu perfil de TikTok desde el mostrador, una visita o una conversación. Tú eliges la cuenta que abre la tarjeta.', note: 'El perfil se abrirá según la configuración del teléfono y las opciones de la plataforma.' },
    { id: 'linkedin', name: 'LinkedIn', category: 'social', label: 'Contacto profesional', headline: 'Las buenas<br>conexiones.', micro: 'SIGAMOS LA CONVERSACIÓN', bottom: 'Conecta en LinkedIn', theme: 'linkedin', description: 'Comparte tu perfil profesional en reuniones, visitas y eventos.', detail: 'Presenta tu perfil personal o la página de tu empresa sin dictar nombres ni buscar cuentas. La conexión profesional continúa desde el móvil de la otra persona.', note: 'Necesitaremos la dirección de tu perfil o página de LinkedIn. No envía invitaciones automáticamente.' },
    { id: 'whatsapp', name: 'WhatsApp', category: 'contact', label: 'Conversación directa', headline: 'Hablemos<br>por WhatsApp.', micro: 'DE UN TOQUE A UNA CONVERSACIÓN', bottom: 'Tu negocio, más cerca', theme: 'whatsapp', description: 'Facilita el acceso a un chat para consultas, citas o información.', detail: 'La tarjeta abre un enlace a tu WhatsApp. Podemos preparar un texto inicial para que el cliente tenga una forma sencilla de empezar la conversación.', note: 'El visitante debe tener acceso a WhatsApp y confirmar el envío de cualquier mensaje.' },
    { id: 'links', name: 'Varios enlaces', category: 'contact', label: 'Todo en un lugar', headline: 'Todo lo tuyo.<br>En un toque.', micro: 'UNA TARJETA, VARIAS POSIBILIDADES', bottom: 'Descubre nuestro mundo', theme: 'links', description: 'Reúne tus redes, ubicación y contacto en una página de enlaces.', detail: 'La tarjeta abre una página con varios destinos para que el visitante elija: redes, correo, ubicación o reseñas. Podemos configurar el acceso a una página de enlaces como Linktree.', note: 'El chip abre un único enlace a esa página. Sus funciones y posibles cuotas dependen de la plataforma elegida y se acuerdan contigo.' }
  ];
  const personalDesigns = [
    { id: 'personal-esencial', name: 'Personal · Esencial', style: 'essential', description: 'Blanco, tipografía limpia y un toque lima. Tu nombre y tus redes, con espacio para respirar.', detail: 'Una tarjeta vertical de estilo minimalista, con tu nombre como protagonista. Personalizamos los datos y configuramos el acceso a una página que reúna tus redes, proyectos y contacto.' },
    { id: 'personal-creativa', name: 'Personal · Creativa', style: 'creative', description: 'Lavanda, iniciales de fondo y una composición con personalidad. Una presentación muy tuya.', detail: 'Un diseño vertical con iniciales grandes y tonos lavanda. Adaptamos el nombre y la composición a tu identidad, y acordamos los enlaces que aparecerán en tu página personal.' },
    { id: 'personal-elegante', name: 'Personal · Elegante', style: 'elegant', description: 'Grafito, letras claras y un detalle lavanda. Una forma sobria de compartir todo lo tuyo.', detail: 'Una tarjeta vertical en tonos oscuros y tipografía clara. El diseño se adapta a tu nombre y abre una página con tus redes y vías de contacto, para que cada persona elija cómo conectar contigo.' }
  ];
  models.push(...personalDesigns.map(model => ({ ...model, category: 'personal', label: 'Tarjeta personal vertical', note: 'El nombre de Sergio ilustra el diseño: lo adaptamos al tuyo. La página de enlaces, la impresión y sus posibles costes se concretan en el presupuesto.' })));
  const finishes = new Map(models.map(model => [model.id, 'white']));
  let activeModel = null;
  let customColor = 'lime';
  const palette = { lime: ['#d4ef91', '#25351b', 'verde lima'], lavender: ['#d9d3f4', '#3d3256', 'lavanda'], peach: ['#ffd2bc', '#603d2e', 'melocotón'], sky: ['#bfe2f3', '#254a5a', 'azul cielo'], black: ['#25282a', '#f4f6ef', 'negro'] };

  function cardMarkup(model, finish = 'white') {
    if (model.category === 'personal') {
      return `<div class="card-face personal-card personal-${model.style}" aria-hidden="true">${model.style === 'creative' ? '<span class="personal-watermark">SVC</span>' : ''}<div class="card-top"><span class="personal-initials">SVC</span>${icon('nfc')}</div><strong class="personal-fullname">Sergio<br>Villanueva<br>Claudio</strong><div class="personal-card-bottom"><span class="personal-tagline">${model.style === 'creative' ? 'Mis redes, en un toque.' : 'Conectemos.'}</span><span class="personal-tap">Acerca tu móvil</span><div class="personal-networks">${icon('instagram')}${icon('tiktok')}${icon('linkedin')}</div></div></div>`;
    }
    const theme = finish === 'black' ? 'black' : model.theme;
    return `<div class="card-face theme-${theme}" aria-hidden="true"><div class="card-top">${icon(model.id, 'platform-icon')}${icon('nfc')}</div><div class="card-message"><span>${model.micro}</span><strong>${model.headline}</strong></div><div class="card-bottom"><span>Acerca tu móvil</span><span>${model.bottom}</span></div>${model.id === 'google' ? '<div class="google-stripe"></div>' : ''}</div>`;
  }

  function renderCatalog(filter = 'all') {
    if (!$('#product-grid')) return;
    const visible = models.filter(model => filter === 'all' || model.category === filter);
    $('#product-grid').innerHTML = visible.map(model => `<article class="product" data-model="${model.id}"><button class="product-art art-${model.id}${model.category === 'personal' ? ' art-personal' : ''}" data-details="${model.id}" aria-label="Ver detalles de ${model.name}">${cardMarkup(model, finishes.get(model.id))}</button><div class="product-kicker"><span>${model.label}</span><span>${model.category === 'personal' ? 'Tu nombre y tus redes' : 'Modelo estándar'}</span></div><h3><button class="product-title" data-details="${model.id}">${model.name}</button></h3><p class="product-description">${model.description}</p><div class="product-actions"><div class="product-links"><button class="product-details" data-details="${model.id}" aria-label="Ver ficha de ${model.name}">Ver detalles</button><button class="product-consult" data-consult="${model.id}" aria-label="Consultar el modelo ${model.name}">Consultar</button></div>${model.category === 'personal' ? '' : `<div class="finish-selector" role="group" aria-label="Vista de ${model.name}"><button data-finish="white" aria-label="Ver ${model.name} en claro" aria-pressed="${finishes.get(model.id) === 'white'}"><span class="finish-light"></span></button><button data-finish="black" aria-label="Ver ${model.name} en negro" aria-pressed="${finishes.get(model.id) === 'black'}"><span class="finish-dark"></span></button></div>`}</div></article>`).join('');
    $('#catalog-count').textContent = `${visible.length} ${visible.length === 1 ? 'modelo para explorar' : 'modelos para explorar'}`;
  }

  function selectCatalogFilter(filter) {
    const selected = $$('.filter').find(button => button.dataset.filter === filter) || $('.filter');
    if (!selected) return;
    $$('.filter').forEach(item => { item.classList.toggle('active', item === selected); item.setAttribute('aria-pressed', String(item === selected)); });
    renderCatalog(selected.dataset.filter);
  }
  $$('.filter').forEach(button => button.addEventListener('click', () => {
    history.replaceState(null, '', `#${button.dataset.filter}`);
    selectCatalogFilter(button.dataset.filter);
  }));
  window.addEventListener('hashchange', () => {
    const filter = location.hash.slice(1);
    if (!$('.filter') || !$$('.filter').some(button => button.dataset.filter === filter)) return;
    selectCatalogFilter(filter);
    $('#modelos').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  });

  $('#product-grid')?.addEventListener('click', event => {
    const details = event.target.closest('[data-details]');
    const consult = event.target.closest('[data-consult]');
    const finish = event.target.closest('[data-finish]');
    if (details) openProduct(details.dataset.details);
    if (consult) setInterest(models.find(model => model.id === consult.dataset.consult).name);
    if (finish) {
      const article = finish.closest('.product');
      const model = models.find(item => item.id === article.dataset.model);
      finishes.set(model.id, finish.dataset.finish);
      $('.product-art', article).innerHTML = cardMarkup(model, finish.dataset.finish);
      $$('[data-finish]', article).forEach(button => button.setAttribute('aria-pressed', String(button === finish)));
    }
  });

  function openDialog(dialog) {
    dialog.showModal();
    document.body.classList.add('modal-open');
  }
  $$('dialog').forEach(dialog => {
    $('[data-close]', dialog).addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      const rect = dialog.getBoundingClientRect();
      if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
    });
    dialog.addEventListener('close', () => {
      if (!$('dialog[open]')) document.body.classList.remove('modal-open');
    });
  });
  function updateDialogArt(finish) {
    const art = $('#dialog-art');
    art.className = `dialog-art art-${activeModel.id}${activeModel.category === 'personal' ? ' art-personal' : ''}`;
    art.innerHTML = cardMarkup(activeModel, finish);
    $$('[data-dialog-finish]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.dialogFinish === finish)));
  }
  function openProduct(id) {
    activeModel = models.find(model => model.id === id);
    if (!activeModel) return;
    $('#dialog-title').textContent = activeModel.name;
    $('#dialog-category').textContent = activeModel.label;
    $('#dialog-description').textContent = activeModel.detail;
    $('#dialog-note').textContent = activeModel.note;
    $('.detail-finish').hidden = activeModel.category === 'personal';
    updateDialogArt(finishes.get(id));
    openDialog($('#product-dialog'));
  }
  $$('[data-dialog-finish]').forEach(button => button.addEventListener('click', () => updateDialogArt(button.dataset.dialogFinish)));
  $('#dialog-consult').addEventListener('click', () => { $('#product-dialog').close(); setInterest(activeModel.name); });

  function invalidateInquiry() {
    $('#inquiry-result').hidden = true;
    $('#inquiry-text').value = '';
    $('#send-whatsapp').removeAttribute('href');
    $('#send-email').removeAttribute('href');
  }
  function setInterest(value, custom = false) {
    if (!$('#inquiry-form')) {
      const id = models.find(model => model.name === value)?.id || (custom ? 'personalizada' : 'otro');
      const params = new URLSearchParams({ modelo: id });
      if (custom) {
        const person = $('#personal-name')?.value.trim();
        const business = $('#business-name')?.value.trim();
        if (person) params.set('persona', person);
        if (business) params.set('empresa', business);
        params.set('color', customColor);
      }
      // El fragmento no se envía al servidor: la idea pasa entre páginas en el navegador.
      window.location.assign(`${contactPage}#${params.toString()}`);
      return;
    }
    $('#inquiry-model').value = value;
    if (custom) {
      const person = $('#personal-name')?.value.trim() || '';
      const business = $('#business-name')?.value.trim() || '';
      const existing = $('#inquiry-message').value;
      if (!existing) $('#inquiry-message').value = `Me interesa una tarjeta con diseño personalizado${business ? ` para ${business}` : ''}. Me gusta el estilo en ${palette[customColor][2]}.`;
      if (person && !$('#inquiry-name').value) $('#inquiry-name').value = person;
      if (business && !$('#inquiry-company').value) $('#inquiry-company').value = business;
    }
    invalidateInquiry();
    $('#contacto').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    $('#inquiry-model').focus({ preventScroll: true });
  }
  $$('[data-interest]').forEach(link => link.addEventListener('click', event => { event.preventDefault(); setInterest(link.dataset.interest); }));
  $('#custom-consult')?.addEventListener('click', event => { event.preventDefault(); setInterest('Diseño personalizado', true); });

  $$('[data-hero]').forEach(button => button.addEventListener('click', () => {
    const model = models.find(item => item.id === button.dataset.hero);
    const temporary = document.createElement('template');
    temporary.innerHTML = cardMarkup(model);
    $('#hero-card').className = `hero-main-card ${temporary.content.firstElementChild.className}`;
    $('#hero-card').innerHTML = temporary.content.firstElementChild.innerHTML;
    $$('[data-hero]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  }));

  function updateCustomPreview() {
    const person = $('#personal-name').value.trim();
    const business = $('#business-name').value.trim();
    $('#preview-business').textContent = business || 'Tu empresa';
    $('#preview-name').textContent = person || 'Tu nombre';
  }
  $('#personal-name')?.addEventListener('input', updateCustomPreview);
  $('#business-name')?.addEventListener('input', updateCustomPreview);
  if ($('#custom-preview')) updateCustomPreview();
  $$('.color-swatch').forEach(button => button.addEventListener('click', () => {
    customColor = button.dataset.color;
    $('#custom-preview').style.background = palette[customColor][0];
    $('#custom-preview').style.color = palette[customColor][1];
    $$('.color-swatch').forEach(item => { item.setAttribute('aria-pressed', String(item === button)); item.classList.toggle('selected', item === button); });
  }));

  const menuToggle = $('.menu-toggle');
  function closeMenu() { $('#mobile-nav').hidden = true; menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.setAttribute('aria-label', 'Abrir menú'); }
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    $('#mobile-nav').hidden = open;
    menuToggle.setAttribute('aria-expanded', String(!open));
    menuToggle.setAttribute('aria-label', open ? 'Abrir menú' : 'Cerrar menú');
  });
  $$('#mobile-nav a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !$('#mobile-nav').hidden) { closeMenu(); menuToggle.focus(); } });
  document.addEventListener('click', event => { if (!event.target.closest('.header')) closeMenu(); });
  matchMedia('(min-width:951px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

  let demoTimers = [];
  let demoHasPlayed = false;
  const demo = $('#demo-dialog');
  const scene = $('#demo-scene');
  function clearDemo() { demoTimers.forEach(clearTimeout); demoTimers = []; }
  function resetDemo() {
    clearDemo();
    delete scene.dataset.phase;
    $('#demo-step').textContent = 'El móvil se acerca a la tarjeta.';
    $('#demo-play').textContent = 'Probar el gesto';
    $('#demo-play').disabled = false;
    demoHasPlayed = false;
  }
  $$('[data-open-demo]').forEach(button => button.addEventListener('click', () => { resetDemo(); openDialog(demo); }));
  demo.addEventListener('close', clearDemo);
  $('#demo-play').addEventListener('click', () => {
    if (scene.dataset.phase === 'detected') {
      clearDemo();
      scene.dataset.phase = 'open';
      $('#demo-step').textContent = 'Se abre el destino. La decisión de escribir o seguir es del cliente.';
      $('#demo-play').textContent = 'Volver a probar';
      demoHasPlayed = true;
      return;
    }
    if (demoHasPlayed) { resetDemo(); return; }
    clearDemo();
    scene.dataset.phase = 'approach';
    $('#demo-play').disabled = true;
    $('#demo-step').textContent = 'Acerca la zona de lectura del móvil a la tarjeta.';
    demoTimers.push(setTimeout(() => { scene.dataset.phase = 'detected'; $('#demo-step').textContent = 'El teléfono detecta el enlace. Toca el aviso para abrirlo.'; $('#demo-play').textContent = 'Abrir enlace de la demo'; $('#demo-play').disabled = false; }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 50 : 900));
  });

  const whatsapp = typeof config.whatsapp === 'string' && /^[1-9]\d{7,14}$/.test(config.whatsapp) ? config.whatsapp : '';
  const email = typeof config.email === 'string' && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(config.email) ? config.email : '';
  if (typeof config.brand === 'string' && config.brand.trim()) {
    $$('[data-brand]').forEach(element => { element.textContent = config.brand.trim(); });
    document.title = `${document.title.split(' · ')[0]} · ${config.brand.trim()} NFC`;
    $('.brand[aria-label]').setAttribute('aria-label', `${config.brand.trim()} NFC, inicio`);
  }
  $('#year').textContent = new Date().getFullYear();
  if (whatsapp && $('#direct-whatsapp')) { $('#direct-whatsapp').hidden = false; $('#direct-whatsapp').href = `https://wa.me/${whatsapp}`; }
  if (email && $('#direct-email')) { $('#direct-email').hidden = false; $('#direct-email').href = `mailto:${email}`; }
  if ((whatsapp || email) && $('#contact-availability')) $('#contact-availability').textContent = 'Prepara tu consulta y elige cómo compartirla. Te confirmaremos disponibilidad, precio y entrega antes de encargar tu tarjeta.';
  $('#inquiry-form')?.addEventListener('input', event => {
    if (event.target.matches('input, textarea')) event.target.setCustomValidity('');
    invalidateInquiry();
  });
  $('#inquiry-form')?.addEventListener('change', invalidateInquiry);
  $('#inquiry-form')?.addEventListener('submit', event => {
    event.preventDefault();
    for (const [field, message] of [['#inquiry-name', 'Escribe tu nombre.'], ['#inquiry-message', 'Cuéntanos qué necesitas.']]) {
      $(field).setCustomValidity($(field).value.trim() ? '' : message);
    }
    if (!$('#inquiry-form').reportValidity()) return;
    const name = $('#inquiry-name').value.trim();
    const idea = $('#inquiry-message').value.trim();
    if (!name || !idea) { $('#inquiry-status').textContent = 'Escribe tu nombre y tu idea antes de continuar.'; return; }
    const company = $('#inquiry-company').value.trim();
    const text = `Hola, soy ${name}.${company ? `\nEmpresa: ${company}.` : ''}\n\nMe interesa: ${$('#inquiry-model').value}.\n\n${idea}\n\nMe gustaría conocer las opciones, el precio y la entrega en mano.`;
    $('#inquiry-text').value = text;
    $('#inquiry-result').hidden = false;
    $('#inquiry-status').textContent = 'Tu consulta está lista para copiar.';
    if (whatsapp) { $('#send-whatsapp').hidden = false; $('#send-whatsapp').href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`; }
    if (email) { $('#send-email').hidden = false; $('#send-email').href = `mailto:${email}?subject=${encodeURIComponent(`Consulta de tarjeta NFC · ${$('#inquiry-model').value}`)}&body=${encodeURIComponent(text)}`; }
    $('#inquiry-result').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'nearest' });
    $('#copy-inquiry').focus({ preventScroll: true });
  });
  $('#copy-inquiry')?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('#inquiry-text').value); $('#inquiry-status').textContent = 'Consulta copiada. Puedes pegarla en tu conversación o correo.'; }
    catch { $('#inquiry-text').focus(); $('#inquiry-text').select(); $('#inquiry-status').textContent = 'Seleccionamos la consulta. Utiliza Copiar en tu dispositivo.'; }
  });

  if ($('#inquiry-form')) {
    const params = new URLSearchParams(window.location.hash.slice(1));
    const model = models.find(item => item.id === params.get('modelo'));
    if (model) $('#inquiry-model').value = model.name;
    if (params.get('modelo') === 'otro') $('#inquiry-model').value = 'Otro enlace';
    if (params.get('modelo') === 'personalizada') {
      $('#inquiry-model').value = 'Diseño personalizado';
      const person = (params.get('persona') || '').trim().slice(0, 48);
      // "nombre" contenía la empresa en las demos anteriores; mantener esos enlaces.
      const business = (params.get('empresa') || params.get('nombre') || '').trim().slice(0, 48);
      const color = palette[params.get('color')]?.[2];
      $('#inquiry-name').value = person;
      $('#inquiry-company').value = business;
      $('#inquiry-message').value = `Me interesa una tarjeta con diseño personalizado${business ? ` para ${business}` : ''}.${color ? ` Me gusta el estilo en ${color}.` : ''}`;
    }
  }
  selectCatalogFilter(location.hash.slice(1));
})();
