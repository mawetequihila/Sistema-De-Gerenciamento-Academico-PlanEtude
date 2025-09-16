// DENTRO DE: /js/ra-scanner.js
document.addEventListener('DOMContentLoaded', () => {
  const sceneEl = document.querySelector('a-scene');
  const markerEl = document.querySelector('a-marker');
  const infoCardEl = document.getElementById('info-card');
  
  // Elementos do cartão que vamos atualizar
  const disciplinaNomeEl = document.getElementById('card-disciplina-nome');
  const proximaProvaEl = document.getElementById('card-proxima-prova');
  const tarefasPendentesEl = document.getElementById('card-tarefas-pendentes');

  // --- ASSOCIAÇÃO MARCADOR -> ID DA DISCIPLINA ---
  // Este é o ponto crucial. Mapeamos o nome do ficheiro do marcador ao ID da disciplina no seu DB.
  // Adicione mais marcadores e IDs aqui conforme necessário.
  const marcadores = {
    'pattern-cubo.patt': 4, // Exemplo: pattern-cubo.patt corresponde à disciplina com ID 4
    'marcador-historia.patt': 2,   // Exemplo: marcador-historia.patt corresponde à disciplina com ID 2
    // Adicione os seus outros marcadores aqui...
  };

  // Função para buscar o resumo da API
  async function fetchResumo(disciplinaId) {
    try {
      const response = await fetch(`/api/disciplinas/${disciplinaId}/resumo`);
      if (!response.ok) {
        throw new Error('Não foi possível carregar o resumo.');
      }
      return await response.json();
    } catch (error) {
      console.error(error);
      // Retorna um objeto de erro para ser tratado na UI
      return { error: error.message };
    }
  }

  // Função para atualizar o cartão de informações
  function atualizarInfoCard(resumo, disciplinaId) {
    if (!resumo || resumo.error) {
      disciplinaNomeEl.textContent = `Erro ao carregar dados para ID ${disciplinaId}`;
      proximaProvaEl.textContent = 'N/A';
      tarefasPendentesEl.textContent = 'N/A';
      return;
    }

    // Preenche o nome da disciplina (você pode querer buscar isto também, mas por agora usamos o ID)
    disciplinaNomeEl.textContent = `Resumo da Disciplina #${disciplinaId}`; // Pode ser melhorado
    
    // Formata a data da próxima prova
    if (resumo.proximaProva) {
      const data = new Date(resumo.proximaProva);
      proximaProvaEl.textContent = data.toLocaleDateString('pt-PT', { day: '2-digit', month: 'long', year: 'numeric' });
    } else {
      proximaProvaEl.textContent = 'Nenhuma prova agendada';
    }

    // Preenche o número de tarefas pendentes
    tarefasPendentesEl.textContent = resumo.tarefasPendentes;
  }

  // --- LÓGICA PRINCIPAL DE DETEÇÃO ---
  
  // Quando o marcador é encontrado
  markerEl.addEventListener('markerFound', async (event) => {
    console.log('Marcador encontrado!', event.target.id);
    
    // Obtém o nome do ficheiro .patt a partir do URL do marcador
    const markerUrl = markerEl.getAttribute('url');
    const markerFile = markerUrl.split('/').pop(); // Extrai "marcador-matematica.patt"

    // Encontra o ID da disciplina correspondente
    const disciplinaId = marcadores[markerFile];

    if (disciplinaId) {
      // Se encontrámos um ID, buscamos os dados
      infoCardEl.classList.add('visible'); // Mostra o cartão
      disciplinaNomeEl.textContent = 'A carregar...'; // Feedback imediato
      
      const resumo = await fetchResumo(disciplinaId);
      atualizarInfoCard(resumo, disciplinaId);
    } else {
      // Se o marcador não está no nosso mapeamento
      disciplinaNomeEl.textContent = 'Marcador não reconhecido';
      proximaProvaEl.textContent = 'N/A';
      tarefasPendentesEl.textContent = 'N/A';
      infoCardEl.classList.add('visible');

    }
  });

  // Quando o marcador é perdido
  markerEl.addEventListener('markerLost', () => {
    console.log('Marcador perdido!');
    infoCardEl.classList.remove('visible'); // Esconde o cartão
  });
});