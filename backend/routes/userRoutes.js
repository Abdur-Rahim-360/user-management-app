const express = require('express');
const router = express.Router();
const userCtrl = require('../controllers/userController');
const auth = require('../middleware/authMiddleware');

router.get('/', auth, userCtrl.getUsers);
router.post('/status', auth, userCtrl.updateStatus);
router.post('/delete', auth, userCtrl.deleteUsers);

module.exports = router;
 
