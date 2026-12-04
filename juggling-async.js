// Import the HTTP module.
const http = require('http');

// Store the three URLs supplied by the user.
const urls = [
  process.argv[2],
  process.argv[3],
  process.argv[4]
];

// Create an array to store the responses.
// Each response will be stored at its original index.
const results = [];

// Count how many requests have finished.
let completed = 0;

// Define a function that downloads one URL.
function fetchData(index) {

  // Start an HTTP GET request.
  http.get(urls[index], function (response) {

    // Convert incoming data to readable text.
    response.setEncoding('utf8');

    // Start with an empty response string.
    let body = '';

    // Collect every incoming data chunk.
    response.on('data', function (chunk) {
      body += chunk;
    });

    // This event runs when the response is complete.
    response.on('end', function () {

      // Save the response at its original position.
      results[index] = body;

      // Increase the completed request counter.
      completed++;

      // Check whether all three requests have finished.
      if (completed === 3) {

        // Print the responses in their original order.
        results.forEach(function (result) {
          console.log(result);
        });

      }
    });

  }).on('error', function (error) {
    console.error(error);
  });
}

// Start all three requests.
fetchData(0);
fetchData(1);
fetchData(2);