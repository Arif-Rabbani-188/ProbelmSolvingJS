// Problem 1: Reverse a String
// Write a function that takes a string and returns it reversed.

// Example:

// Input: "hello"
// Output: "olleh"




// let input = "Hello"
// let splitInput = input.split("")
// let output = "";

function reverseString(input){
     let splitInput = input.split("");
     let output = "";

     for(let i =splitInput.length - 1; i >= 0; i--){
          output += splitInput[i];
     }

     return output;
}


console.log(reverseString("Hello"));