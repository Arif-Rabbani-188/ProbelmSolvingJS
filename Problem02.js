// Problem 1: Reverse a String
// Write a function that takes a string and returns it reversed.

// Example:

// Input: "hello"
// Output: "olleh"




// let input = "Programming";


function vowelsCount(input){

    let splitedInput = input.split("");
    let vowels = ["A", "E", "I", "O", "U"];
    let count = 0;

    for(let i = 0; i <= (splitedInput.length - 1); i++){
        if(vowels.includes(splitedInput[i].toUpperCase())){
            count += 1;
        }
    
    }
    return count;
}

console.log(vowelsCount("Programming"));