// const express = require('express');

// const resData = require('../util/restaurant-data');

// const uuid = require('uuid');

// const router = express.Router();


// app.get("/restaurants", function (req, res) {
//   const storedRestaurants = resData.getStoredRestaurants();

//   res.render("restaurants", {
//     numberOfRestaurants: storedRestaurants.length,
//     restaurants: storedRestaurants,
//   });
// });

// app.get("/restaurants/:id", function (req, res) {
//   const restaurantId = req.params.id;
//   const storedRestaurants = resData.getStoredRestaurants();

//   for (const restaurant of storedRestaurants) {
//     if (restaurant.id === restaurantId) {
//       return res.render("restaurant-detail", { restaurants: restaurant });
//     }
//   }

//   res.status(404).render("404");
// });

// app.get("/recommend", function (req, res) {
//   res.render("recommend");
// });

// app.post("/recommend", function (req, res) {
//   const restaurant = req.body;
//   restaurant.id = uuid.v4();
//   const restaurants = resData.getStoredRestaurants();

//   restaurants.push(restaurant);

//   resData.storedRestaurants(restaurants);

//   res.redirect("/confirm");
// });

// app.get("/confirm", function (req, res) {
//   res.render("confirm");
// });


// module.exports = router;



// new code snippet


const express = require('express');
const resData = require('../util/restaurant-data');
const uuid = require('uuid');

const router = express.Router();

// Fixed: Use router instead of app
router.get('/restaurants', function (req, res) {
  let order = req.query.order ;
  let nextOrder = 'desc'; // Default order

  if (order !== 'asc' && order !== 'desc') {
    order = 'asc'; // Default order
  }
  if (order === 'desc') {
    nextOrder = 'asc'; // Set next order to 'desc' if current is '
  }
 


  if (order !== 'asc' && order !== 'desc') {
    order = 'asc'; // Default order
  }
  const storedRestaurants = resData.getStoredRestaurants();

  storedRestaurants.sort( function (resA, resB) {
    if (
      order === 'asc' && resA.name > resB.name ||
      order === 'desc' && resA.name < resB.name
    ) {
      return 1;
    }
    else {
      return -1;
    }
    
  })

  res.render('restaurants', {
    numberOfRestaurants: storedRestaurants.length,
    restaurants: storedRestaurants,
    nextOrder: nextOrder, // Pass the current order to the template
  });
});

// Fixed: Use router instead of app 1
// router.get('/restaurants/:id', function (req, res) {
//   const restaurantId = req.params.id;
//   const storedRestaurants = resData.getStoredRestaurants();

//   for (const restaurant of storedRestaurants) {
//     if (restaurant.id === restaurantId) {
//     //   return res.render('restaurant-detail', { restaurant: restaurant }); // Also fixed variable name

//       // ...
//          return res.render('restaurant-detail', { restaurant: restaurant }); // Fix variable name
//     }
//   }

//   res.status(404).render('404');
// });

// filepath: app.js (or your main server file) app 2
router.get('/restaurants/:id', function(req, res) {
  const restaurantId = req.params.id;
  // Assuming you have a way to fetch restaurant data by ID
  const restaurant = getRestaurantById(restaurantId); 

  if (!restaurant) {
    // Handle the case where the restaurant is not found (e.g., 404 error)
    return res.status(404).render('404'); // You'd need a 404.ejs template
  }

  res.render('restaurant-detail', { restaurant: restaurant });
});

// Fixed: Use router instead of app
router.get('/recommend', function (req, res) {
  res.render('recommend');
});

// Fixed: Use router instead of app
router.post('/recommend', function (req, res) {
  const restaurant = req.body;
  restaurant.id = uuid.v4();
  const restaurants = resData.getStoredRestaurants();

  restaurants.push(restaurant);
  resData.storedRestaurants(restaurants);

  res.redirect('/confirm');
});

// Removed the /confirm route handler - should be in default.js
// router.get('/confirm', function (req, res) {
//   res.render('confirm');
// });

module.exports = router;