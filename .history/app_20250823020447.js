// const path = require('path');
// const express = require('express');
// const app = express();



// const defaultRoutes = require('./routes/default');
// const restaurantRoutes = require('./routes/restaurants'); 

// app.set('views', path.join(__dirname, 'views'));
// app.set('view engine', 'ejs');

// app.use(express.static('public'));
// app.use(express.urlencoded({ extended: false }));


// app.use('/', defaultRoutes);
// app.use('/', restaurantRoutes); 


// app.use(function (req, res) {
//   res.status(404).render('404');
// });

// app.use(function (error, req, res, next) {

//   res.status(500).render('500');
// });

// app.listen(3000);


const path = require('path');
const express = require('express');
const serverless = require('serverless-http'); // Add this

const app = express();

const defaultRoutes = require('./routes/default');
const restaurantRoutes = require('./routes/restaurants'); 

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.static('public'));
app.use(express.urlencoded({ extended: false }));

app.use('/', defaultRoutes);
app.use('/', restaurantRoutes); 

app.use(function (req, res) {
  res.status(404).render('404');
});

app.use(function (error, req, res, next) {
  res.status(500).render('500');
});

// Comment out the app.listen for Vercel
// app.listen(3000);

// Export the app for Vercel
module.exports = app;
module.exports.handler = serverless(app); // Add this for Vercel
