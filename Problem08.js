// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.

// Example:

// Input: "hello world"
// Output: "Hello World"

function capitalizeFirstLetter(input) {
    let output = "";
    
    // Split the input string into words
  let splitedWords = input.split(" ");

    // Loop through each word
  for (let i = 0; i < splitedWords.length; i++) {
    // Loop through each character in the word
    for (let j = 0; j < splitedWords[i].length; j++) {
        // Capitalize the first letter
      if (j === 0) {
        output += splitedWords[i][0].toUpperCase();
        continue;
      }

      output += splitedWords[i][j];
    }
    // Add a space after each word
    output += " ";
  }
  return output.trim();
}

// console.log(capitalizeFirstLetter("hello world"));
