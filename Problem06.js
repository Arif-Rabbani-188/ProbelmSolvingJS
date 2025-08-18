// Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.

// Example:

// Input: [1, 2, 3, 4]
// Output: 10

function sumOfArray(input) {
    // Initialize the output variable
  let output = 0;

  // Loop through the input array
  for (let i = 0; i < input.length; i++) {
    // Add the current element to the output
    output += input[i];
  }
  return output;
}

// console.log(sumOfArray([1, 2, 3, 4]));
