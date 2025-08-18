// Problem 2: Count Vowels in a String
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

// Example:

// Input: "programming"
// Output: 3

function vowelsCount(input) {
  let splitedInput = input.split("");
  let vowels = ["A", "E", "I", "O", "U"];
  let count = 0;

  for (let i = 0; i <= splitedInput.length - 1; i++) {
    if (vowels.includes(splitedInput[i].toUpperCase())) {
      count += 1;
    }
  }
  return count;
}

// console.log(vowelsCount("Programming"));
