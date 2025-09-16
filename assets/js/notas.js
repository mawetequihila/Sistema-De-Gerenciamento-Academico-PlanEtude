// /js/notas.js

document.addEventListener('DOMContentLoaded', () => {
  const API_BASE_URL = '/api';
  const USUARIO_ID = 1; // Simulação de utilizador logado

  // Elementos da UI
  const disciplinaSelect = document.getElementById('disciplinaSelect');
  const notasContent = document.getElementById('notas-content');
  let notaAtual = null;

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

 const icons = {
    edit: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>`,
    trash: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>`,
    add: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`,
    save: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg>`
  };

  // --- FUNÇÕES DE RENDERIZAÇÃO (COM ÍCONES SVG ) ---

  function renderizarModoVisualizacao() {
    const disciplinaNome = disciplinaSelect.options[disciplinaSelect.selectedIndex].text;
    if (notaAtual) {
      const p1 = parseFloat(notaAtual.p1) || 0;
      const p2 = parseFloat(notaAtual.p2) || 0;
      const media = ((p1 + p2) / 2).toFixed(1);
      notasContent.innerHTML = `
        <div class="resultado-box">
          <h3>${disciplinaNome}</h3>
          <div class="resultado-item"><span>P1:</span> <strong>${p1}</strong></div>
          <div class="resultado-item"><span>P2:</span> <strong>${p2}</strong></div>
          <div class="resultado-item media"><span>Média:</span> <strong>${media}</strong></div>
        </div>
        <div class="item-actions">
          <button class="btn btn-edit">${icons.edit} Editar Notas</button>
          <button class="btn btn-outline btn-delete">${icons.trash} Excluir</button>
        </div>
      `;
    } else {
      notasContent.innerHTML = `
        <div class="resultado-box">
          <h3>${disciplinaNome}</h3>
          <p class="empty-message">Nenhuma nota cadastrada.</p>
        </div>
        <div class="item-actions">
          <button class="btn btn-add">${icons.add} Adicionar Notas</button>
        </div>
      `;
    }
  }

  function renderizarModoEdicao() {
    const p1 = notaAtual ? (parseFloat(notaAtual.p1) || '') : '';
    const p2 = notaAtual ? (parseFloat(notaAtual.p2) || '') : '';
    notasContent.innerHTML = `
      <form id="formNotas" class="form-inline-vertical">
        <div class="form-group">
          <label for="notaP1">Nota P1:</label>
          <input type="number" id="notaP1" value="${p1}" placeholder="0.0" min="0" max="20" step="0.1" required />
        </div>
        <div class="form-group">
          <label for="notaP2">Nota P2:</label>
          <input type="number" id="notaP2" value="${p2}" placeholder="0.0" min="0" max="20" step="0.1" required />
        </div>
        <div class="item-actions">
          <button type="submit" class="btn btn-save">${icons.save} Salvar</button>
          <button type="button" class="btn btn-outline btn-cancel">Cancelar</button>
        </div>
      </form>
    `;
  }

  // --- LÓGICA PRINCIPAL ---
  async function carregarDisciplinas() {
    try {
      const disciplinas = await fetchAPI(`${API_BASE_URL}/disciplinas`);
      disciplinaSelect.innerHTML = '<option value="">-- Selecione uma disciplina --</option>';
      disciplinas.forEach(d => disciplinaSelect.add(new Option(d.nome, d.id)));
    } catch (error) {
      notasContent.innerHTML = '<p class="error-message">Não foi possível carregar as disciplinas.</p>';
    }
  }

  async function carregarNotasDaDisciplina() {
    const disciplinaId = disciplinaSelect.value;
    if (!disciplinaId) {
      notasContent.innerHTML = '<p class="empty-message">Selecione uma disciplina para começar.</p>';
      return;
    }
    try {
      const notas = await fetchAPI(`${API_BASE_URL}/notas?usuario_id=${USUARIO_ID}&disciplina_id=${disciplinaId}`);
      notaAtual = notas.length > 0 ? notas[0] : null;
      renderizarModoVisualizacao();
    } catch (error) {
      notasContent.innerHTML = '<p class="error-message">Não foi possível carregar as notas.</p>';
    }
  }

  // --- MANIPULADORES DE EVENTOS COM NOTIFICAÇÕES ---
  disciplinaSelect.addEventListener('change', carregarNotasDaDisciplina);

  notasContent.addEventListener('click', async (e) => {
    const target = e.target;
    if (target.classList.contains('btn-edit') || target.classList.contains('btn-add')) {
      renderizarModoEdicao();
    }
    if (target.classList.contains('btn-cancel')) {
      renderizarModoVisualizacao();
    }
    if (target.classList.contains('btn-delete')) {
      if (!notaAtual || !confirm('Tem a certeza que deseja excluir estas notas?')) return;
      try {
        await fetchAPI(`${API_BASE_URL}/notas/${notaAtual.id}`, { method: 'DELETE' });
        showNotification('Notas excluídas com sucesso.', 'info');
        await carregarNotasDaDisciplina();
      } catch (error) { /* Erro já tratado pelo fetchAPI */ }
    }
  });

  notasContent.addEventListener('submit', async (e) => {
    if (e.target.id === 'formNotas') {
      e.preventDefault();
      const form = e.target;
      const p1 = parseFloat(form.querySelector('#notaP1').value);
      const p2 = parseFloat(form.querySelector('#notaP2').value);

      if (isNaN(p1) || isNaN(p2) || p1 < 0 || p1 > 20 || p2 < 0 || p2 > 20) {
        showNotification('Por favor, insira notas válidas entre 0 e 20.', 'info');
        return;
      }

      const body = { usuario_id: USUARIO_ID, disciplina_id: disciplinaSelect.value, p1, p2 };
      const isUpdating = !!notaAtual;
      const method = isUpdating ? 'PUT' : 'POST';
      const url = isUpdating ? `${API_BASE_URL}/notas/${notaAtual.id}` : `${API_BASE_URL}/notas`;

      try {
        await fetchAPI(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
        showNotification(isUpdating ? 'Notas atualizadas com sucesso!' : 'Notas salvas com sucesso!', 'success');
        await carregarNotasDaDisciplina();
      } catch (error) { /* Erro já tratado pelo fetchAPI */ }
    }
  });

  // Carregamento inicial
  carregarDisciplinas();
});