const Trip = require('../models/Trip');

exports.getTrips = async (req, res) => {
  const trips = await Trip.find();
  res.json(trips);
};

exports.createTrip = async (req, res) => {
  const trip = new Trip(req.body);
  await trip.save();
  res.json(trip);
};
