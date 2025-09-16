// middleware/errorMiddleware.js

// Middleware para rotas não encontradas (404)
const notFound = (req, res, next) => {
  const error = new Error(`Não encontrado - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

// Middleware para tratamento de erros gerais
const errorHandler = (err, req, res, next) => {
  // Se o status code for 200 (OK), muda para 500 (Erro Interno do Servidor)
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message;

  // Em ambiente de desenvolvimento, mostra mais detalhes
  res.status(statusCode).json({
    message: message,
    stack: process.env.NODE_ENV === 'production' ? '🥞' : err.stack,
  });
};

module.exports = { notFound, errorHandler };
