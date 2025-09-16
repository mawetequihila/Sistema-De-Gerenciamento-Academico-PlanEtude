const notaModel = require('../models/notaModel');

// Middleware para encapsular a lógica try-catch e padronizar o tratamento de erros
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch((error) => {
    // Aqui você pode adicionar um log do erro para depuração
    // console.error(error); 
    res.status(500).json({ error: `Erro ao processar a requisição: ${error.message}` });
  });

module.exports = {
  // GET /notas
 listar: asyncHandler(async (req, res) => {
  const { usuario_id, disciplina_id } = req.query; // Pega os IDs da URL

  // Se os IDs forem fornecidos, o model deve filtrar por eles
  if (usuario_id && disciplina_id) {
    const notas = await notaModel.findByUserAndDisciplina(usuario_id, disciplina_id);
    return res.json(notas);
  }

  // Se não, lista todas as notas (comportamento padrão)
  const notas = await notaModel.getAll();
  res.json(notas);
}),

  // POST /notas
  criar: asyncHandler(async (req, res) => {
    const { usuario_id, disciplina_id, p1, p2 } = req.body;
    
    if (!usuario_id || !disciplina_id || p1 == null || p2 == null) {
      return res.status(400).json({ error: 'Dados incompletos para a criação da nota.' });
    }

    const novaNota = await notaModel.create({ usuario_id, disciplina_id, p1, p2 });
    res.status(201).json(novaNota);
  }),

  // PUT /notas/:id
  atualizar: asyncHandler(async (req, res) => {
    const { id } = req.params;
    // Passa apenas os campos que podem ser atualizados
    await notaModel.update(id, req.body); 
    res.status(204).end();
  }),

  // DELETE /notas/:id
  excluir: asyncHandler(async (req, res) => {
    const { id } = req.params;
    await notaModel.delete(id);
    res.status(204).end();
  })
};