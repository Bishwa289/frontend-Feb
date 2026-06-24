//Exception handling in JavaScript

// try {
//     // Code that might throw an exception
// } catch (error) {
//     // Code to handle the exception
// }

//example
try {
    let a = 10;
    let b = 0;
    let result = a / b;
    console.log(result);
} catch (error) {
    console.log("Error: " + error.message);
}
finally {
    console.log("Finally block executed");
}// it executes even if the try block throws an exception