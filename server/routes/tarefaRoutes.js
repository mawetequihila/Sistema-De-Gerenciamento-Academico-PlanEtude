const express = require('express');
const router = express.Router();
const controller = require('../controllers/tarefaController');

// GET /api/tarefas - Lista todas as tarefas
router.get('/', controller.listar);

// POST /api/tarefas - Cria uma nova tarefa
router.post('/', controller.criar);

// PUT /api/tarefas/:id - Atualiza uma tarefa (descrição ou status)
router.put('/:id', controller.atualizar);

// DELETE /api/tarefas/:id - Remove uma tarefa
router.delete('/:id', controller.excluir);

module.exports = router;
