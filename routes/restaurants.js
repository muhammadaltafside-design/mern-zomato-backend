// routes/restaurants.js

const express = require("express");
const router = express.Router();

// Dummy restaurant data
const restaurants = [
  {
    id: 1,
    name: "Demo Cafe",
    city: "Sydney",
    cuisine: ["Cafe", "Snacks"],
    image: "https://via.placeholder.com/600x300?text=Demo+Cafe",
  },
  {
    id: 2,
    name: "Sample Diner",
    city: "Melbourne",
    cuisine: ["Dinner"],
    image: "https://via.placeholder.com/600x300?text=Sample+Diner",
  },
  {
    id: 3,
    name: "Outback Grill",
    city: "Perth",
    cuisine: ["BBQ", "Grill"],
    image: "https://via.placeholder.com/600x300?text=Outback+Grill",
  },
  {
    id: 4,
    name: "Perth Bites",
    city: "Perth",
    cuisine: ["Fusion", "Seafood"],
    image: "https://via.placeholder.com/600x300?text=Perth+Bites",
  },
  {
    id: 5,
    name: "Brisbane Breeze",
    city: "Brisbane",
    cuisine: ["Continental", "Vegan"],
    image: "https://via.placeholder.com/600x300?text=Brisbane+Breeze",
  },
];

// GET /api/restaurants
router.get("/", (req, res) => {
  console.log("GET /api/restaurants hit"); // Add this line
  res.json(restaurants);
});

// ✅ NEW: GET /api/restaurants/:id
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const restaurant = restaurants.find((r) => r.id === id);

  if (restaurant) {
    res.json(restaurant);
  } else {
    res.status(404).json({ error: "Restaurant not found" });
  }
});

module.exports = router;
