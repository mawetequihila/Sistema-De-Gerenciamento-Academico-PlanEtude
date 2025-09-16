// middleware/asyncHandler.js

/**
 * Este middleware envolve funções de rota assíncronas.
 * Ele garante que, se uma Promise for rejeitada (ou seja, um erro ocorrer),
 * o erro seja passado para o próximo middleware de tratamento de erros do Express.
 * Isso evita que a aplicação crashe.
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise
    .resolve(fn(req, res, next))
    .catch(next); // Se houver um erro, ele é passado para 'next()'
};

module.exports = asyncHandler;
