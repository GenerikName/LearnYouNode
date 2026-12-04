// Import the HTTP module.
const http = require('http');

// Import the URL module.
// It allows us to extract paths and query parameters.
const url = require('url');

// Get the port number from the command line.
const port = Number(process.argv[2]);

// Create the HTTP server.
const server = http.createServer(function (request, response) {

  // Parse the incoming URL.
  // The second argument, true, tells Node.js
  // to convert query parameters into an object.
  const parsedUrl = url.parse(request.url, true);

  // Get the ISO date string from the query parameter.
  const iso = parsedUrl.query.iso;

  // Convert the ISO date string into a Date object.
  const date = new Date(iso);

  // Prepare the response as JSON.
  response.writeHead(200, {
    'Content-Type': 'application/json'
  });

  // Check whether the requested endpoint is parsetime.
  if (parsedUrl.pathname === '/api/parsetime') {

    // Extract the hour, minute, and second.
    const result = {
      hour: date.getHours(),
      minute: date.getMinutes(),
      second: date.getSeconds()
    };

    // Convert the JavaScript object into JSON text.
    response.end(JSON.stringify(result));

  }

  // Check whether the requested endpoint is unixtime.
  else if (parsedUrl.pathname === '/api/unixtime') {

    // Get the number of milliseconds since
    // January 1, 1970 (Unix epoch).
    const result = {
      unixtime: date.getTime()
    };

    // Convert the object into JSON and send it.
    response.end(JSON.stringify(result));

  }

  // Handle an unknown endpoint.
  else {

    response.statusCode = 404;
    response.end(JSON.stringify({
      error: 'Not Found'
    }));

  }

});

// Start listening for incoming HTTP requests.
server.listen(port);