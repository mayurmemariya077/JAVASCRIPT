


now using let


  let variable = "hello";

function checkBlockScope() {
  let variable = "hello";

  console.log("variable value", variable);

  if (true) {
    let variable = "override";

    let blockVariable = "this is block variable";
    console.log("variable value", variable);
  }

    can't access this
  console.log("what is the value of blockVariable", blockVariable);
}

checkBlockScope();

// rules

// variable declaration

let play;

play = "hide and sick";

// re intiliaziation can be possible;

play = "cricket";


console.log("play", play);

// in same scope we can't define same name variable again

// let play = "football";

// console.log("play", play);


    //    Example No 1 


// Declaration

let studentName;

// Initialization

studentName = "Thanos";

console.log("Student Name:", studentName);

// Re-initialization

studentName = "spider-man";

console.log("Updated Student Name:", studentName);


// Example no 2 

// Declaration

let productPrice;

// Initialization

productPrice = 500;

console.log("Original Price:", productPrice);

// Re-initialization

productPrice = 750;

console.log("Updated Price:", productPrice);