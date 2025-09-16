// DENTRO DE: /js/tarefas.js
document.addEventListener('DOMContentLoaded', () => {
  const API_URL = '/api/tarefas';
  const DISCIPLINAS_API_URL = '/api/disciplinas';

  const container = document.getElementById('tarefas-container');
  const form = document.getElementById('formTarefas');
  const descricaoInput = document.getElementById('descricaoTarefa');
  const disciplinaSelect = document.getElementById('disciplinaSelect');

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

  function renderizarTarefas(tarefas) {
    container.innerHTML = '';
    if (tarefas.length === 0) {
      container.innerHTML = '<p class="empty-message">Nenhuma tarefa encontrada.</p>';
      return;
    }
    
    const pendentes = tarefas.filter(t => !t.concluida);
    const concluidas = tarefas.filter(t => t.concluida);

    [...pendentes, ...concluidas].forEach(tarefa => {
      const itemDiv = document.createElement('div');
      itemDiv.className = `list-item ${tarefa.concluida ? 'concluida' : ''}`;
      itemDiv.dataset.id = tarefa.id;
      itemDiv.dataset.descricao = tarefa.descricao;

      const statusIcon = tarefa.concluida ? ICONS.check : ICONS.square;
      const disciplinaTag = tarefa.disciplina_nome ? `<span class="item-tag">${tarefa.disciplina_nome}</span>` : '';

      itemDiv.innerHTML = `
        <div class="item-content">
          <button class="btn-icon btn-toggle-status" title="${tarefa.concluida ? 'Marcar como pendente' : 'Marcar como concluída'}">${statusIcon}</button>
          <div class="item-details">
            <span class="item-name">${tarefa.descricao}</span>
            ${disciplinaTag}
          </div>
        </div>
        <div class="item-actions">
          <button class="btn btn-sm btn-icon btn-edit" title="Editar tarefa">${ICONS.edit}</button>
          <button class="btn btn-sm btn-icon btn-outline btn-delete" title="Excluir tarefa">${ICONS.trash}</button>
        </div>
      `;
      container.appendChild(itemDiv);
    });
  }

  async function carregarErenderizar() {
    try {
      const tarefas = await fetchAPI(API_URL);
      renderizarTarefas(tarefas);
    } catch (error) {
      container.innerHTML = '<p class="error-message">Não foi possível carregar as tarefas.</p>';
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const descricao = descricaoInput.value.trim();
    const disciplina_id = disciplinaSelect.value;

    if (!descricao || !disciplina_id) {
      return showNotification('Selecione uma disciplina e digite a descrição.', 'info');
    }
    try {
      await fetchAPI(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ descricao, disciplina_id }),
      });
      form.reset();
      disciplinaSelect.value = "";
      await carregarErenderizar();
      showNotification('Tarefa adicionada com sucesso!', 'success');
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
        showNotification('Tarefa excluída.', 'info');
      } catch (error) { /* Erro já tratado */ }
    } else if (button.classList.contains('btn-edit')) {
      const descricaoAtual = listItem.dataset.descricao;
      const novaDescricao = prompt('Editar tarefa:', descricaoAtual);
      if (!novaDescricao || novaDescricao.trim() === '') return;
      try {
        await fetchAPI(`${API_URL}/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ descricao: novaDescricao.trim() }),
        });
        await carregarErenderizar();
        showNotification('Tarefa atualizada!', 'success');
      } catch (error) { /* Erro já tratado */ }
    } else if (button.classList.contains('btn-toggle-status')) {
      const isConcluida = listItem.classList.contains('concluida');
      try {
        await fetchAPI(`${API_URL}/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ concluida: !isConcluida }),
        });
        await carregarErenderizar();
      } catch (error) { /* Erro já tratado */ }
    }
  });

  // Inicialização
  carregarDisciplinas();
  carregarErenderizar();
});
