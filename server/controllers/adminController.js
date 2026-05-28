const Trip = require('../models/Trip');
const Booking = require('../models/Booking');

exports.dashboard = async (req, res) => {
  const trips = await Trip.countDocuments();
  const bookings = await Booking.countDocuments();

  res.json({
    totalTrips: trips,
    totalBookings: bookings
  });
};
