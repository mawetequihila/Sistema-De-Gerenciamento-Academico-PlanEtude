// DENTRO DE: /js/login.js

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // 1. SELETORES DE ELEMENTOS E ESTADO
  // ==========================================================================
  const form = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const emailError = document.getElementById('email-error');
  const loginButton = document.getElementById('login-button');

  // ==========================================================================
  // 2. FUNÇÕES HELPER
  // ==========================================================================
  
  // Função para validar o formato do e-mail
  function validateEmail(email) {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }

  // Função para mostrar/esconder o erro de validação
  function setEmailValidationState(isValid, message = '') {
    const formGroup = emailInput.parentElement;
    if (isValid) {
      formGroup.classList.remove('invalid');
      emailError.textContent = '';
    } else {
      formGroup.classList.add('invalid');
      emailError.textContent = message;
    }
  }

  // Função para a animação de fundo 3D
  function init3DBackground() {
    if (typeof THREE === 'undefined') return;
    const container = document.getElementById('background-3d');
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const particleCount = 3000;
    const posArray = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i++) posArray[i] = (Math.random() - 0.5) * 10;
    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    // Usamos a cor azul para a página de login
    const particlesMaterial = new THREE.PointsMaterial({ size: 0.01, color: 0x4F9CF9 });
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);
    camera.position.z = 5;

    const animate = () => {
      requestAnimationFrame(animate);
      particlesMesh.rotation.y += 0.0005;
      renderer.render(scene, camera);
    };
    animate();

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  // ==========================================================================
  // 3. MANIPULADORES DE EVENTOS E LÓGICA PRINCIPAL
  // ==========================================================================
  
  // Validação em tempo real enquanto o utilizador digita
  emailInput.addEventListener('input', () => {
    if (emailInput.value.length > 0 && !validateEmail(emailInput.value)) {
      setEmailValidationState(false, 'Por favor, insira um e-mail válido.');
    } else {
      setEmailValidationState(true);
    }
  });

  // Submissão do formulário
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();

    if (!validateEmail(email)) {
      setEmailValidationState(false, 'Por favor, insira um e-mail válido.');
      return;
    }

    // Ativa o estado de carregamento do botão
    setButtonLoading(loginButton, true, 'A entrar...');

    try {
      const response = await fetch('/api/usuarios/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      const data = await response.json();

      if (!response.ok) {
        // Usa a nossa função de notificação para erros
        throw new Error(data.message || 'E-mail não cadastrado ou erro no servidor.');
      }

      // Armazena os dados do utilizador e redireciona
      localStorage.setItem('usuario', JSON.stringify(data));
      showNotification('Login realizado com sucesso!', 'success');
      
      // Pequeno delay para o utilizador ver a notificação antes de redirecionar
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 1000);

    } catch (err) {
      showNotification(err.message, 'error');
      setButtonLoading(loginButton, false, 'Entrar'); // Restaura o botão em caso de erro
    }
  });

  // ==========================================================================
  // 4. INICIALIZAÇÃO
  // ==========================================================================
  init3DBackground();
});
