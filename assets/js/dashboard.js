// /js/dashboard.js

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // 1. CONFIGURAÇÃO E CONSTANTES GLOBAIS
  // ==========================================================================
  const API_URL = '/api';
  let gaugeChartInstance = null;

  const ICONS = {
    notas: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15.23 21.12c-1.24.38-2.52.38-3.76 0l-4.12-1.28a2 2 0 0 1-1.28-1.88V8.08a2 2 0 0 1 1.28-1.88l4.12-1.28c1.24-.38 2.52-.38 3.76 0l4.12 1.28a2 2 0 0 1 1.28 1.88v8.08a2 2 0 0 1-1.28 1.88l-4.12 1.28z"></path><path d="m10 9 2 2 2-2"></path><path d="m12 17-2-2 2-2"></path></svg>`,
    tarefas: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>`,
    provas: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`,
    disciplinas: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`
  };

  // ==========================================================================
  // 2. FUNÇÕES HELPER (Utilitários )
  // ==========================================================================
  async function fetchData(url) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Erro na rede: ${response.statusText}`);
      return await response.json();
    } catch (error) {
      console.error(`Falha ao buscar dados de ${url}:`, error);
      return url.includes('/perfil') ? null : [];
    }
  }

  function populateList(elementId, items, formatter) {
    const listElement = document.getElementById(elementId);
    if (!listElement) return;
    listElement.innerHTML = '';
    if (items.length === 0) {
      listElement.innerHTML = '<li class="empty-message">Nenhum item.</li>';
      return;
    }
    items.forEach((item, index) => {
      const li = document.createElement('li');
      li.className = 'list-item';
      li.innerHTML = formatter(item, index);
      listElement.appendChild(li);
    });
  }

  // ==========================================================================
  // 3. LÓGICA DE RENDERIZAÇÃO DA UI
  // ==========================================================================
  function renderGaugeChart(average) {
  const container = document.querySelector('.gauge-container');
  const canvas = document.getElementById('gauge-chart');
  const valueEl = document.getElementById('gauge-value');
  if (!container || !canvas || !valueEl) return;

  valueEl.textContent = average > 0 ? average.toFixed(1) : 'N/A';

  // --- AQUI ESTÁ A CORREÇÃO ---
  // 1. Obtemos o estilo computado do elemento raiz (onde as variáveis CSS estão)
  const rootStyles = getComputedStyle(document.documentElement);
  // 2. Lemos o valor das nossas variáveis de cor
  const greenPrimary = rootStyles.getPropertyValue('--green-primary').trim();
  const grayLight = rootStyles.getPropertyValue('--gray-light').trim();

  if (gaugeChartInstance) gaugeChartInstance.destroy();

  gaugeChartInstance = new Chart(canvas.getContext('2d'), {
    type: 'doughnut',
    data: {
      datasets: [{
        data: [average, 20 - average],
        // 3. Usamos os valores de cor lidos diretamente
        backgroundColor: [
          greenPrimary, // Ex: '#2ECC71'
          grayLight     // Ex: '#F5F7FA'
        ],
        borderColor: 'transparent',
        borderRadius: 10,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      circumference: 180,
      rotation: -90,
      cutout: '80%',
      plugins: {
        legend: { display: false },
        tooltip: { enabled: false }
      }
    }
  });
}

  // ==========================================================================
  // 4. LÓGICA PRINCIPAL DE DADOS (LOADER)
  // ==========================================================================
  async function loadDashboardData() {
    document.getElementById('icon-notas').innerHTML = ICONS.notas;
    document.getElementById('icon-tarefas').innerHTML = ICONS.tarefas;
    document.getElementById('icon-provas').innerHTML = ICONS.provas;
    document.getElementById('icon-disciplinas').innerHTML = ICONS.disciplinas;

    const [usuario, notas, tarefas, provas, disciplinas] = await Promise.all([
      fetchData(`${API_URL}/usuarios/perfil`),
      fetchData(`${API_URL}/notas`),
      fetchData(`${API_URL}/tarefas`),
      fetchData(`${API_URL}/provas`),
      fetchData(`${API_URL}/disciplinas`)
    ]);

    if (usuario) {
      document.getElementById('nomeUsuario').textContent = usuario.nome || 'Usuário';
      if (usuario.imagem) document.getElementById('fotoUsuario').src = `/uploads/${usuario.imagem}`;
    }

    const cardNotas = document.getElementById('card-notas');
    cardNotas.classList.remove('card-success', 'card-warning', 'card-danger');
    if (notas.length > 0) {
      const mediaGeral = (notas.reduce((acc, n) => acc + parseFloat(n.media || 0), 0) / notas.length);
      renderGaugeChart(mediaGeral);
      if (mediaGeral >= 15) cardNotas.classList.add('card-success');
      else if (mediaGeral >= 9.5) cardNotas.classList.add('card-warning');
      else if (mediaGeral > 0) cardNotas.classList.add('card-danger');
      populateList('listaNotasDetalhes', notas.slice(0, 2), n => `<span>${n.disciplina_nome || 'Disciplina'}: <strong>P1:</strong> ${n.p1}, <strong>P2:</strong> ${n.p2}</span>`);
    } else {
      renderGaugeChart(0);
      document.getElementById('listaNotasDetalhes').innerHTML = '<li class="empty-message">Nenhuma nota.</li>';
    }

    const progressTextEl = document.getElementById('progress-text');
    const progressPercentEl = document.getElementById('progress-percent');
    const progressBarEl = document.getElementById('progress-bar');
    if (tarefas.length > 0) {
      const concluidas = tarefas.filter(t => t.concluida).length;
      const percentagem = (concluidas / tarefas.length) * 100;
      progressTextEl.textContent = `${concluidas} de ${tarefas.length} concluídas`;
      progressPercentEl.textContent = `${percentagem.toFixed(0)}%`;
      progressBarEl.style.width = `${percentagem}%`;
    } else {
      progressTextEl.textContent = 'Nenhuma tarefa pendente.';
      progressPercentEl.textContent = '100%';
      progressBarEl.style.width = '100%';
    }
    populateList('listaTarefas', tarefas.filter(t => !t.concluida).slice(0, 2), t => `<span>${t.descricao}</span>`);

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    const provasFuturas = provas.map(p => ({ ...p, dataObj: new Date(p.data) })).filter(p => p.dataObj >= hoje).sort((a, b) => a.dataObj - b.dataObj);
    if (provasFuturas.length > 0) {
      populateList('listaProvas', provasFuturas.slice(0, 2), (prova, index) => {
        const dataFormatada = prova.dataObj.toLocaleDateString('pt-PT', { day: '2-digit', month: 'long' });
        let htmlConteudo = `<span>${prova.nome} - <strong>${dataFormatada}</strong></span>`;
        if (index === 0) {
          const diffDays = Math.ceil((prova.dataObj - hoje) / (1000 * 60 * 60 * 24));
          const diasTexto = diffDays === 0 ? 'É HOJE!' : diffDays === 1 ? 'Amanhã' : `Faltam ${diffDays} dias`;
          return `<div class="list-item-content highlight">${htmlConteudo}<span class="days-remaining">${diasTexto}</span></div>`;
        }
        return htmlConteudo;
      });
    } else {
      document.getElementById('listaProvas').innerHTML = '<li class="empty-message">Nenhuma prova futura.</li>';
    }

    populateList('listaDisciplinas', disciplinas.slice(0, 3), d => `<span>${d.nome}</span>`);
  }

  // ==========================================================================
  // 5. LÓGICA DO MODAL DE EDIÇÃO DE PERFIL
  // ==========================================================================
  function setupModal() {
    const perfilModal = document.getElementById('perfilModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const formEditarPerfil = document.getElementById('formEditarPerfil');
    const fotoUsuarioDashboard = document.getElementById('fotoUsuario');

    function abrirModalEdicao(usuario) {
      if (!usuario || !perfilModal) return;
      document.getElementById('modalNome').value = usuario.nome;
      document.getElementById('modalEmail').value = usuario.email;
      document.getElementById('modalFotoPreview').src = usuario.imagem ? `/uploads/${usuario.imagem}` : '/img/default-avatar.png';
      perfilModal.classList.add('active');
    }

    function fecharModal() {
      if (perfilModal) perfilModal.classList.remove('active');
    }

    if (fotoUsuarioDashboard) {
      fotoUsuarioDashboard.addEventListener('click', async () => {
        const usuario = await fetchData(`${API_URL}/usuarios/perfil`);
        abrirModalEdicao(usuario);
      });
    }

    if (closeModalBtn) closeModalBtn.addEventListener('click', fecharModal);
    if (perfilModal) perfilModal.addEventListener('click', e => { if (e.target === perfilModal) fecharModal(); });

    const modalInputFoto = document.getElementById('modalInputFoto');
    if (modalInputFoto) {
      modalInputFoto.addEventListener('change', function() {
        if (this.files && this.files[0]) {
          const reader = new FileReader();
          reader.onload = e => { document.getElementById('modalFotoPreview').src = e.target.result; };
          reader.readAsDataURL(this.files[0]);
        }
      });
    }

    if (formEditarPerfil) {
      formEditarPerfil.addEventListener('submit', async (e) => {
        e.preventDefault();
        const nome = document.getElementById('modalNome').value.trim();
        if (!nome) return showNotification('O campo nome não pode estar vazio.', 'info');
        
        const formData = new FormData(formEditarPerfil);
        try {
          const response = await fetch(`${API_URL}/usuarios/perfil`, { method: 'PUT', body: formData });
          if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || 'Falha ao atualizar o perfil.');
          }
          showNotification('Perfil atualizado com sucesso!', 'success');
          fecharModal();
          loadDashboardData();
        } catch (error) {
          console.error('Erro ao atualizar perfil:', error);
          showNotification(error.message, 'error');
        }
      });
    }
  }

  // ==========================================================================
  // 6. INICIALIZAÇÃO DE EFEITOS MULTIMÉDIA
  // ==========================================================================
  function initMultimediaEffects() {
    if (typeof THREE !== 'undefined') {
      const container = document.getElementById('background-3d');
      if (container) {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        container.appendChild(renderer.domElement);
        const particleCount = 5000;
        const posArray = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount * 3; i++) posArray[i] = (Math.random() - 0.5) * 15;
        const particlesGeometry = new THREE.BufferGeometry();
        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        const particlesMaterial = new THREE.PointsMaterial({ size: 0.015, color: 0x2ECC71 });
        const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particlesMesh);
        camera.position.z = 10;
        let mouseX = 0, mouseY = 0;
        document.addEventListener('mousemove', e => {
          mouseX = (e.clientX / window.innerWidth) * 2 - 1;
          mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
        });
        const clock = new THREE.Clock();
        const animate = () => {
          requestAnimationFrame(animate);
          const elapsedTime = clock.getElapsedTime();
          particlesMesh.rotation.y = elapsedTime * 0.05;
          particlesMesh.rotation.x = -mouseY * 0.1;
          particlesMesh.rotation.y += mouseX * 0.1;
          renderer.render(scene, camera);
        };
        animate();
        window.addEventListener('resize', () => {
          camera.aspect = window.innerWidth / window.innerHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(window.innerWidth, window.innerHeight);
        });
        document.querySelector('.main-wrapper').style.backgroundColor = 'transparent';
      }
    }

    if (typeof VanillaTilt !== 'undefined') {
      VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
        max: 15, speed: 400, glare: true, "max-glare": 0.5,
      });
    }
  }

  // ==========================================================================
  // 7. PONTO DE ENTRADA (INICIALIZAÇÃO)
  // ==========================================================================
  function initialize() {
    loadDashboardData();
    setupModal();
    initMultimediaEffects();
  }

  initialize();
});
