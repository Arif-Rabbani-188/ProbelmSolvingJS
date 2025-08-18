// Problem 2: Count Vowels in a String
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

// Example:

// Input: "programming"
// Output: 3

function vowelsCount(input) {
    // Normalize the input string
  input = input.toUpperCase();
  // Split the input string into an array of characters
  let splitedInput = input.split("");
  // Initialize a variable to hold the vowels
  let vowels = ["A", "E", "I", "O", "U"];
  // Initialize a variable to hold the count of vowels
  let count = 0;

  // Loop through the array of characters
  for (let i = 0; i <= splitedInput.length - 1; i++) {
    // Check if the current character is a vowel
    if (vowels.includes(splitedInput[i].toUpperCase())) {
        // If it is, increment the count
      count += 1;
    }
  }
  return count;
}

// console.log(vowelsCount("Programming"));
