// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.

// Example:

// Input: [5, 1, 9, 3]
// Output: 9

function findMaxNumber(arr) {
    // Initialize a variable to hold the maximum number
  let compareVariable = arr[0];

  // Loop through the array
  for (let i = 0; i < arr.length; i++) {
    // Compare the current element with the maximum
    if (arr[i] > compareVariable) {
        // If the current element is greater, update the maximum
      compareVariable = arr[i];
    }
  }
  return compareVariable;
}

// console.log(findMaxNumber([5, 1, 9, 3]));
