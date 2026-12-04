// Import Node.js's built-in HTTP module.
const http = require('http');

// Get the URL from the command line argument.
const url = process.argv[2];

// Send an HTTP GET request to the supplied URL.
http.get(url, function (response) {

  // Set the response encoding to UTF-8.
  response.setEncoding('utf8');

  // Listen for data events.
  response.on('data', function (data) {

    // Print each received chunk.
    console.log(data);

  });

}).on('error', function (error) {

  // Display an error if the request fails.
  console.error(error);

});