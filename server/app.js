require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const app = express();
const iaRoutes = require('./routes/iaRoutes');


// Middlewares
app.use(cors());
app.use(express.json());                                               
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Servir arquivos estáticos

// 1. Para a pasta 'assets' (css, js, img)
// O __dirname aponta para a pasta 'server'. Para chegar em 'assets', precisamos de "voltar um nível" (..).
// Esta linha faz com que o navegador possa aceder a /css/style.css, /img/avatar.png, etc.
app.use(express.static(path.join(__dirname, '..', 'assets')));

// 2. Para a pasta 'uploads'
// O __dirname aponta para a pasta 'server'. A pasta 'public/uploads' está dentro de 'server'.
// Então, o caminho é direto a partir de __dirname.
// Esta linha faz com que o navegador possa aceder a /uploads/imagem_do_usuario.jpg
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));
app.use('/views', express.static(path.join(__dirname, '..', 'views')));
app.use('/markers', express.static(path.join(__dirname, '..', 'assets/markers')));
app.use('/api/ia', iaRoutes);


// Importar rotas
const disciplinaRoutes = require('./routes/disciplinaRoutes');
const provaRoutes = require('./routes/provaRoutes');
const notaRoutes = require('./routes/notaRoutes');
const tarefaRoutes = require('./routes/tarefaRoutes');
const usuarioRoutes = require('./routes/usuarioRoutes');
        
// Usar rotas
app.use('/api/disciplinas', disciplinaRoutes);
app.use('/api/provas', provaRoutes);
app.use('/api/notas', notaRoutes);
app.use('/api/tarefas', tarefaRoutes);
app.use('/api/usuarios', usuarioRoutes);

// Rotas de páginas
app.get('/ra-teste', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'ra-teste.html'));
});

app.get('/ra-scanner', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'ra-scanner.html'));
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'intro.html'));
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'login.html'));
});

app.get('/cadastro', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'cadastro.html'));
});

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'dashboard.html'));
});

app.get('/disciplinas', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'disciplinas.html'));
});

app.get('/notas', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'notas.html'));
});

app.get('/provas', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'provas.html'));
});

app.get('/tarefas', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'tarefas.html'));
});

app.get('/perfil', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'perfil.html'));
});

app.get('/ocr-teste', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'ocr-teste.html'));
});

// ... (todas as suas rotas app.use('/api/...') devem vir antes disto)

// Middleware para tratar erros 404 (rotas não encontradas)
const { notFound } = require('./middleware/errorMiddleware');
// Middleware para tratar todos os outros erros
const { errorHandler } = require('./middleware/errorMiddleware');

app.use(notFound);
app.use(errorHandler);

module.exports = app;