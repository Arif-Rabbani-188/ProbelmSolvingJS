// Problem 9: Find the Factorial of a Number
// Write a function that calculates the factorial of a number using a loop.

// Example:

// Input: 5
// Output: 120


function factorial(input) {
let output = 1;

    for (let i = 1; i <= input; i++) {
        output *= i;
    }
    return output;
}

console.log(factorial(5));