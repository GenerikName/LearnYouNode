// Import the HTTP module.
const http = require('http');

// Import through2-map.
// This package transforms data passing through a stream.
const map = require('through2-map');

// Create an HTTP server.
const server = http.createServer(function (request, response) {

  // Check whether the incoming request uses POST.
  if (request.method === 'POST') {

    // Pipe incoming request data through a transformation.
    request
      .pipe(map(function (chunk) {

        // Convert the received data into a string.
        // Then convert all characters to uppercase.
        return chunk.toString().toUpperCase();

      }))
      // Send the transformed data back to the client.
      .pipe(response);

  } else {

    // Return a response for unsupported request methods.
    response.statusCode = 405;
    response.end('Method Not Allowed');
  }

});

// Get the port number from the command-line argument.
const port = Number(process.argv[2]);

// Start the HTTP server.
server.listen(port);