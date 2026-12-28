const router = require('express').Router();

// Module routers pre-mounted on Day 01 to avoid shared-file merge conflicts.
router.use('/auth', require('./authRoutes'));
router.use('/students', require('./studentRoutes'));
router.use('/lecturers', require('./lecturerRoutes'));
router.use('/availability', require('./availabilityRoutes'));
router.use('/bookings', require('./bookingRoutes'));
router.use('/admin', require('./adminRoutes'));

module.exports = router;
