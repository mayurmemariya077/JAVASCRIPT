

// What Is Switch ?

// The switch statement is used to execute one block of code from multiple options


//  It compares the value of an expression with different case values

 
//  When a matching case is found, that block of code is executed


// Example No 1 

let day = 0;

switch (day) {
  case 0: {
    console.log("sunday");
    break;
  }

  case 1: {
    console.log("monday");
    break;
  }

  case 2: {
    console.log("tuesday");
    break;
  }
  case 3: {
    console.log("wednesday");
    break;
  }
  case 4: {
    console.log("thursday");
    break;
  }
  case 5: {
    console.log("friday");
    break;
  }
  case 6: {
    console.log("saturday");
    break;
  }
  default: {
    console.log("you have entered the wrong number");
  }
}


// Exapmle No 2

let carBrand = "BMW";

switch (carBrand) {
  case "Toyota": {
    console.log("Toyota is a reliable car");
    break;
  }

  case "BMW": {
    console.log("BMW is a luxury car");
    break;
  }

  case "Tesla": {
    console.log("Tesla is an electric car");
    break;
  }

  case "Mahindra": {
    console.log("Mahindra is a popular family car");
    break;
  }

  default: {
    console.log("Car brand not found");
  }
}


// Exapmle No 3


let month = 8;

switch (month) {
  case 1: {
    console.log("January");
    break;
  }

  case 2: {
    console.log("February");
    break;
  }

  case 3: {
    console.log("March");
    break;
  }

  case 4: {
    console.log("April");
    break;
  }

  case 5: {
    console.log("May");
    break;
  }

  case 6: {
    console.log("June");
    break;
  }

  case 7: {
    console.log("July");
    break;
  }

  case 8: {
    console.log("August");
    break;
  }

  case 9: {
    console.log("September");
    break;
  }

  case 10: {
    console.log("October");
    break;
  }

  case 11: {
    console.log("November");
    break;
  }

  case 12: {
    console.log("December");
    break;
  }

  default: {
    console.log("Invalid Month Number");
  }
}