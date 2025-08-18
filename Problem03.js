// Problem 3: Check for Palindrome
// Write a function that checks if a string is a palindrome (reads the same forward and backward).

// Example:

// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

function isPalindrome(input) {
  input = input.toUpperCase();
  let reversedInput = "";

  let splitedInput = input.split("");

  let output = false;

  for (let i = splitedInput.length - 1; i >= 0; i--) {
    reversedInput += splitedInput[i];
  }

  if (input === reversedInput) {
    output = true;
  }
  return output;
}

// console.log(isPalindrome("madam"));
