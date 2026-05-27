const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, required: true },
  qty: { type: String, required: true },
  location: { type: String, required: true },
  price: { type: String, required: true },
  aiPrice: { type: String, required: true },
  rating: { type: Number, default: 0 },
  verified: { type: Boolean, default: false },
  image: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Listing', listingSchema);
