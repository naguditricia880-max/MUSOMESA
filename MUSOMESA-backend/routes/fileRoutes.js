const express = require('express');
const fileController = require('../controllers/fileController');
const authenticateToken = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authenticateToken);
router.get('/materials/:id', fileController.downloadMaterial);
router.get('/submissions/:id', fileController.downloadSubmission);
router.get('/profile', fileController.downloadProfilePicture);

module.exports = router;
