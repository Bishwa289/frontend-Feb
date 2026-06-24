console.log(a); // undefined because the variable is hoisted
var a = 10;
console.log(a);

//hoisting happens at the time of memory allocation

//let and const are not hoisted because they are present at temporary dead zone and
//  they comes out of tdz after initialization

//var is hoisted at the top


greet(); // this will execute because by default the function made by function declaration is hoisted
function greet() {
    console.log("Hello i am don from function declaration");
}



