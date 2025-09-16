const usuarioModel = require('../models/usuarioModel');
const db = require('../models/database'); // Seu módulo de banco de dados com suporte a Promises

// Middleware para tratamento de erros assíncronos
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch((error) => {
    console.error("Erro no controller:", error); // Log para depuração
    res.status(500).json({ message: `Erro no servidor: ${error.message}` });
  });

module.exports = {
  // POST /usuarios/cadastrar
  cadastrar: asyncHandler(async (req, res) => {
    const { nome, email } = req.body;
    // Extrai o nome do arquivo da requisição, se existir
    const imagem = req.file?.filename;

    if (!nome || !email) {
      return res.status(400).json({ message: "Nome e email são obrigatórios." });
    }

    // Passa os dados como um objeto para o model
    const novoUsuario = await usuarioModel.create({ nome, email, imagem });
    res.status(201).json(novoUsuario);
  }),

  // POST /usuarios/login
  login: asyncHandler(async (req, res) => {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "O campo e-mail é obrigatório." });
    }

    // A consulta agora usa await e retorna o resultado diretamente
    const [usuario] = await db.query("SELECT * FROM usuarios WHERE email = ?", [email]);

    if (!usuario) {
      return res.status(404).json({ message: "Usuário não encontrado com este e-mail." });
    }

    res.json(usuario);
  }),
  getPerfil: asyncHandler(async (req, res) => {
  const userId = 1; // ID fixo para testes

  const usuario = await usuarioModel.findById(userId);

  if (usuario) {
    // Confirme que 'imagem' está a ser incluído no JSON de resposta
    res.json({
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
      imagem: usuario.imagem, // Esta linha é crucial!
    });
  } else {
    res.status(404).json({ message: 'Utilizador de teste não encontrado.' });
  }
}),

// --- NOVO MÉTODO PARA ATUALIZAR O PERFIL ---
  atualizarPerfil: asyncHandler(async (req, res) => {
    // Por enquanto, usamos o ID fixo. Com autenticação, seria req.user.id
    const userId = 1; 

    // Busca o utilizador atual para saber se ele já tem uma imagem
    const usuario = await usuarioModel.findById(userId);
    if (!usuario) {
      res.status(404);
      throw new Error('Utilizador não encontrado.');
    }

    // Prepara os dados para atualização
    const dadosParaAtualizar = {
      nome: req.body.nome || usuario.nome, // Usa o novo nome ou mantém o antigo
      // O e-mail não é atualizado, conforme solicitado
    };

    // Se uma nova imagem foi enviada, adiciona ao objeto de atualização
    if (req.file) {
      dadosParaAtualizar.imagem = req.file.filename;
      // Opcional: aqui você poderia adicionar lógica para apagar a imagem antiga do servidor
    }

    // Chama o model para fazer o update no banco de dados
    await usuarioModel.update(userId, dadosParaAtualizar);

    res.json({ message: 'Perfil atualizado com sucesso.' });
  })
};
