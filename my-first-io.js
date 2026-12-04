// This module lets us work with files and folders.
const fs = require('fs');

// Get the filename from the command-line arguments.
const filePath = process.argv[2];

// Read the file synchronously.
const contents = fs.readFileSync(filePath, 'utf8');

// Split the text at every newline character.
const lines = contents.split('\n');

// Every newline creates an additional segment.
const numberOfNewlines = lines.length - 1;

// Print the final count.
console.log(numberOfNewlines);
