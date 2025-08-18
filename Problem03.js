// Problem 3: Check for Palindrome
// Write a function that checks if a string is a palindrome (reads the same forward and backward).

// Example:

// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

function isPalindrome(input) {
    // Normalize the input string
  input = input.toUpperCase();
  let reversedInput = "";

  // Split the input string into an array of characters
  let splitedInput = input.split("");

  let output = false;
  
  // Reverse the array of characters
  for (let i = splitedInput.length - 1; i >= 0; i--) {
    // Append each character to the reversedInput
    reversedInput += splitedInput[i];
  }

  // Check if the original input is equal to the reversed input
  if (input === reversedInput) {
    output = true;
  }
  return output;
}

// console.log(isPalindrome("madam"));
