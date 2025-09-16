// server.js
const app = require('./app');

// DENTRO DE: server.js
const PORT = process.env.PORT || 3000;

// Adicionamos '0.0.0.0' para aceitar ligações de qualquer IP na rede
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor a correr em http://0.0.0.0:${PORT}` );
});