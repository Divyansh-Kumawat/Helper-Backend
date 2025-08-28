const express = require('express');
const { createBooking, getUserBookings, getHelperBookings } = require('../controllers/bookingController');
const router = express.Router();

router.post('/', createBooking);
router.get('/user', getUserBookings);
router.get('/helper', getHelperBookings);

module.exports = router;
