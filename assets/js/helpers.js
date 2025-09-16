// /js/helpers.js

/**
 * Mostra uma notificação na tela.
 * @param {string} message - A mensagem a ser exibida.
 * @param {string} [type='info'] - O tipo de notificação ('success', 'error', ou 'info').
 */
function showNotification(message, type = 'info') {
  const options = {
    text: message,
    duration: 3000,
    gravity: "top",
    position: "right",
    stopOnFocus: true,
    style: {
      borderRadius: "8px",
      boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
    }
  };

  switch (type) {
    case 'success':
      options.style.background = "linear-gradient(to right, #00b09b, #96c93d)";
      break;
    case 'error':
      options.style.background = "linear-gradient(to right, #E74C3C, #C0392B)";
      break;
    default: // info
      options.style.background = "linear-gradient(to right, #4F9CF9, #3498DB)";
      break;
  }

  function setButtonLoading(button, loadingText = '') {
  button.disabled = true;
  button.classList.add('loading');
  // Guarda o texto original para restaurá-lo depois
  button.dataset.originalText = button.innerHTML;
  button.innerHTML = `<span class="spinner"></span> ${loadingText}`;
}

/**
 * Restaura um botão ao seu estado original.
 * @param {HTMLButtonElement} button - O elemento do botão.
 */
function resetButtonState(button) {
  button.disabled = false;
  button.classList.remove('loading');
  // Restaura o texto original que guardámos
  if (button.dataset.originalText) {
    button.innerHTML = button.dataset.originalText;
  }
}

  Toastify(options).showToast();

}

const ICONS = {
  check: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`, // Cole aqui o SVG completo
  square: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect></svg>`,
  edit: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>`,
  trash: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>`
};

function setButtonLoading(button, isLoading, defaultText = '') {
  if (!button) return;

  if (isLoading) {
    // Guarda o texto original do botão se ainda não foi guardado
    if (!button.dataset.originalText) {
      button.dataset.originalText = button.innerHTML;
    }
    // Cria o spinner
    const spinner = document.createElement('span');
    spinner.className = 'spinner'; // Usamos a classe CSS que já definimos
    // Limpa o botão e adiciona o spinner
    button.innerHTML = '';
    button.appendChild(spinner);
    button.disabled = true;
    button.classList.add('loading');
  } else {
    // Restaura o texto original do botão
    button.innerHTML = defaultText || button.dataset.originalText || 'Ação';
    button.disabled = false;
    button.classList.remove('loading');
  }
}