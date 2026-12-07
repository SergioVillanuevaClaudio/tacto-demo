(() => {
  const button = document.querySelector('.share-profile');
  const status = document.querySelector('.share-status');
  if (!button || !status) return;

  // Compartir siempre el enlace público, también al probar el perfil en local.
  const profile = {
    title: 'Sergio Villanueva Claudio',
    text: 'Mis redes y mi contacto, en un solo lugar.',
    url: 'https://sergiovillanuevaclaudio.github.io/tacto-demo/sergio.html'
  };
  if (!navigator.share && !navigator.clipboard?.writeText) return;
  button.hidden = false;
  button.addEventListener('click', async () => {
    status.textContent = '';
    try {
      if (navigator.share) {
        await navigator.share(profile);
      } else {
        await navigator.clipboard.writeText(profile.url);
        status.textContent = 'Enlace copiado. Ya puedes compartirlo.';
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        status.textContent = 'No se ha podido compartir. Puedes copiar la dirección de la página.';
      }
    }
  });
})();
