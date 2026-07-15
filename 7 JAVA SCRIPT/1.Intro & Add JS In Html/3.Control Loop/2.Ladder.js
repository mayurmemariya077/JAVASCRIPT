

// Ladder Explanation 


// An if-else-if ladder is used when we need to check multiple conditions one after another

//   As soon as one condition becomes true, its block of code is executed, and the remaining conditions are skipped



// Exaomple no 1 /

let marks = 90;

if (marks >= 80 && marks <= 100) {
  console.log("you have achieved A grade");
} else if (marks >= 70 && marks < 80) {
  console.log("you have achieved b grade");
} else if (marks >= 50 && marks < 70) {
  console.log("you have achieved c grade");
} else if (marks >= 35 && marks < 50) {
  console.log("you have achieved D grade");
} else {
  console.log("you have failed this examination");
}


// Example no 2 

let speed = 95;

if (speed >= 120) {
  console.log("You are overspeeding");
} else if (speed >= 90 && speed < 120) {
  console.log("Drive carefully");
} else if (speed >= 60 && speed < 90) {
  console.log("Safe driving speed");
} else if (speed >= 30 && speed < 60) {
  console.log("Driving slowly");
} else {
  console.log("Very slow speed");
}


// Example No 3 

let battery = 45;

if (battery >= 80 && battery <= 100) {
  console.log("Battery is fully charged");
} else if (battery >= 50 && battery < 80) {
  console.log("Battery level is good");
} else if (battery >= 20 && battery < 50) {
  console.log("Battery is getting low");
} else if (battery >= 1 && battery < 20) {
  console.log("Please charge your phone");
} else {
  console.log("Battery is Over");
}