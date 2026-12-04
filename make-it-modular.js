// Import the custom module.
const mymodule = require('./mymodule');

// Get the directory from the first argument.
const directory = process.argv[2];

// Get the extension from the second argument.
const extension = process.argv[3];

// Call the imported function.
mymodule(directory, extension, function (err, files) {

  // Handle errors.
  if (err) {
    return console.error(err);
  }

  // Print each matching filename.
  files.forEach(function (file) {
    console.log(file);
  });

});