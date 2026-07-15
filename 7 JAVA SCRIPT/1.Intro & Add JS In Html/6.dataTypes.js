

// In JavaScript There are total 8 data Types 


// 1 String 
// 2 null
// 3 Undefined 
// 4 Boolean
// 5 BigInt
// 6 Symbol
// 7 Number 
// 8 Object


Data Type     Description                                          Example
String        Textual data.                                        'hello', "hello world!", etc.
Number        An integer or a floating-point number.               3, 3.234, 3e-2, etc.
BigInt        An integer with arbitrary precision.                 900719925124740999n, 1n, etc.
Boolean       Any of two values: true or false.                    true, false
Undefined     A variable that has not been initialized.            let a;
Null          Represents a null value.                             let a = null;
Symbol        Unique and immutable identifiers.                    let value = Symbol('hello');
Object        A collection of key-value pairs.                     let student = { name: "Eleven" };




// Primitive Types: Stored in stack, immutable, passed by value.
// Example: String, Number, Boolean, Null, Undefined, Symbol, BigInt.

let a = "Apple";
let b = a; // Copying the value
b = "Mango";

console.log(a); // "Apple"
console.log(b); // "Mango"

// Non-Primitive Types: Stored in heap, mutable, passed by reference.
// Example: Object, Array, Function.

let obj1 = { name: "Eleven" };
let obj2 = obj1; // Reference is copied

obj2.name = "Mike";

console.log(obj1.name); // "Mike" (affected due to reference)
console.log(obj2.name); // "Mike"









// 1. String Example

let city = "Ahmedabad";
console.log("city:", city);

// Check type 

let cityType = typeof city;
console.log("Type of city:", cityType);

// 2. Number Example

let marks = 95;
console.log("marks:", marks);

// 3. BigInt Example

let population = 87878952155248545n;
console.log("population:", population);

// 4. Boolean Example

let hasLaptop = false;
console.log("hasLaptop:", hasLaptop);

// 5. Undefined Example

let favoriteGame;
console.log("favoriteGame:", favoriteGame);

// 6. Null Example

let selectedCourse = null;
console.log("selectedCourse:", selectedCourse);

// 7. Symbol Example

let employeeID = Symbol("employee");
console.log("employeeID:", employeeID.toString());

// 8. Object Example

let employee = {
    name: "Stephen",
    city: "Ahmedabad"
};
console.log("employee:", employee);




// Excercise no 1 


// 1. String Example

let country = "India";
console.log("country:", country);

// Check type

let countryType = typeof country;
console.log("Type of country:", countryType);

// 2. Number Example

let salary = 45000;
console.log("salary:", salary);

// 3. BigInt Example

let accountNumber = 9876543210987654321n;
console.log("accountNumber:", accountNumber);

// 4. Boolean Example

let isEmployee = true;
console.log("isEmployee:", isEmployee);

// 5. Undefined Example

let officeLocation;
console.log("officeLocation:", officeLocation);

// 6. Null Example

let project = null;
console.log("project:", project);

// 7. Symbol Example

let productID = Symbol("product");
console.log("productID:", productID.toString());

// 8. Object Example

let product = {
    name: "Laptop",
    brand: "Dell"
};

console.log("product:", product);


// Excercise no 2 



// 1. String Example

let language = "JavaScript";
console.log("language:", language);

// Check type

let languageType = typeof language;
console.log("Type of language:", languageType);

// 2. Number Example

let experience = 3;
console.log("experience:", experience);

// 3. BigInt Example

let mobileNumber = 9198765432109876543n;
console.log("mobileNumber:", mobileNumber);

// 4. Boolean Example

let isLoggedIn = true;
console.log("isLoggedIn:", isLoggedIn);

// 5. Undefined Example

let userAddress;
console.log("userAddress:", userAddress);

// 6. Null Example

let currentTask = null;
console.log("currentTask:", currentTask);

// 7. Symbol Example

let orderID = Symbol("order");
console.log("orderID:", orderID.toString());

// 8. Object Example

let user = {
    name: "Mike",
    profession: "Developer"
};

console.log("user:", user);