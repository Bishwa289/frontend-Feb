//function declaration
function greet() {
    console.log("Hello i am don from function declaration");
}
greet();


//function ExpressionS
let greet1 = function() {
    console.log("har har modi from function expreesion");
}
greet1();

//Arrow Function
let greet2 = () => console.log("This is an Arrow function in javascript");
greet2();

//IIFE (Immediately Invoked Function Expression) or Anonymous Self-Executing Function
(function() {
    console.log("This is an IIFE in javascript");
})()


//Assignment - 4 ways you need to create a func for adding 3 numbers
//1. function declaration
//2. function expression
//3. arrow function
//4. IIFE

//1. function declaration
function add() {
    let a = 10;
    let b = 5;
    let c = a + b;
    console.log("This sum is from function declaration", c);
}
add();

//2. function expression
let add1 = function() {
    let a = 10;
    let b = 5;
    let c = a + b;
    console.log("This sum is from function expression", c);
}
add1();

//3. arrow function
let add2 = () => {
    let a = 10;
    let b = 5;
    let c = a + b;
    console.log("This sum is from arrow function", c);
}
add2();

//4. IIFE
(function() {
    let a = 10;
    let b = 5;
    let c = a + b;
    console.log("This sum is from IIFE", c);
})() 



//1.function declartion
function a1(a, b, c) {
    let res=a+b+c;
    console.log(res);
}
a1(5,6,6);

//2.function expression
let a2= function(x,y,z) {
    let sum=x+y+z;
    console.log(sum);
}
a2(10,20,30);

//3.arrow function
let a3 =(c,d,e)=>c+d+e;
console.log(a3(45,18,34));

//4 . IIFE
(function(r,s,t){
    let sum3=r+s+t;
    console.log(sum3);
})(5,5,5);