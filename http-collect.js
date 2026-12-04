// Import the HTTP module.
const http = require('http');

// Get the URL from the command line arguments.
const url = process.argv[2];

// Start an HTTP GET request.
http.get(url, function (response) {

  // Convert the incoming response into text.
  response.setEncoding('utf8');

  // Create an empty string to store the response.
  let body = '';

  // Every time a data chunk arrives, add it
  // to the existing response string.
  response.on('data', function (chunk) {
    body += chunk;
  });

  // The end event runs after all response data
  // has been received.
  response.on('end', function () {

    // Display the total number of characters.
    console.log(body.length);

    // Display the complete response body.
    console.log(body);

  });

}).on('error', function (error) {

  // Display errors if the request fails.
  console.error(error);

});