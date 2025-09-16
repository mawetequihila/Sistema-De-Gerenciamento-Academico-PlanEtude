const db = require('./database'); // Seu pool de conexões com mysql2/promise
const getAll = async () => {
  // A query SQL foi alterada para juntar as tabelas de notas e disciplinas
  const [rows] = await db.query(`
    SELECT 
      n.id, 
      n.usuario_id, 
      n.disciplina_id, 
      n.p1, 
      n.p2,
      (n.p1 + n.p2) / 2 AS media,
      d.nome AS disciplina_nome 
    FROM notas n
    LEFT JOIN disciplinas d ON n.disciplina_id = d.id
  `);
  return rows;
};

module.exports = {
  // Retorna diretamente a Promise do db.query

  getAll,

  async findByUserAndDisciplina(usuarioId, disciplinaId) {
  const [rows] = await db.query(
    "SELECT * FROM notas WHERE usuario_id = ? AND disciplina_id = ?",
    [usuarioId, disciplinaId]
  );
  return rows;
},

  // Usa async/await para um fluxo mais limpo
  async create(nota) {
    // O 'nota' deve ser um objeto, ex: { usuario_id: 1, disciplina_id: 2, p1: 10, p2: 8 }
    const [result] = await db.query("INSERT INTO notas SET ?", nota);
    // Retorna o objeto completo da nota criada, incluindo o novo ID
    return { id: result.insertId, ...nota };
  },

  // O segundo argumento 'dados' é um objeto, tornando o método mais flexível
  async update(id, dados) {
    // O 'dados' pode ser { p1: 10, p2: 9 } ou qualquer outro campo que precise atualizar
    await db.query("UPDATE notas SET ? WHERE id = ?", [dados, id]);
  },

  // Apenas executa a query e não precisa retornar nada
  async delete(id) {
    await db.query("DELETE FROM notas WHERE id = ?", [id]);
  }
};
