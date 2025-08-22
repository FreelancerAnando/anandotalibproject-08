const express = require("express");
// const resData = require("../util/restaurant-data");
const memoryData = require("../util/memory-data"); // Use memory storage
const uuid = require("uuid");

const router = express.Router();


router.get("/restaurants", function (req, res) {
  let order = req.query.order;
  let nextOrder = "desc"; // Default order

  if (order !== "asc" && order !== "desc") {
    order = "asc"; // Default order
  }
  if (order === "desc") {
    nextOrder = "asc"; // Set next order to 'desc' if current is '
  }

  if (order !== "asc" && order !== "desc") {
    order = "asc"; // Default order
  }
  // const storedRestaurants = resData.getStoredRestaurants();
  const storedRestaurants = memoryData.getStoredRestaurants(); // Use memory storage

  storedRestaurants.sort(function (resA, resB) {
    if (
      (order === "asc" && resA.name > resB.name) ||
      (order === "desc" && resA.name < resB.name)
    ) {
      return 1;
    } else {
      return -1;
    }
  });

  res.render("restaurants", {
    numberOfRestaurants: storedRestaurants.length,
    restaurants: storedRestaurants,
    nextOrder: nextOrder, // Pass the current order to the template
  });
});


router.get("/restaurants/:id", function (req, res) {
  const restaurantId = req.params.id;
  // const storedRestaurants = resData.getStoredRestaurants();
  const storedRestaurants = memoryData.getStoredRestaurants();

  for (const restaurant of storedRestaurants) {
    if (restaurant.id === restaurantId) {
      return res.render("restaurant-detail", { restaurant: restaurant }); // Fix variable name
    }
  }
  res.status(404).render("404");
});


router.get("/recommend", function (req, res) {
  res.render("recommend");
});


router.post("/recommend", function (req, res) {
  const restaurant = req.body;
  restaurant.id = uuid.v4();
  // const restaurants = resData.getStoredRestaurants();
  const restaurants = memoryData.getStoredRestaurants();

  restaurants.push(restaurant);
  // resData.storedRestaurants(restaurants);
  memoryData.storedRestaurants(restaurants);
  res.redirect("/confirm");
});



module.exports = router;
