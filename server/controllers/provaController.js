// DENTRO DE: server/controllers/provaController.js

const provaModel = require('../models/provaModel');
const asyncHandler = require('../middleware/asyncHandler');

exports.listar = asyncHandler(async (req, res) => {
  const provas = await provaModel.getAll();
  res.status(200).json(provas);
});

exports.criar = asyncHandler(async (req, res) => {
  const { nome, data, disciplina_id } = req.body;
  // Validação para garantir que todos os campos necessários são enviados
  if (!nome || !data || !disciplina_id) {
    return res.status(400).json({ error: 'Nome, data e disciplina são obrigatórios.' });
  }
  const novaProva = await provaModel.create({ nome, data, disciplina_id });
  res.status(201).json(novaProva);
});

exports.atualizar = asyncHandler(async (req, res) => {
  const { id } = req.params;
  // Apenas os campos enviados (nome, data, disciplina_id) serão atualizados
  const camposParaAtualizar = req.body;
  await provaModel.update(id, camposParaAtualizar);
  res.status(204).send();
});

exports.excluir = asyncHandler(async (req, res) => {
  const { id } = req.params;
  await provaModel.delete(id);
  res.status(204).send();
});
