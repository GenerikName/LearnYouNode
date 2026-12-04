const fs = require('fs');
const path = require('path');

module.exports = function (directory, extension, callback) {

  // Read the directory asynchronously.
  fs.readdir(directory, function (err, files) {

    // If an error occurs, pass it to the main program.
    if (err) {
      return callback(err);
    }

    // Keep only files with the requested extension.
    const filteredFiles = files.filter(function (file) {
      return path.extname(file) === '.' + extension;
    });

    // Return the filtered filenames.
    callback(null, filteredFiles);
  });
};
