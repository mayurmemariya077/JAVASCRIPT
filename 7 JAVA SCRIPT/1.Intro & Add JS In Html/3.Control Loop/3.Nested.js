
// What Is  Nested ?

// A Nested if statement means placing one if statement inside another if statement


//  It is used when a second condition should be checked only if the first condition is true



// Example No 1

let age = 18;

let drivingLicense = true;

if (age >= 18) {
  if (drivingLicense === true) {
    console.log("you can drive vehicle");

  } else {
    console.log("you have to register for driving license In RTO");

  }
} else {
  console.log("you are not eligible for driving car");
}


// Example No 2 

let marks = 82;

let attendance = true;

if (marks >= 35) {
  if (attendance === true) {
    console.log("You passed the exam");
  } else {
    console.log("Attendance is required to pass");
  }
} else {
  console.log("You failed the exam");
}


// Example No 3

let accountBalance = 12000;

let pinVerified = true;

if (accountBalance >= 5000) {
  if (pinVerified === true) {
    console.log("Cash withdrawal successful");
  } else {
    console.log("Invalid ATM PIN");
  }
} else {
  console.log("Insufficient account balance");
}