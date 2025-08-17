// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.

// Example:

// Input: [1, 2, 2, 3, 4, 4]
// Output: [1, 2, 3, 4]


let input = [1, 2, 2, 3, 4, 4];
let initialNumber = input[0];
let output = []

for(let i = 0; i < input.length; i++){
    if(output.includes(input[i])){
        continue
    }
    else{
        output.push(input[i])
    }
}

console.log(output);