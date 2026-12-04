// Import the File System module.
const fs = require('fs');

// Get the filename from the command-line arguments.
const filePath = process.argv[2];

// Read the file asynchronously.
fs.readFile(filePath, 'utf8', function (err, contents) {

  // Check whether an error occurred.
  if (err) {
    console.error(err);
    return;
  }

  // Split the file contents at every newline.
  const lines = contents.split('\n');

  // Count the newline characters.
  const numberOfNewlines = lines.length - 1;

  // Display the result.
  console.log(numberOfNewlines);

});
