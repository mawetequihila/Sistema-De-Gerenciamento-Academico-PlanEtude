// DENTRO DE: /js/cadastro.js

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // 1. SELETORES DE ELEMENTOS E ESTADO
  // ==========================================================================
  const form = document.getElementById('cadastroForm');
  const nomeInput = document.getElementById('nome');
  const emailInput = document.getElementById('email');
  const imagemInput = document.getElementById('imagem');
  const fotoPreview = document.getElementById('fotoPreview');
  const nomeError = document.getElementById('nome-error');
  const emailError = document.getElementById('email-error');
  const cadastroButton = document.getElementById('cadastro-button');

  // ==========================================================================
  // 2. FUNÇÕES HELPER
  // ==========================================================================
  
  function validateEmail(email) {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }

  function setValidationState(input, errorElement, isValid, message = '') {
    const formGroup = input.parentElement;
    if (isValid) {
      formGroup.classList.remove('invalid');
      errorElement.textContent = '';
    } else {
      formGroup.classList.add('invalid');
      errorElement.textContent = message;
    }
  }

  function init3DBackground() {
    if (typeof THREE === 'undefined') return;
    const container = document.getElementById('background-3d');
    if (!container) return;
    // ... (código da animação 3D é exatamente o mesmo da página de login)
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
  
  // Validação em tempo real
  nomeInput.addEventListener('input', () => {
    setValidationState(nomeInput, nomeError, nomeInput.value.trim().length > 0, 'O nome é obrigatório.');
  });

  emailInput.addEventListener('input', () => {
    if (emailInput.value.length > 0 && !validateEmail(emailInput.value)) {
      setValidationState(emailInput, emailError, false, 'Por favor, insira um e-mail válido.');
    } else {
      setValidationState(emailInput, emailError, true);
    }
  });

  // Pré-visualização da imagem
  imagemInput.addEventListener('change', function() {
    if (this.files && this.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        fotoPreview.src = e.target.result;
      };
      reader.readAsDataURL(this.files[0]);
    }
  });

  // Submissão do formulário
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Validação final antes do envio
    const isNomeValid = nomeInput.value.trim().length > 0;
    const isEmailValid = validateEmail(emailInput.value);
    setValidationState(nomeInput, nomeError, isNomeValid, 'O nome é obrigatório.');
    setValidationState(emailInput, emailError, isEmailValid, 'Por favor, insira um e-mail válido.');

    if (!isNomeValid || !isEmailValid) {
      return;
    }

    setButtonLoading(cadastroButton, true, 'A criar conta...');
    const formData = new FormData(form);

    try {
      const response = await fetch('/api/usuarios/cadastro', {
        method: 'POST',
        body: formData,
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Ocorreu um erro no cadastro.');
      }

      showNotification('Cadastro realizado com sucesso! Faça o login.', 'success');
      setTimeout(() => {
        window.location.href = '/login';
      }, 1500);

    } catch (err) {
      showNotification(err.message, 'error');
      setButtonLoading(cadastroButton, false, 'Criar Conta');
    }
  });

  // ==========================================================================
  // 4. INICIALIZAÇÃO
  // ==========================================================================
  init3DBackground();
});
