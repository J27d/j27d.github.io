  document.querySelectorAll('.creds-copy').forEach(function (boton) {
    boton.addEventListener('click', async function () {
      var texto = boton.dataset.copy;
      try {
        await navigator.clipboard.writeText(texto);
      } catch (error) {
        var area = document.createElement('textarea');
        area.value = texto;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        try { document.execCommand('copy'); } catch (e) {}
        area.remove();
      }
      boton.dataset.copied = 'true';
      var aviso = boton.querySelector('.sr-only');
      if (aviso) { aviso.textContent = 'Copiado'; }
      setTimeout(function () {
        boton.dataset.copied = 'false';
        if (aviso) { aviso.textContent = ''; }
      }, 1800);
    });
  });