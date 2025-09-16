// routes/usuarioRoutes.js

const express = require('express');
const router = express.Router();
const controller = require('../controllers/usuarioController');
const uploadMiddleware = require('../middleware/uploadMiddleware'); // Recomendo mover o multer para um middleware

// Rota de cadastro: usa o middleware de upload antes de chamar o controller
router.post('/cadastro', uploadMiddleware.single('imagem'), controller.cadastrar);

// Rota de login: delega diretamente para o controller
router.post('/login', controller.login);

// Rota de perfil: AGORA DELEGA CORRETAMENTE PARA O CONTROLLER
router.get('/perfil', controller.getPerfil);
router.put('/perfil', uploadMiddleware.single('imagem'), controller.atualizarPerfil);

module.exports = router;
