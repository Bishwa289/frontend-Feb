//Higher Order Function
//A function that takes a function as an argument or returns a function as
//  output is called a higher-order function.


//this is a higher order function
function order(personName, callprepare, callserve) {
    console.log(`1. Order food for ${personName}`);
    callprepare(personName);
    callserve(personName);
}


//these are called as callback functions
function prepare(name) {
    console.log(`2. Prepare food for ${name}`);
}

function serve(name) {
    console.log(`3. Serve food to ${name}`);
}

order( "John", prepare, serve);

//output
//1. Order food for John
//2. Prepare food for John
//3. Serve food to John



const numbers = [1, 2, 3, 4, 5, 6];


// Step 1: Double each number
const doubled = numbers.map(num => num * 2);


// Step 2: Keep only numbers greater than 5
const filtered = doubled.filter(num => num > 5);


// Step 3: Find the sum of remaining numbers
const total = filtered.reduce((sum, num) => sum + num, 0);


console.log("Doubled:", doubled);   // [2, 4, 6, 8, 10, 12]
console.log("Filtered:", filtered); // [6, 8, 10, 12]
console.log("Total:", total); 