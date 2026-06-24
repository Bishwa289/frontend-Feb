//function declaration
//add two numbers
function add() {
    let c = 10 + 5;
    console.log(c);
}
//function call
add(); // 15
//to display on console we should call the function

//square of a number
function square() {
    let num = 4;
    let result = num * num;
    console.log(result);
}
square(); // 16

//area of circle
function areaOfCircle() {
    let radius = 5;
    let area = 3.14 * radius * radius;
    console.log(area);
}
areaOfCircle(); // 78.5

//simple interest
function simpleInterest() {
    let principal = 1000;
    let rate = 5;
    let time = 2;
    let interest = (principal * rate * time) / 100;
    console.log(interest);
}
simpleInterest(); // 100


//four types of functions

//1. without parameter and without return type
function greet() {
    let number = 10;
    console.log(number * number);
}
greet(); // 100


//2. with parameter and without return type
function greetUser(name) {
    console.log("Hello, " + name + "! Welcome to JavaScript functions!");
}
greetUser("Alice"); // Hello, Alice! Welcome to JavaScript functions!


//3. without parameter and with return type
function getCurrentYear() {
    let date = new Date();
    return date.getFullYear();
}
let year = getCurrentYear();
console.log(`the current year is: ${year}`); // Output: the current year is: 2024


//4. with parameter and with return type
function calculateAreaOfRectangle(length, width) {
    return length * width;
}
let area = calculateAreaOfRectangle(5, 3);
console.log(`the area of the rectangle is: ${area}`); // Output: the area of the rectangle is: 15


// in this four type we will do area of square
//1. without parameter and without return type
function areaOfSquare() {
    let side = 4;
    console.log(side * side);
}

areaOfSquare(); // 16

//2. with parameter and without return type
function areaOfSquareWithParam(side) {
    console.log(side * side);
}   
areaOfSquareWithParam(5); // 25

//3. without parameter and with return type
function areaOfSquareWithReturn() {
    let side = 6;
    return side * side;
}

let areaSquare = areaOfSquareWithReturn();
console.log(`the area of the square is: ${areaSquare}`); // Output: the area of the square is: 36

//4. with parameter and with return type
function areaOfSquareWithParamReturn(side) {
    return side * side;
}

console.log(`the area of the square is: ${areaOfSquareWithParamReturn(7)}`); // Output: the area of the square is: 49