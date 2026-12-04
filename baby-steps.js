// Start the total at zero.
let sum = 0;

// Loop through all arguments, starting at index 2.
for (let i = 2; i < process.argv.length; i++) {

  // Convert each argument from a string to a number.
  const number = Number(process.argv[i]);

  // Add the number to our running total.
  sum += number;
}

// Display the final result.
console.log(sum);