// /js/disciplinas.js

document.addEventListener('DOMContentLoaded', () => {
  const API_URL = '/api/disciplinas';

  // Elementos da UI
  const container = document.getElementById('disciplinas-container');
  const form = document.getElementById('formAdicionar');
  const nomeInput = document.getElementById('novaDisciplinaNome');

  // --- FUNÇÕES DE API COM NOTIFICAÇÕES INTEGRADAS ---
  async function fetchAPI(url, options = {}) {
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Erro ${response.status}`);
      }
      if (response.status === 204) return null;
      return await response.json();
    } catch (error) {
      showNotification(`Erro: ${error.message}`, 'error');
      throw error;
    }
  }

// --- FUNÇÃO DE RENDERIZAÇÃO COM ÍCONES SVG ---
  function renderizarDisciplinas(disciplinas) {
    container.innerHTML = '';
    if (disciplinas.length === 0) {
      container.innerHTML = '<p class="empty-message">Nenhuma disciplina cadastrada.</p>';
      return;
    }

    // Ícones SVG da biblioteca Feather Icons
    const icons = {
      book: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`,
      edit: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>`,
      trash: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>`
    };
    
    disciplinas.forEach(disciplina => {
      const itemDiv = document.createElement('div' );
      itemDiv.className = 'list-item';
      itemDiv.dataset.id = disciplina.id;
      itemDiv.dataset.nome = disciplina.nome;

      itemDiv.innerHTML = `
        <div class="item-content">
          <span class="item-icon">${icons.book}</span>
          <span class="item-name">${disciplina.nome}</span>
        </div>
        <div class="item-actions">
          <button class="btn btn-sm btn-icon btn-edit" title="Editar disciplina">${icons.edit}</button>
          <button class="btn btn-sm btn-icon btn-outline btn-delete" title="Excluir disciplina">${icons.trash}</button>
        </div>
      `;
      container.appendChild(itemDiv);
    });
  }


  // --- FUNÇÃO PRINCIPAL DE CARREGAMENTO ---
  async function carregarErenderizar() {
    try {
      const disciplinas = await fetchAPI(API_URL);
      renderizarDisciplinas(disciplinas);
    } catch (error) {
      container.innerHTML = '<p class="error-message">Não foi possível carregar as disciplinas.</p>';
    }
  }

  // --- MANIPULADORES DE EVENTOS COM NOTIFICAÇÕES ---

  // Adicionar uma nova disciplina
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nome = nomeInput.value.trim();
    if (!nome) {
      showNotification('Por favor, insira o nome da disciplina.', 'info');
      return;
    }
    try {
      await fetchAPI(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome }),
      });
      form.reset();
      await carregarErenderizar();
      showNotification('Disciplina adicionada com sucesso!', 'success');
    } catch (error) { /* Erro já tratado pelo fetchAPI */ }
  });

  // Lidar com cliques nos botões da lista (Delegação de Eventos)
  container.addEventListener('click', async (e) => {
    const target = e.target;
    const listItem = target.closest('.list-item');
    if (!listItem) return;

    const id = listItem.dataset.id;

    // Botão de Excluir
    if (target.classList.contains('btn-delete')) {
      if (!confirm('Tem a certeza que deseja excluir esta disciplina? As notas associadas também podem ser afetadas.')) return;
      try {
        await fetchAPI(`${API_URL}/${id}`, { method: 'DELETE' });
        await carregarErenderizar();
        showNotification('Disciplina excluída.', 'info');
      } catch (error) { /* Erro já tratado */ }
    }

    // Botão de Editar
    if (target.classList.contains('btn-edit')) {
      const nomeAtual = listItem.dataset.nome;
      const novoNome = prompt('Editar nome da disciplina:', nomeAtual);
      if (!novoNome || novoNome.trim() === '') return;

      try {
        await fetchAPI(`${API_URL}/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nome: novoNome.trim() }),
        });
        await carregarErenderizar();
        showNotification('Disciplina atualizada!', 'success');
      } catch (error) { /* Erro já tratado */ }
    }
  });

  // Carregamento inicial
  carregarErenderizar();
});


