// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.

// Example:

// Input: [5, 1, 9, 3]
// Output: 9

let input = [5, 1, 9, 3];
let compareVariable = input[0]

for(let i = 0; i < input.length; i++){
    if(input[i] > compareVariable){
        compareVariable = input[i];
    }
}

console.log(compareVariable)