// DENTRO DE: server/models/tarefaModel.js
const db = require('./database');

const getAll = async () => {
  const [rows] = await db.query(`
    SELECT 
      t.id, t.descricao, t.concluida, t.data_criacao, t.disciplina_id,
      d.nome AS disciplina_nome 
    FROM tarefas AS t
    LEFT JOIN disciplinas AS d ON t.disciplina_id = d.id
    ORDER BY t.data_criacao DESC
  `);
  return rows;
};

const create = async (dadosTarefa) => {
  const [result] = await db.query("INSERT INTO tarefas SET ?", dadosTarefa);
  return { id: result.insertId, ...dadosTarefa };
};

const update = async (id, campos) => {
  const [result] = await db.query("UPDATE tarefas SET ? WHERE id = ?", [campos, id]);
  return result;
};

const deleteById = async (id) => {
  const [result] = await db.query("DELETE FROM tarefas WHERE id = ?", [id]);
  return result;
};

module.exports = { getAll, create, update, delete: deleteById };
