// DENTRO DE: server/models/disciplinaModel.js

const db = require('./database');

const getAll = async () => {
  const [rows] = await db.query("SELECT * FROM disciplinas ORDER BY nome ASC");
  return rows;
};

const create = async (disciplina) => {
  const { nome } = disciplina;
  const [result] = await db.query("INSERT INTO disciplinas (nome) VALUES (?)", [nome]);
  return { id: result.insertId, nome };
};

const update = async (id, disciplina) => {
  const { nome } = disciplina;
  const [result] = await db.query("UPDATE disciplinas SET nome = ? WHERE id = ?", [nome, id]);
  return result.affectedRows;
};

const deleteById = async (id) => {
  const [result] = await db.query("DELETE FROM disciplinas WHERE id = ?", [id]);
  return result.affectedRows;
};

const getResumoById = async (id) => {
  const [provas] = await db.query(
    "SELECT data FROM provas WHERE disciplina_id = ? AND data >= CURDATE() ORDER BY data ASC LIMIT 1",
    [id]
  );
  const [tarefas] = await db.query(
    "SELECT COUNT(*) as count FROM tarefas WHERE disciplina_id = ? AND concluida = false",
    [id]
  );
  return {
    proximaProva: provas.length > 0 ? provas[0].data : null,
    tarefasPendentes: tarefas.length > 0 ? tarefas[0].count : 0,
  };
};

// Exporta um único objeto com todas as funções
module.exports = {
  getAll,
  create,
  update,
  delete: deleteById, // Mantém o nome "delete" para o exterior
  getResumoById,
};
