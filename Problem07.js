// Problem 7: Find Even Numbers in an Array
// Write a function that returns all even numbers from a given array.

// Example:

// Input: [1, 2, 3, 4, 5, 6]
// Output: [2, 4, 6]

let input = [1, 2, 3, 4, 5, 6];
let output = [];

for(let i = 0; i < input.length; i++){
    if(input[i] % 2 === 0 && output.includes(input[i]) === false){
        output.push(input[i])
    }
}

console.log(output);