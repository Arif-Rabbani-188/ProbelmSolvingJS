// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.

// Example:

// Input: [1, 2, 2, 3, 4, 4]
// Output: [1, 2, 3, 4]


function removeDuplicates(arr) {
    let output = [];

    for (let i = 0; i < arr.length; i++) {
        if (!output.includes(arr[i])) {
            output.push(arr[i]);
        }
    }
    return output;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));
