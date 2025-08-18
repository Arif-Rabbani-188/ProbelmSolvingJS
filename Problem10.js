// Problem 10: PingPong Challenge
// Write a function that prints numbers from 1 to 20.

// Example:

// For multiples of 3, print "Ping"
// For multiples of 5, print "Pong"
// For multiples of both 3 and 5, print "PingPong"
// If the number is not a multiple of 3 or 5, print the number itself
// Example Output:

// 1, 2, Ping, 4, Pong, Ping, 7, 8, Ping, Pong, 11, Ping, 13, 14, PingPong, 16 …..

function pingPong(input) {
  let output = "";
  // Loop through numbers 1 to input number
  for (let i = 1; i <= input; i++) {
    // Check if the number is a multiple of both 3 and 5
    if (i % 3 === 0 && i % 5 === 0) {
      output += "PingPong, ";
      continue;
    }
    // Check if the number is a multiple of 3
    if (i % 3 === 0) {
      output += "Ping, ";
      continue;
    }
    // Check if the number is a multiple of 5
    if (i % 5 === 0) {
      output += "Pong, ";
      continue;
    } 
    else {
      output += i + ", ";
    }
  }
  //slicing to remove the last comma and space
  output = output.slice(0, output.length - 2);

  return output;
}

// console.log(pingPong(20));
