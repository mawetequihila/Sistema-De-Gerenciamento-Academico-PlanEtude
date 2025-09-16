// DENTRO DE: /js/intro-animation.js

(function () {
  if (typeof THREE === 'undefined') return console.error('Three.js não carregado.');

  // --- Variáveis da Cena ---
  let scene, camera, renderer, planet, stars, clock;
  let mouseX = 0;
  const orbitingObjects = []; // Array para guardar os nossos ícones

  // --- Loaders ---
  const textureLoader = new THREE.TextureLoader();
  const gltfLoader = new THREE.GLTFLoader();

  // --- Função de Inicialização ---
  function init() {
    const container = document.getElementById('intro-canvas');
    if (!container) return;

    clock = new THREE.Clock();
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Luzes
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    // Planeta
    const planetTexture = textureLoader.load('/img/mapa_mundo.jpg');
    const planetMaterial = new THREE.MeshStandardMaterial({ map: planetTexture, metalness: 0.3, roughness: 0.7 });
    const planetGeometry = new THREE.SphereGeometry(1.5, 32, 32);
    planet = new THREE.Mesh(planetGeometry, planetMaterial);
    scene.add(planet);

    // Estrelas
    const starGeometry = new THREE.BufferGeometry();
    const starCount = 5000;
    const posArray = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i++) {
      const r = 40, theta = 2 * Math.PI * Math.random(), phi = Math.acos(2 * Math.random() - 1);
      posArray[i * 3 + 0] = r * Math.sin(phi) * Math.cos(theta);
      posArray[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      posArray[i * 3 + 2] = r * Math.cos(phi);
    }
    starGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const starMaterial = new THREE.PointsMaterial({ size: 0.05, color: 0xffffff, transparent: true, opacity: 0.8 });
    stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    // Carregar os modelos 3D
    loadModel('/models/books.glb',   { x: 2.5, y: 0, z: 0 }, 0.05);  // Livro: escala aumentada de 0.01 para 0.3
    loadModel('/models/pencil.glb', { x: -2.2, y: 0, z: 0 }, 0.2); // Lápis: escala diminuída para 0.15 e posição ajustada
    loadModel('/models/hat.glb',    { x: 0, y: 2.2, z: 0 }, 0.3);  // Chapéu: escala ajustada e posição ajustada

    // Event Listeners
    window.addEventListener('resize', onWindowResize, false);
    document.addEventListener('mousemove', onDocumentMouseMove, false);
  }

  // --- Função para Carregar Modelos ---
  function loadModel(url, initialPosition, scale) {
    gltfLoader.load(url, (gltf) => {
      const model = gltf.scene;
      model.scale.set(scale, scale, scale);
      
      // Cria um "pivô" invisível no centro da cena
      const pivot = new THREE.Object3D();
      scene.add(pivot);
      
      // Adiciona o modelo ao pivô, mas na posição inicial
      model.position.set(initialPosition.x, initialPosition.y, initialPosition.z);
      pivot.add(model);
      
      // Guarda o pivô para a animação
      orbitingObjects.push(pivot);
    });
  }

  // --- Funções de Eventos ---
  function onWindowResize() { /* ... (código existente) ... */ }
  function onDocumentMouseMove(event) { /* ... (código existente) ... */ }

  // --- Loop de Animação ---
  function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();

    if (planet) planet.rotation.y = elapsedTime * 0.2;
    if (stars) stars.rotation.y = -elapsedTime * 0.05;

    // Animação dos objetos em órbita
    orbitingObjects.forEach((pivot, index) => {
      // Cada objeto roda a uma velocidade ligeiramente diferente
      pivot.rotation.y = elapsedTime * (0.3 + index * 0.1);
    });

    if (camera) {
      camera.position.x += (mouseX * 2 - camera.position.x) * 0.05;
      camera.lookAt(scene.position);
    }
    renderer.render(scene, camera);
  }

  // --- Ponto de Entrada ---
  document.addEventListener('DOMContentLoaded', () => {
    init();
    animate();
  });

})();
