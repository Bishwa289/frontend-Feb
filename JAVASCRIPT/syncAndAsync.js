console.log("1. Open Book MyShow"); //8sec
console.log("2. Choose Movie"); //3sec
console.log("3. Choose Seat"); // 5sec
console.log("4. Pay");  // 1sec
console.log("5. Enjoy Movie"); // 2sec

console.log("--------------------------------------------------");
console.log("--------------------------------------------------");

//settimeout
setTimeout(() => {
    console.log("1. Open Book MyShow");
}, 8000);

setTimeout(() => {
    console.log("2. Choose Movie");
}, 3000);

setTimeout(() => {
    console.log("3. Choose Seat");
}, 5000);

setTimeout(() => {
    console.log("4. Pay");
}, 1000);

setTimeout(() => {
    console.log("5. Enjoy Movie");
}, 2000);
console.log("--------------------------------------------------");
console.log("--------------------------------------------------");

//callbacks
setTimeout(() => {
    console.log("1. Open Book MyShow");
    setTimeout(() => {
        console.log("2. Choose Movie");
        setTimeout(() => {
            console.log("3. Choose Seat");
            setTimeout(() => {
                console.log("4. Pay");
                setTimeout(() => {
                    console.log("5. Enjoy Movie");
                }, 2000);
            }, 1000);
        }, 5000);
    }, 3000);
}, 8000);
//here inner function will wait for outer function to complete then it will execute and this goes on and on
//callbacks are used to handle asynchronous operations

//What do you mean by callback hell?
//Callback hell is a pattern in JavaScript where multiple nested callbacks 
//are used to handle asynchronous operations. This can make the code hard to read and maintain.
//also called event looping