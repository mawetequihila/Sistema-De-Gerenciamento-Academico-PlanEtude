// DENTRO DE: server/routes/iaRoutes.js
const express = require('express');
const router = express.Router();
const controller = require('../controllers/iaController');

router.post('/analisar-texto', controller.analisarTexto);

module.exports = router;
