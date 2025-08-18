// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.

// Example:

// Input: [5, 1, 9, 3]
// Output: 9

function findMaxNumber(arr) {
    let compareVariable = arr[0];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > compareVariable) {
            compareVariable = arr[i];
        }
    }
    return compareVariable;
}

console.log(findMaxNumber([5, 1, 9, 3]));