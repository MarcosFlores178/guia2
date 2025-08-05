var express = require('express');
var router = express.Router();
// Importar el controlador
const indexController = require('../controllers/indexController');

/* GET home page. */
router.get('/', indexController.renderHome);


module.exports = router;
