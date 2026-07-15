

const

block scope

function activity() {
  const game = "gta-5";

  function otherActivity() {
    var exercise = "running";

    console.log("current exercise", exercise);
  }

  console.log("game", game);
  otherActivity();

    console.log("what is the current exercise you are doing", exercise);
}

activity();

// variable declaration

// const task;

const task = "project complete";

// console.log("task", task);

// re initialization is not possible

// task = "learning new concept";

// console.log(task);

//  when using variable in program follow this hierarchies

// const -> let -> var

const person = {
  name: "alice",
};

person.name = "charlie";

console.log(person.name);



    //  Example no 1 



// Declaration + Initialization also you need to initilization at same time in const 

const college = " Indian Institute Of Management";

console.log("College Name:", college);

//  Re-initialization is not possible because const has fixed value 

// college = "GTU";

console.log("College Name:", college);





    //   Example no 2

    // Declaration + Initialization
const car = {
  brand: "Toyota",
  color: "White",
};

console.log("Before Update:", car);

//  Object property can be changed

car.color = "Black";

console.log("After Update:", car);

//  Re-initialization is not possible

// car = {

//   brand: "BMW",

//   color: "Blue",
// };







