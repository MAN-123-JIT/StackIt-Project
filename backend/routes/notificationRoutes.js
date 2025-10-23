const express = require('express');
const { getUserNotifications, markAsRead } = require('../controllers/notificationController');
const auth = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', auth, getUserNotifications);
router.post('/read', auth, markAsRead);

module.exports = router;
