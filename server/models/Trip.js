const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
  departure: String,
  destination: String,
  date: String,
  price: Number,
  seats: Number
});

module.exports = mongoose.model('Trip', tripSchema);