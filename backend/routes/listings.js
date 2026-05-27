const express = require('express');
const router = express.Router();
const Listing = require('../models/Listing');

// GET all listings
router.get('/', async (req, res) => {
  try {
    const listings = await Listing.find().sort({ createdAt: -1 });
    res.json(listings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a new listing
router.post('/', async (req, res) => {
  const listing = new Listing(req.body);
  try {
    const newListing = await listing.save();
    res.status(201).json(newListing);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// POST to seed database with mock data
router.post('/seed', async (req, res) => {
  try {
    const mockData = [
      { title: "Recycled PET Flakes (Clear)", type: "PET", qty: "5000 kg", location: "Pune, MH", price: "₹48/kg", aiPrice: "₹45/kg", rating: 4.8, verified: true, image: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?q=80&w=400&auto=format&fit=crop" },
      { title: "Industrial HDPE Scrap", type: "HDPE", qty: "2000 kg", location: "Surat, GJ", price: "₹55/kg", aiPrice: "₹58/kg", rating: 4.5, verified: true, image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=400&auto=format&fit=crop" },
      { title: "PVC Pipe Offcuts", type: "PVC", qty: "8500 kg", location: "Chennai, TN", price: "₹32/kg", aiPrice: "₹30/kg", rating: 4.9, verified: true, image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=400&auto=format&fit=crop" },
      { title: "LDPE Packaging Film Bales", type: "LDPE", qty: "12000 kg", location: "Noida, UP", price: "₹62/kg", aiPrice: "₹60/kg", rating: 4.2, verified: false, image: "https://images.unsplash.com/photo-1595278069441-2cf29f8005a4?q=80&w=400&auto=format&fit=crop" },
      { title: "PP Injection Molding Granules", type: "PP", qty: "3000 kg", location: "Bengaluru, KA", price: "₹50/kg", aiPrice: "₹52/kg", rating: 5.0, verified: true, image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=400&auto=format&fit=crop" },
      { title: "Mixed Color PET Bottles Baled", type: "PET", qty: "15000 kg", location: "Hyderabad, TS", price: "₹40/kg", aiPrice: "₹42/kg", rating: 4.6, verified: true, image: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?q=80&w=400&auto=format&fit=crop" },
    ];
    await Listing.deleteMany({}); // Clear existing
    const seeded = await Listing.insertMany(mockData);
    res.json({ message: "Database seeded successfully", data: seeded });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
