const espress =  require('express');
const router = espress.Router();
const {login} = require('../controllers/authController');
const {register} = require('../controllers/authController');

router.post('/login', login);
router.post('/register', register);

module.exports = router;
