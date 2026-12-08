(() => {
  'use strict';

  const config = window.TACTO_CONFIG || {};
  const contactPage = document.body.dataset.static === 'true' ? 'contacto.html' : 'contacto.php';
  const personalPagesPath = document.body.dataset.static === 'true' ? 'paginas-personales.html' : 'paginas-personales.php';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const packPrices = JSON.parse($('#catalog-pricing').textContent);
  const biographyPrices = JSON.parse($('#biography-pricing').textContent);
  const money = value => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2 }).format(value);
  const icon = (name, className = 'icon') => `<svg class="${className}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const models = [
    { id: 'google', name: 'Google Reseñas', category: 'reviews', label: 'Reseñas y reputación', headline: 'Tu opinión<br>cuenta.', micro: 'LAS BUENAS EXPERIENCIAS SE COMPARTEN', bottom: 'Google Reseñas', theme: 'white', description: 'Pon el enlace de reseñas de tu negocio al alcance de un gesto.', detail: 'Facilita el acceso al formulario de reseñas de tu ficha de Google. El cliente abre el enlace y decide si quiere escribir y publicar su opinión.', note: 'Necesitaremos el enlace de reseñas de tu negocio. La tarjeta no genera ni publica valoraciones automáticamente.' },
    { id: 'instagram', name: 'Instagram', category: 'social', label: 'Redes sociales', headline: 'Nos vemos<br>en Instagram.', micro: 'TU CONTENIDO, MÁS CERCA', bottom: '@tunegocio', theme: 'instagram', description: 'Lleva a tus clientes a tu perfil, sin tener que buscar tu nombre.', detail: 'Conecta tu espacio físico con tu perfil de Instagram. Una forma sencilla de enseñar tus publicaciones, novedades y la personalidad de tu negocio.', note: 'Configuramos el enlace a tu perfil. Seguir la cuenta es una acción que decide el visitante.' },
    { id: 'tiktok', name: 'TikTok', category: 'social', label: 'Redes sociales', headline: 'Tu próximo<br>descubrimiento.', micro: 'DALE AL PLAY A TU NEGOCIO', bottom: 'Encuéntranos en TikTok', theme: 'tiktok', description: 'Abre tu perfil y da protagonismo a tus vídeos y a tu contenido.', detail: 'Haz que tus clientes lleguen a tu perfil de TikTok desde el mostrador, una visita o una conversación. Tú eliges la cuenta que abre la tarjeta.', note: 'El perfil se abrirá según la configuración del teléfono y las opciones de la plataforma.' },
    { id: 'linkedin', name: 'LinkedIn', category: 'social', label: 'Contacto profesional', headline: 'Las buenas<br>conexiones.', micro: 'SIGAMOS LA CONVERSACIÓN', bottom: 'Conecta en LinkedIn', theme: 'linkedin', description: 'Comparte tu perfil profesional en reuniones, visitas y eventos.', detail: 'Presenta tu perfil personal o la página de tu empresa sin dictar nombres ni buscar cuentas. La conexión profesional continúa desde el móvil de la otra persona.', note: 'Necesitaremos la dirección de tu perfil o página de LinkedIn. No envía invitaciones automáticamente.' },
    { id: 'whatsapp', name: 'WhatsApp', category: 'contact', label: 'Conversación directa', headline: 'Hablemos<br>por WhatsApp.', micro: 'DE UN TOQUE A UNA CONVERSACIÓN', bottom: 'Tu negocio, más cerca', theme: 'whatsapp', description: 'Facilita el acceso a un chat para consultas, citas o información.', detail: 'La tarjeta abre un enlace a tu WhatsApp. Podemos preparar un texto inicial para que el cliente tenga una forma sencilla de empezar la conversación.', note: 'El visitante debe tener acceso a WhatsApp y confirmar el envío de cualquier mensaje.' },
    { id: 'links', name: 'Varios enlaces', category: 'contact', label: 'Todo en un lugar', headline: 'Todo lo tuyo.<br>En un toque.', micro: 'UNA TARJETA, VARIAS POSIBILIDADES', bottom: 'Descubre nuestro mundo', theme: 'links', description: 'Reúne tus redes, ubicación y contacto en una página de enlaces.', detail: 'La tarjeta abre una página con varios destinos para que el visitante elija: redes, correo, ubicación o reseñas. Podemos configurar una página que ya tengas o crear tu biografía con uno de nuestros estilos.', note: 'El chip abre un único enlace a esa página. Sus funciones y posibles cuotas dependen de la plataforma elegida y se acuerdan contigo.' },
    { id: 'reservas', name: 'Reservas y citas', category: 'business', label: 'Tu próxima cita', headline: 'Tu próxima cita.<br>A un toque.', micro: 'RESERVA TU MOMENTO', bottom: 'Reservas y citas', theme: 'reservas', description: 'Acerca tu agenda a tus clientes: peluquería, barbería, estética o cualquier servicio con cita.', detail: 'La tarjeta abre tu página de reservas o el contacto para pedir cita. Desde su móvil, el cliente puede consultar las opciones y continuar con la reserva en el sistema que ya utilices.', note: 'Configuramos el enlace a tu agenda, web o WhatsApp. La gestión de horarios y la confirmación de citas corresponden a ese servicio; sus condiciones se revisan contigo.' },
    { id: 'carta', name: 'Carta digital', category: 'business', label: 'Hostelería', headline: 'La carta.<br>En tu móvil.', micro: 'SABOREA LO QUE VIENE', bottom: 'Carta digital', theme: 'carta', description: 'Tu carta de comidas y bebidas al alcance de un gesto. Para bares, restaurantes y cafeterías.', detail: 'La tarjeta abre la carta de tu negocio en una web o en un PDF publicado. Tus clientes pueden explorar platos, bebidas y precios desde su propio móvil, tanto en la mesa como en la barra.', note: 'Necesitaremos un enlace accesible a tu carta. Si mantienes la misma dirección al actualizarla, la tarjeta seguirá abriendo ese destino. El diseño o alojamiento de la carta se presupuesta aparte si lo necesitas.' }
  ];
  const personalColors = {
    white: { label: 'Blanco', bg: '#fcfbf8', fg: '#232829', accent: '#a4c73e' },
    graphite: { label: 'Grafito', bg: '#292a2e', fg: '#f7f5f0', accent: '#cbb4ed' },
    lime: { label: 'Lima', bg: '#d4ef91', fg: '#25351b', accent: '#617b2d' },
    sky: { label: 'Azul cielo', bg: '#bfe2f3', fg: '#254a5a', accent: '#477e95' },
    sand: { label: 'Arena', bg: '#eee4d3', fg: '#514534', accent: '#a08259' },
    peach: { label: 'Melocotón', bg: '#ffd2bc', fg: '#603d2e', accent: '#b16e50' },
    sage: { label: 'Salvia', bg: '#dce7dc', fg: '#304d3c', accent: '#6e9276' },
    navy: { label: 'Azul noche', bg: '#25384c', fg: '#f3f6fa', accent: '#b0d7ea' }
  };
  const personalDesigns = [
    { id: 'personal', name: 'Tarjeta personal', description: 'Tus redes, tu portfolio y tu contacto profesional, juntos o por separado. Un diseño vertical en ocho colores.', detail: 'Una tarjeta para presentarte a tu manera: compartir tus redes sociales, mostrar tus trabajos como portfolio o reunir teléfono, correo y web en una ficha de contacto profesional. Puedes combinar las tres opciones en una misma página. Adaptamos tu nombre y eliges entre ocho colores.' }
  ];
  models.push(...personalDesigns.map(model => ({ ...model, category: 'personal', label: 'Tarjeta personal vertical', note: 'El nombre de Sergio ilustra el diseño: lo adaptamos al tuyo. Configuramos el acceso a tu página de enlaces, portfolio o ficha de contacto. Si quieres incorporar tu logo o un diseño propio, podemos preparar una propuesta personalizada.' })));
  const finishes = new Map(models.map(model => [model.id, 'white']));
  let activeModel = null;
  let customColor = 'lime';
  const palette = { lime: ['#d4ef91', '#25351b', 'verde lima'], lavender: ['#d9d3f4', '#3d3256', 'lavanda'], peach: ['#ffd2bc', '#603d2e', 'melocotón'], sky: ['#bfe2f3', '#254a5a', 'azul cielo'], black: ['#25282a', '#f4f6ef', 'negro'] };

  function cardMarkup(model, finish = 'white') {
    if (model.category === 'personal') {
      const color = personalColors[finish] || personalColors.white;
      return `<div class="card-face personal-card personal-unified" style="--personal-bg:${color.bg};--personal-fg:${color.fg};--personal-accent:${color.accent}" aria-hidden="true"><div class="card-top"><span class="personal-initials">SVC</span>${icon('nfc')}</div><strong class="personal-fullname">Sergio<br>Villanueva<br>Claudio</strong><div class="personal-card-bottom"><span class="personal-tagline">Conectemos.</span><span class="personal-tap">Acerca tu móvil</span><div class="personal-networks">${icon('instagram')}${icon('tiktok')}${icon('linkedin')}</div></div></div>`;
    }
    const theme = finish === 'black' ? 'black' : model.theme;
    return `<div class="card-face theme-${theme}" aria-hidden="true"><div class="card-top">${icon(model.id, 'platform-icon')}${icon('nfc')}</div><div class="card-message"><span>${model.micro}</span><strong>${model.headline}</strong></div><div class="card-bottom"><span>Acerca tu móvil</span><span>${model.bottom}</span></div>${model.id === 'google' ? '<div class="google-stripe"></div>' : ''}</div>`;
  }

  function personalColorControls(selected) {
    return `<div class="personal-options"><span data-personal-color-label>Color: ${personalColors[selected].label}</span><div class="personal-color-selector" role="group" aria-label="Color de la tarjeta personal">${Object.entries(personalColors).map(([id, color]) => `<button type="button" data-personal-color="${id}" style="--swatch:${color.bg}" aria-label="Ver tarjeta personal en ${color.label}" aria-pressed="${id === selected}"><span></span></button>`).join('')}</div></div>`;
  }

  function renderCatalog(filter = 'all') {
    if (!$('#product-grid')) return;
    const visible = models.filter(model => filter === 'all' || model.category === filter);
    $('#product-grid').innerHTML = visible.map(model => `<article class="product" data-model="${model.id}"><button class="product-art art-${model.id}${model.category === 'personal' ? ' art-personal' : ''}" data-details="${model.id}" aria-label="Ver detalles de ${model.name}">${cardMarkup(model, finishes.get(model.id))}</button><div class="product-kicker"><span>${model.label}</span><span>${model.category === 'personal' ? 'Tu presentación digital' : 'Modelo estándar'}</span></div><h3><button class="product-title" data-details="${model.id}">${model.name}</button></h3><p class="product-description">${model.description}</p>${model.category === 'personal' || model.id === 'links' ? '<a class="personal-page-link" href="' + personalPagesPath + '">Ver modelos de página personal</a>' : ''}<div class="product-price"><strong>${money(packPrices[1])}</strong><span>1 tarjeta · <a href="#packs">Ver packs</a></span></div><div class="product-actions${model.category === 'personal' ? ' personal-product-actions' : ''}"><div class="product-links"><button class="product-details" data-details="${model.id}" aria-label="Ver ficha de ${model.name}">Ver detalles</button><button class="product-consult" data-consult="${model.id}" aria-label="Consultar el modelo ${model.name}">Consultar</button></div>${model.category === 'personal' ? personalColorControls(finishes.get('personal')) : `<div class="finish-selector" role="group" aria-label="Vista de ${model.name}"><button data-finish="white" aria-label="Ver ${model.name} en claro" aria-pressed="${finishes.get(model.id) === 'white'}"><span class="finish-light"></span></button><button data-finish="black" aria-label="Ver ${model.name} en negro" aria-pressed="${finishes.get(model.id) === 'black'}"><span class="finish-dark"></span></button></div>`}</div></article>`).join('');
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

  document.addEventListener('click', event => {
    const swatch = event.target.closest('[data-personal-color]');
    const color = swatch?.dataset.personalColor;
    if (!personalColors[color]) return;
    finishes.set('personal', color);
    const personalArticle = $('.product[data-model="personal"]');
    if (personalArticle) $('.product-art', personalArticle).innerHTML = cardMarkup(models.find(model => model.id === 'personal'), color);
    if (activeModel?.id === 'personal' && $('#product-dialog').open) updateDialogArt(color);
    $$('[data-personal-color]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.personalColor === color)));
    $$('[data-personal-color-label]').forEach(label => { label.textContent = `Color: ${personalColors[color].label}`; });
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
    finishes.set(activeModel.id, finish);
    const article = $(`.product[data-model="${activeModel.id}"]`);
    if (article) {
      $('.product-art', article).innerHTML = cardMarkup(activeModel, finish);
      $$('[data-finish]', article).forEach(button => button.setAttribute('aria-pressed', String(button.dataset.finish === finish)));
    }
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
    $('#dialog-page-examples').hidden = activeModel.category !== 'personal' && activeModel.id !== 'links';
    $('#dialog-note').textContent = activeModel.note;
    $('.detail-finish').hidden = activeModel.category === 'personal';
    $('#dialog-personal-options').hidden = activeModel.category !== 'personal';
    $('#dialog-personal-options').innerHTML = activeModel.category === 'personal' ? personalColorControls(finishes.get('personal')) : '';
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
  function isCollectionInquiry() {
    const value = $('#inquiry-model').value;
    return models.some(model => model.name === value) || ['Combinar varios modelos', 'Quiero que me orientéis'].includes(value);
  }
  function isPageInquiry() {
    return ['Página personal de enlaces', 'Tarjeta personal + página de enlaces'].includes($('#inquiry-model').value);
  }
  function updateInquiryPricing() {
    if (!$('#inquiry-form')) return;
    const collection = isCollectionInquiry() || $('#inquiry-model').value === 'Tarjeta personal + página de enlaces';
    const quantity = $('#inquiry-pack').value;
    const bundle = $('#inquiry-model').value === 'Tarjeta personal + página de enlaces';
    for (const option of $('#inquiry-pack').options) {
      if (!Object.hasOwn(packPrices, option.value)) continue;
      const label = option.value === '1' ? '1 tarjeta' : `${option.value} tarjetas`;
      option.textContent = bundle ? option.value === '1' ? `${label} + biografía · ${money(biographyPrices.cardAndPage)}` : `${label} + biografía · a confirmar` : `${label} · ${money(packPrices[option.value])}`;
    }
    $('#inquiry-pack-field').hidden = !collection;
    $('#inquiry-pack-summary').textContent = !collection
      ? 'Cuéntanos tu idea y te preparamos un presupuesto a medida.'
      : Object.hasOwn(packPrices, quantity)
        ? `${quantity === '1' ? '1 tarjeta' : `${quantity} tarjetas`} · ${money(packPrices[quantity])} en total. Puedes combinar modelos; entrega conjunta en mano.`
        : 'Indica la cantidad y los modelos en tu idea. Te proponemos un pack para ese pedido.';
    if (isPageInquiry()) {
      $('#inquiry-pack-summary').textContent = collection
        ? quantity === '1'
          ? `Tarjeta + creación de biografía: ${money(biographyPrices.cardAndPage)}. Incluye una tarjeta y una página adaptada. Publicación a acordar.`
          : `El pack de ${money(biographyPrices.cardAndPage)} incluye una tarjeta y una página. Para la cantidad elegida te confirmamos el presupuesto conjunto.`
        : `Creación de tu biografía: ${money(biographyPrices.page)}. Adaptación de una plantilla, hasta ${biographyPrices.maxLinks} enlaces y una ronda de correcciones. Publicación a acordar.`;
    }
    const examples = {
      '2': 'Por ejemplo: 1 de Google Reseñas y 1 de Instagram. Cuéntanos los enlaces y colores que necesitas…',
      '4': 'Por ejemplo: 2 de Google Reseñas, 1 de Instagram y 1 de reservas. Cuéntanos los enlaces y colores que necesitas…',
      '10': 'Por ejemplo: 4 de Google Reseñas, 4 de carta digital y 2 de Instagram. Cuéntanos los enlaces y colores que necesitas…'
    };
    $('#inquiry-message').placeholder = collection && quantity !== '1'
      ? examples[quantity] || 'Cuántas tarjetas necesitas, qué modelos quieres combinar y qué enlaces o colores llevará cada una…'
      : 'Qué modelo te interesa, para quién es y qué enlace quieres abrir…';
    if (isPageInquiry()) $('#inquiry-message').placeholder = 'Estilo de página, nombre o marca, enlaces y lo que te gustaría adaptar…';
  }
  function setInterest(value, custom = false) {
    if (!$('#inquiry-form')) {
      const id = models.find(model => model.name === value)?.id || (custom ? 'personalizada' : 'otro');
      const params = new URLSearchParams({ modelo: id });
      if (id === 'personal') params.set('color', finishes.get('personal'));
      else if (models.some(model => model.id === id)) params.set('acabado', finishes.get(id));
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
    updateInquiryPricing();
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
    const color = $('#inquiry-model').value === 'Tarjeta personal' ? personalColors[$('#inquiry-personal-color').value]?.label : '';
    const finish = !$('#inquiry-finish-field').hidden ? $('#inquiry-finish').selectedOptions[0].textContent : '';
    const quantity = $('#inquiry-pack').value;
    const pack = (isCollectionInquiry() || $('#inquiry-model').value === 'Tarjeta personal + página de enlaces') ? Object.hasOwn(packPrices, quantity)
      ? `\nCantidad: ${quantity === '1' ? '1 tarjeta' : `${quantity} tarjetas`}.${isPageInquiry() && quantity === '1' ? '' : `\nPrecio de las tarjetas: ${money(packPrices[quantity])}.`}\nModelos combinables, con entrega conjunta en mano.`
      : '\nCantidad: otra cantidad, detallada en mi idea.' : '';
    const pageBudget = !isPageInquiry() ? '' : $('#inquiry-model').value === 'Tarjeta personal + página de enlaces'
      ? quantity === '1' ? `\nTarjeta + creación de biografía: ${money(biographyPrices.cardAndPage)}.` : `\nEl pack de ${money(biographyPrices.cardAndPage)} incluye una tarjeta y una página; presupuesto conjunto para esta cantidad a confirmar.`
      : `\nCreación de biografía: ${money(biographyPrices.page)}.`;
    const ending = isPageInquiry() ? 'Me gustaría concretar el diseño de la página, los contenidos, su publicación y el presupuesto.' : 'Me gustaría concretar los modelos, los enlaces y la entrega en mano.';
    const text = `Hola, soy ${name}.${company ? `\nEmpresa: ${company}.` : ''}\n\nMe interesa: ${$('#inquiry-model').value}.${color ? `\nColor: ${color}.` : ''}${finish ? `\nAcabado: ${finish}.` : ''}${pack}${pageBudget}\n\n${idea}\n\n${ending}`;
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
    const legacy = { 'personal-esencial': 'white', 'personal-elegante': 'graphite', 'personal-creativa': 'white' };
    const model = models.find(item => item.id === (Object.hasOwn(legacy, params.get('modelo')) ? 'personal' : params.get('modelo')));
    if (model) $('#inquiry-model').value = model.name;
    if (params.get('modelo') === 'mixto') $('#inquiry-model').value = 'Combinar varios modelos';
    const requestedPack = params.get('pack');
    if (Object.hasOwn(packPrices, requestedPack) || requestedPack === 'other') $('#inquiry-pack').value = requestedPack;
    $('#inquiry-personal-color').innerHTML = Object.entries(personalColors).map(([id, color]) => `<option value="${id}">${color.label}</option>`).join('');
    const requestedColor = params.get('color') || (Object.hasOwn(legacy, params.get('modelo')) ? legacy[params.get('modelo')] : 'white');
    if (Object.hasOwn(personalColors, requestedColor)) $('#inquiry-personal-color').value = requestedColor;
    if (['white', 'black'].includes(params.get('acabado'))) $('#inquiry-finish').value = params.get('acabado');
    const updateColorField = () => {
      $('#inquiry-personal-color-field').hidden = $('#inquiry-model').value !== 'Tarjeta personal';
      $('#inquiry-finish-field').hidden = !models.some(item => item.name === $('#inquiry-model').value && item.category !== 'personal');
    };
    $('#inquiry-model').addEventListener('change', updateColorField);
    $('#inquiry-model').addEventListener('change', updateInquiryPricing);
    $('#inquiry-pack').addEventListener('change', updateInquiryPricing);
    updateColorField();
    if (params.get('modelo') === 'otro') $('#inquiry-model').value = 'Otro enlace';
    if (params.get('modelo') === 'personalizada') {
      $('#inquiry-model').value = 'Diseño personalizado';
      const person = (params.get('persona') || '').trim().slice(0, 48);
      // "nombre" contenía la empresa en las demos anteriores; mantener esos enlaces.
      const business = (params.get('empresa') || params.get('nombre') || '').trim().slice(0, 48);
      const color = Object.hasOwn(palette, params.get('color')) ? palette[params.get('color')][2] : '';
      $('#inquiry-name').value = person;
      $('#inquiry-company').value = business;
      $('#inquiry-message').value = `Me interesa una tarjeta con diseño personalizado${business ? ` para ${business}` : ''}.${color ? ` Me gusta el estilo en ${color}.` : ''}`;
    }
    if (['pagina-personal', 'tarjeta-pagina'].includes(params.get('modelo'))) {
      $('#inquiry-model').value = params.get('modelo') === 'tarjeta-pagina' ? 'Tarjeta personal + página de enlaces' : 'Página personal de enlaces';
      const style = { esencial: 'Esencial', editorial: 'Editorial', contraste: 'Contraste' }[params.get('estilo')];
      const accent = { lima: 'Lima', lavanda: 'Lavanda', azul: 'Azul', melocoton: 'Melocotón' }[params.get('acento')];
      const channelLabels = { instagram: 'Instagram', linkedin: 'LinkedIn', phone: 'teléfono', web: 'web', portfolio: 'portfolio', whatsapp: 'WhatsApp', tiktok: 'TikTok', email: 'correo' };
      const channels = [...new Set((params.get('enlaces') || '').split(','))].filter(id => Object.hasOwn(channelLabels, id)).map(id => channelLabels[id]);
      const displayName = (params.get('persona') || '').trim().slice(0, 56);
      const bio = (params.get('presentacion') || '').trim().slice(0, 100);
      $('#inquiry-message').value = ['Me interesa crear una página personal de enlaces.', style ? `Estilo: ${style}.` : '', displayName ? `Nombre o marca visible: ${displayName}.` : '', bio ? `Presentación: ${bio}` : '', accent ? `Color de la página: ${accent}.` : '', channels.length ? `Enlaces: ${channels.join(', ')}.` : '', params.get('modelo') === 'tarjeta-pagina' ? 'También necesito una tarjeta NFC.' : 'Quiero consultar la creación de la página.'].filter(Boolean).join('\n');
    }
    updateColorField();
    updateInquiryPricing();
  }
  selectCatalogFilter(location.hash.slice(1));
  // El catálogo se dibuja con JS: situar el enlace profundo cuando ya ocupa su altura final.
  if ($('#packs') && location.hash === '#packs') {
    document.fonts.ready.then(() => {
      if (location.hash === '#packs') $('#packs').scrollIntoView({ behavior: 'instant', block: 'start' });
    });
  }
})();
