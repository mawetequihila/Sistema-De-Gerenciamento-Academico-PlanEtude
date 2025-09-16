// DENTRO DE: server/controllers/tarefaController.js

const tarefaModel = require('../models/tarefaModel');
const asyncHandler = require('../middleware/asyncHandler');

exports.listar = asyncHandler(async (req, res) => {
  const tarefas = await tarefaModel.getAll();
  res.status(200).json(tarefas);
});

exports.criar = asyncHandler(async (req, res) => {
  const { descricao, disciplina_id } = req.body;
  if (!descricao || !disciplina_id) {
    return res.status(400).json({ error: 'Descrição e disciplina são obrigatórias.' });
  }
  const novaTarefa = await tarefaModel.create({ descricao, concluida: false, disciplina_id });
  res.status(201).json(novaTarefa);
});

exports.atualizar = asyncHandler(async (req, res) => {
  const { id } = req.params;
  // Apenas os campos enviados no corpo serão atualizados (descricao ou concluida)
  const camposParaAtualizar = req.body; 
  await tarefaModel.update(id, camposParaAtualizar);
  res.status(204).send();
});

exports.excluir = asyncHandler(async (req, res) => {
  const { id } = req.params;
  await tarefaModel.delete(id);
  res.status(204).send();
});
