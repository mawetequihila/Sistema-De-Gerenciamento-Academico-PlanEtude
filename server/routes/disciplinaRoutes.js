// routes/disciplinas.js

const express = require('express');
const router = express.Router();
const disciplinaController = require('../controllers/disciplinaController');

// Define as rotas e as associa aos métodos do controller
router.get('/', disciplinaController.listar);
router.post('/', disciplinaController.criar);
router.put('/:id', disciplinaController.atualizar);
router.delete('/:id', disciplinaController.excluir);
router.get('/:id/resumo', disciplinaController.obterResumo); // ou o nome que você deu à função no controller

module.exports = router;
