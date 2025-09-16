// DENTRO DE: server/models/provaModel.js

const db = require('./database');

const getAll = async () => {
  // Query atualizada para incluir o nome da disciplina
  const [rows] = await db.query(`
    SELECT 
      p.id, p.nome, p.data, p.disciplina_id,
      d.nome AS disciplina_nome
    FROM provas AS p
    LEFT JOIN disciplinas AS d ON p.disciplina_id = d.id
    ORDER BY p.data ASC
  `);
  return rows;
};

const create = async (dadosProva) => {
  // Agora espera um objeto com nome, data e disciplina_id
  const [result] = await db.query("INSERT INTO provas SET ?", dadosProva);
  return { id: result.insertId, ...dadosProva };
};

const update = async (id, campos) => {
  const [result] = await db.query("UPDATE provas SET ? WHERE id = ?", [campos, id]);
  return result;
};

const deleteById = async (id) => {
  const [result] = await db.query("DELETE FROM provas WHERE id = ?", [id]);
  return result;
};

module.exports = {
  getAll,
  create,
  update,
  delete: deleteById,
};
