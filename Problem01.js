// Problem 1: Reverse a String
// Write a function that takes a string and returns it reversed.

// Example:

// Input: "hello"
// Output: "olleh"

function reverseString(input) {
     // Split the input string into an array of characters
  let splitInput = input.split("");
  // Initialize a variable to hold the reversed string
  let output = "";

  // Reverse the array of characters
  for (let i = splitInput.length - 1; i >= 0; i--) {
     // Append each character to the output
    output += splitInput[i];
  }

  return output;
}

// console.log(reverseString("Hello"));
