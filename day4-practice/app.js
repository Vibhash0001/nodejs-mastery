const {add, subtract, multiply, divide} = require("./math");
const fs = require("fs");

const a = 10;
const b = 5;

console.log("Addition: ", add(a, b));
console.log("Subtraction: ",subtract(a, b));
console.log("Multiplication: ",multiply(a, b));
console.log("Division: ",divide(a, b));

fs.writeFileSync("calculator-results", 
    `
    Addition: ${add(a, b)}\n
    Subtraction: ${subtract(a, b)}\n
    Multiplication: ${multiply(a, b)}\n
    Division: ${divide(a, b)}
    `
)


// fs.writeFileSync("message.txt", "Hello this file is created");

// console.log("File created successfully");


// const message = fs.readFileSync("message.txt", "utf8");
// console.log(message);
