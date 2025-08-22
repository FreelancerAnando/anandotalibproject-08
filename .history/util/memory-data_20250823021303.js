// util/memory-data.js
let restaurants = [];

function getStoredRestaurants() {
  return restaurants;
}

function storeRestaurants(newRestaurants) {
  restaurants = newRestaurants;
}

module.exports = {
  getStoredRestaurants,
  storeRestaurants
};