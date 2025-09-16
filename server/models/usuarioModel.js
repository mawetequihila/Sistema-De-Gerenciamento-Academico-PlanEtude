const db = require('./database'); // Seu pool de conexões com mysql2/promise

module.exports = {
  // Usa async/await e recebe um objeto 'usuario' para maior flexibilidade
  async create(usuario) {
    const { nome, email, imagem } = usuario;
    const [result] = await db.query(
      "INSERT INTO usuarios (nome, email, imagem) VALUES (?, ?, ?)",
      [nome, email, imagem]
    );
    // Retorna o objeto completo do usuário criado, incluindo o novo ID
    return { id: result.insertId, ...usuario };
  },

  // Busca um usuário pelo e-mail e retorna o resultado diretamente
   async findById(id) {
    const [rows] = await db.query("SELECT id, nome, email, imagem FROM usuarios WHERE id = ?", [id]);
    return rows[0]; // Retorna o utilizador ou undefined
  },

  async update(id, dados) {
    // O mysql2/promise é inteligente o suficiente para construir a query
    // a partir do objeto 'dados'.
    const [result] = await db.query("UPDATE usuarios SET ? WHERE id = ?", [dados, id]);
    return result.affectedRows;
  },

  
};
