// Import the HTTP module.
const http = require('http');

// Import the File System module.
const fs = require('fs');

// Get the port number from the first argument.
const port = Number(process.argv[2]);

// Get the file path from the second argument.
const filePath = process.argv[3];

// Create an HTTP server.
const server = http.createServer(function (request, response) {

  // Create a readable stream for the requested file.
  const fileStream = fs.createReadStream(filePath);

  // If the file cannot be read, return an error response.
  fileStream.on('error', function () {
    response.statusCode = 500;
    response.end('Unable to read file');
  });

  // Pipe the file contents into the HTTP response.
  fileStream.pipe(response);

});

// Start listening on the specified port.
server.listen(port);