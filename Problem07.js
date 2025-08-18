// Problem 7: Find Even Numbers in an Array
// Write a function that returns all even numbers from a given array.

// Example:

// Input: [1, 2, 3, 4, 5, 6]
// Output: [2, 4, 6]

function findEvenNumbers(input) {
    // Initialize an empty array to hold the even numbers
  let output = [];
    // Loop through the input array
  for (let i = 0; i < input.length; i++) {
    // Check if the current element is even
    if (input[i] % 2 === 0 && output.includes(input[i]) === false) {
        // If it is even, add it to the output array
      output.push(input[i]);
    }
  }
  return output;
}

// console.log(findEvenNumbers([1, 2, 3, 4, 5, 6]));
