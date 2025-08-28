const Booking = require('../models/Booking');

const createBooking = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: 'Unauthorized: user not found' });
    }
    const booking = new Booking({ ...req.body, user: req.user.id });
    await booking.save();
    res.json(booking);
  } catch (err) {
    res.status(500).json({ error: 'Booking failed' });
  }
};

const getUserBookings = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: 'Unauthorized: user not found' });
    }
    const bookings = await Booking.find({ user: req.user.id });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
};

const getHelperBookings = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: 'Unauthorized: user not found' });
    }
    const bookings = await Booking.find({ helper: req.user.id });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
};

module.exports = {
  createBooking,
  getUserBookings,
  getHelperBookings
};
