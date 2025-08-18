// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.

// Example:

// Input: "hello world"
// Output: "Hello World"

function capitalizeFirstLetter(input) {
    let output = "";

let splitedWords = input.split(" ");

    for (let i = 0; i < splitedWords.length; i++) {
        for (let j = 0; j < splitedWords[i].length; j++) {
            if (j === 0) {
                output += splitedWords[i][0].toUpperCase();
                continue;
            }

            output += splitedWords[i][j];
        }
        output += " ";
    }
    return output.trim();
}

console.log(capitalizeFirstLetter("hello world"));