// Import Node.js's networking module.
const net = require('net');

// Get the port number from the command line.
const port = Number(process.argv[2]);

// Create a TCP server.
const server = net.createServer(function (socket) {

  // Create a Date object containing the current date/time.
  const date = new Date();

  // Helper function to add a leading zero when needed.
  function pad(number) {
    return String(number).padStart(2, '0');
  }

  // Build the required date format:
  // YYYY-MM-DD HH:MM
  const formattedDate =
    date.getFullYear() + '-' +
    pad(date.getMonth() + 1) + '-' +
    pad(date.getDate()) + ' ' +
    pad(date.getHours()) + ':' +
    pad(date.getMinutes());

  // Send the date/time to the connected client.
  // The newline indicates the end of the response.
  socket.end(formattedDate + '\n');

});

// Start listening for incoming connections.
server.listen(port);