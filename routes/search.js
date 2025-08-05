var express = require('express');
var router = express.Router();
// Importar el controlador
const indexController = require('../controllers/indexController');

router.get('/', indexController.renderSearch);

module.exports = router;