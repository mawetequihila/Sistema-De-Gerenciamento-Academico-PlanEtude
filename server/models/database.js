// 1. Importe a versão com suporte a Promises
const mysql = require('mysql2/promise');

// 2. Use createPool para gerenciar conexões de forma eficiente
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // Coloque sua senha aqui, se tiver
  database: 'plano_estudos',
  waitForConnections: true,
  connectionLimit: 10, // Limite de conexões no pool
  queueLimit: 0
});

// Opcional: Log para confirmar que o pool foi criado (não é necessário um .connect())
console.log('Pool de conexões com o banco de dados criado com sucesso.');

// 3. Exporte o pool
module.exports = pool;
