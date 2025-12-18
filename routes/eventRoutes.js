const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');
const { authenticateToken, requireAdmin } = require('../middleware/authMiddleware');

// Public (Authenticated Users): Get all events
router.get('/', authenticateToken, eventController.getAllEvents);

// Public (Authenticated Users): Get single event
router.get('/:id', authenticateToken, eventController.getEventById);

// Admin only: Create, Update, Delete
router.post('/', authenticateToken, requireAdmin, eventController.createEvent);
router.put('/:id', authenticateToken, requireAdmin, eventController.updateEvent);
router.delete('/:id', authenticateToken, requireAdmin, eventController.deleteEvent);

module.exports = router;
