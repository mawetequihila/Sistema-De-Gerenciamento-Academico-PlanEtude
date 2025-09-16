// DENTRO DE: /js/provas.js

document.addEventListener('DOMContentLoaded', () => {
  const API_URL = '/api/provas';
  const DISCIPLINAS_API_URL = '/api/disciplinas';

  // Elementos da UI
  const container = document.getElementById('provas-container');
  const form = document.getElementById('formProvas');
  const nomeInput = document.getElementById('nomeProva');
  const dataInput = document.getElementById('dataProva');
  const disciplinaSelect = document.getElementById('disciplinaSelect');

  // --- FUNÇÕES DE API ---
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

  // --- LÓGICA DE RENDERIZAÇÃO E CARREGAMENTO ---
  async function carregarDisciplinas() {
    try {
      const disciplinas = await fetchAPI(DISCIPLINAS_API_URL);
      disciplinas.forEach(d => {
        const option = document.createElement('option');
        option.value = d.id;
        option.textContent = d.nome;
        disciplinaSelect.appendChild(option);
      });
    } catch (error) {
      showNotification('Não foi possível carregar as disciplinas.', 'error');
    }
  }

  function renderizarProvas(provas) {
    container.innerHTML = '';
    if (provas.length === 0) {
      container.innerHTML = '<p class="empty-message">Nenhuma prova agendada.</p>';
      return;
    }

    provas.forEach(prova => {
      const itemDiv = document.createElement('div');
      itemDiv.className = 'list-item';
      itemDiv.dataset.id = prova.id;
      itemDiv.dataset.nome = prova.nome;
      itemDiv.dataset.data = prova.data.split('T')[0]; // Formato AAAA-MM-DD

      const dataFormatada = new Date(prova.data).toLocaleDateString('pt-PT', { day: '2-digit', month: 'long', year: 'numeric' });
      const disciplinaTag = prova.disciplina_nome ? `<span class="item-tag">${prova.disciplina_nome}</span>` : '';

      itemDiv.innerHTML = `
        <div class="item-content">
          <span class="item-icon">📅</span>
          <div class="item-details">
            <span class="item-name">${prova.nome} - <strong>${dataFormatada}</strong></span>
            ${disciplinaTag}
          </div>
        </div>
        <div class="item-actions">
          <button class="btn btn-sm btn-icon btn-edit" title="Editar prova">${ICONS.edit}</button>
          <button class="btn btn-sm btn-icon btn-outline btn-delete" title="Excluir prova">${ICONS.trash}</button>
        </div>
      `;
      container.appendChild(itemDiv);
    });
  }

  async function carregarErenderizar() {
    try {
      const provas = await fetchAPI(API_URL);
      renderizarProvas(provas);
    } catch (error) {
      container.innerHTML = '<p class="error-message">Não foi possível carregar as provas.</p>';
    }
  }

  // --- MANIPULADORES DE EVENTOS ---
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nome = nomeInput.value.trim();
    const data = dataInput.value;
    const disciplina_id = disciplinaSelect.value;

    if (!nome || !data || !disciplina_id) {
      return showNotification('Todos os campos são obrigatórios.', 'info');
    }
    try {
      await fetchAPI(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, data, disciplina_id }),
      });
      form.reset();
      disciplinaSelect.value = "";
      await carregarErenderizar();
      showNotification('Prova adicionada com sucesso!', 'success');
    } catch (error) { /* Erro já tratado */ }
  });

  container.addEventListener('click', async (e) => {
    const button = e.target.closest('button');
    if (!button) return;
    const listItem = button.closest('.list-item');
    if (!listItem) return;
    const id = listItem.dataset.id;

    if (button.classList.contains('btn-delete')) {
      if (!confirm('Tem a certeza?')) return;
      try {
        await fetchAPI(`${API_URL}/${id}`, { method: 'DELETE' });
        await carregarErenderizar();
        showNotification('Prova excluída.', 'info');
      } catch (error) { /* Erro já tratado */ }
    } else if (button.classList.contains('btn-edit')) {
      const nomeAtual = listItem.dataset.nome;
      const dataAtual = listItem.dataset.data;
      const novoNome = prompt('Editar nome da prova:', nomeAtual);
      const novaData = prompt('Editar data da prova (AAAA-MM-DD):', dataAtual);
      
      if (!novoNome || !novaData) return;
      try {
        await fetchAPI(`${API_URL}/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nome: novoNome.trim(), data: novaData }),
        });
        await carregarErenderizar();
        showNotification('Prova atualizada!', 'success');
      } catch (error) { /* Erro já tratado */ }
    }
  });

  // Inicialização
  carregarDisciplinas();
  carregarErenderizar();
});
