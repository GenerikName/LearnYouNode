// Import the File System module.
const fs = require('fs');

// Import the Path module.
const path = require('path');

// Get the directory from the first argument.
const directory = process.argv[2];

// Get the extension from the second argument.
const extension = '.' + process.argv[3];

// Read the directory asynchronously.
fs.readdir(directory, function (err, files) {

  // If an error occurs, display it and stop.
  if (err) {
    console.error(err);
    return;
  }

  // Loop through every filename returned.
  files.forEach(function (file) {

    // Extract the extension from the filename.
    const fileExtension = path.extname(file);

    // Check whether it matches the requested extension.
    if (fileExtension === extension) {

      // Print the matching filename.
      console.log(file);
    }
  });

});