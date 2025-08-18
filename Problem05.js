// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.

// Example:

// Input: [1, 2, 2, 3, 4, 4]
// Output: [1, 2, 3, 4]

function removeDuplicates(arr) {
    // Initialize an empty array to hold the unique elements
  let output = [];

  // Loop through the input array
  for (let i = 0; i < arr.length; i++) {
    // Check if the current element is not already in the output array
    if (!output.includes(arr[i])) {
        // If it is not, add it to the output array
      output.push(arr[i]);
    }
  }
  return output;
}

// console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));
