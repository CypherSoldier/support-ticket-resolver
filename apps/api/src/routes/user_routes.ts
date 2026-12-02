const router = require('express').Router();
const { loginAdmin } = require('../controllers/user_controller.js');
const { authenticateJWT } = require('../middlewares/authenticate_jwt.js');

router.post('/login', authenticateJWT, loginAdmin);

module.exports = router;