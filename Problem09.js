// Problem 9: Find the Factorial of a Number
// Write a function that calculates the factorial of a number using a loop.

// Example:

// Input: 5
// Output: 120

function factorial(input) {
    // Calculate the factorial using a loop
  let output = 1;
    // Loop through numbers from 1 to input
  for (let i = 1; i <= input; i++) {
    // Multiply the current number with the output
    output *= i;
  }
  return output;
}

// console.log(factorial(5));
