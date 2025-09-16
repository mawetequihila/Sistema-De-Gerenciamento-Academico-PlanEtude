// controller s/disciplinaController.js
const disciplinaModel = require('../models/disciplinaModel');

// Middleware para tratamento de erros
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next); // Passa o erro para o middleware do Express

module.exports = {
  obterResumo: asyncHandler(async (req, res) => {
  const { id } = req.params;
  const resumo = await disciplinaModel.getResumoById(id);
  
  if (resumo) {
    res.status(200).json(resumo);
  } else {
    // Caso o ID não exista, embora a query deva retornar algo
    res.status(404).json({ error: 'Disciplina não encontrada.' });
  }
}),

  listar: asyncHandler(async (req, res) => {
    const disciplinas = await disciplinaModel.getAll();
    res.json(disciplinas);
  }),

  criar: asyncHandler(async (req, res) => {
    const { nome } = req.body;
    if (!nome) {
      return res.status(400).json({ error: 'O nome da disciplina é obrigatório.' });
    }
    const novaDisciplina = await disciplinaModel.create({ nome });
    res.status(201).json(novaDisciplina);
  }),

  atualizar: asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { nome } = req.body;
    if (!nome) {
      return res.status(400).json({ error: 'O nome da disciplina é obrigatório.' });
    }

    const affectedRows = await disciplinaModel.update(id, { nome });
    if (affectedRows === 0) {
      return res.status(404).json({ error: 'Disciplina não encontrada.' });
    }
    res.json({ id: Number(id), nome });
  }),

  excluir: asyncHandler(async (req, res) => {
    const { id } = req.params;
    const affectedRows = await disciplinaModel.delete(id);
    if (affectedRows === 0) {
      return res.status(404).json({ error: 'Disciplina não encontrada.' });
    }
    res.status(204).end();
  })
};
