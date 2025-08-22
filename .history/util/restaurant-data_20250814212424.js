// const path = require('path');
// const fs = require('fs');
// // const filePath = path.join(__dirname, ".." ,'data', 'restaurants.json');

const path = require('path');
const fs = require('fs');
const filePath = path.join(__dirname, "..", 'data', 'restaurants.json');


// function getStoredRestaurants() {
//     const filePath = path.join(__dirname, 'data', 'restaurants.json');
  
//     const fileData = fs.readFileSync(filePath);
//     const storedRestaurants = JSON.parse(fileData);

//     return storedRestaurants;
//   }

 function getStoredRestaurants() {
   const fileData = fs.readFileSync(filePath);
   const storedRestaurants = JSON.parse(fileData);
   return storedRestaurants;
 }

// function storedRestaurants(StroableRestaurants) {
//     const filePath = path.join(__dirname, 'data', 'restaurants.json');
  
//     fs.writeFileSync(filePath, JSON.stringify(storedRestaurants));
//   }

function storedRestaurants(storableRestaurants) { // corrected parameter name
   fs.writeFileSync(filePath, JSON.stringify(storableRestaurants));
 }

// module.exports = {
//   getStoredRestaurants : getStoredRestaurants,
//   storedRestaurants : storedRestaurants
// };

 module.exports = {
   getStoredRestaurants: getStoredRestaurants,
   storedRestaurants: storedRestaurants
 };