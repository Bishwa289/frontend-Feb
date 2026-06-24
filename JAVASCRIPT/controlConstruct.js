//Control Construct in JavaScript

//1. Conditional Statement
//i. if
//ii. else
//iii. else if ladder
//iv. nested if
//v. switch

//2. Looping/Iteration
//i. for loop
//ii. while loop
//iii. do while loop
//iv. for in loop(object)
//v. for of loop(array)

//3.jumping/flow control
//i. break
//ii. continue
//iii. return


//Basic Questions

//1. If Statement - A student is eligible for voting if age = 18.
const age = 18;
if (age >= 18) {
    console.log("You are eligible for voting");
}

console.log("--------------------------------------------------");

//2.If-Else Statement - Write a program to check if a number is positive or negative.
const num = 10;
if (num > 0) {
    console.log("The number is positive");
} else {
    console.log("The number is negative");
}

console.log("--------------------------------------------------");

//2. If-Else Ladder- Check if a number is positive, negative, or zero.
const b = 0;
if (b > 0) {
    console.log("The number is positive");
} else if (b < 0) {
    console.log("The number is negative");
} else {
    console.log("The number is zero");
}

console.log("--------------------------------------------------");

//3. Nested If - A student passes if marks >= 40. If marks >= 80, show Distinction.
const marks = 90;
if (marks >= 40) {
    if (marks >= 80) {
        console.log("Distinction");
    } else {
        console.log("Pass");
    }
}

console.log("--------------------------------------------------");

//4. Switch Case. Print the grade based on letter (A=Excellent, B=Good, C=Average, D=Poor).
const letter = "A";
switch (letter) {
    case "A":
        console.log("Excellent");
        break;
    case "B":
        console.log("Good");
        break;
    case "C":
        console.log("Average");
        break;
    case "D":
        console.log("Poor");
        break;
    default:
        console.log("Invalid");
        break;
}

//5.For Loop - Print the first 10 natural numbers.
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

console.log("--------------------------------------------------");

//6. While Loop - Print the first 10 natural numbers.
let i = 1;
while (i <= 10) {
    console.log(i);
    i++;
}

console.log("--------------------------------------------------");

//7. Do While Loop - Keep asking pin number until user enters pin 1234.
const pin = "1234";
let userPin;
do {
    userPin = prompt("Enter your pin number");
    if (userPin === null) {
        console.log("Prompt cancelled");
        break;
    }
    if (userPin === pin) {
        console.log("Pin Matched");
    } else {
        console.log("Pin Not Matched");
    }
} while (userPin !== pin);

console.log("--------------------------------------------------");

//8. for of Loop - Print all fruits in basket.
const basket = ["apple", "banana", "cherry", "date", "elderberry"];
for (const fruit of basket) {
    console.log(fruit);
    //to print node js terminal in same line use "process.stdout.write(fruit + " ")" instead of "console.log(fruit)";
}

console.log("--------------------------------------------------");

//9. for in loop - Print all student details from an object.
const student = {
    name: "John",
    age: 20,
    grade: "A"
};
for (let key in student) {
    console.log(key + ": " + student[key]);
}

console.log("--------------------------------------------------");

//10. for each loop - print all number square in an array.
const numArray = [1, 2, 3, 4, 5];
numArray.forEach(function (value) {
    console.log(value * value);
});
//or
numArray.forEach((value) => {
    console.log(value * value);
});

//forEach loop syntax
//array.forEach(function(currentValue, index, arr), thisValue)
//currentValue - The current element being processed in the array.
//index - The index of the current element being processed in the array.
//arr - The array forEach is being called upon.
//thisValue - The value to use as this when executing callback.
//Example
const d = [1, 2, 3, 4, 5];
d.forEach(function (num, index, arr) {
    console.log(num, index, arr);
});

console.log("--------------------------------------------------");

//11. break - Stop the loop if the number is 5.
const numbersForBreak = [1, 2, 3, 4, 5];
for (let i = 0; i < numbersForBreak.length; i++) {
    if (numbersForBreak[i] === 5) {
        console.log("Breaking at 5");
        break;
    }
    console.log(numbersForBreak[i]);
}

console.log("--------------------------------------------------");

//12. continue - Skip the current iteration if the number is 3.
const numbersForContinue = [1, 2, 3, 4, 5];
for (let i = 0; i < numbersForContinue.length; i++) {
    if (numbersForContinue[i] === 3) {
        console.log("Skipping 3");
        continue;
    }
    console.log(numbersForContinue[i]);
}

console.log("--------------------------------------------------");

//13. return - Return the sum of all even numbers in an array.
const numbersForSum = [1, 2, 3, 4, 5];
function sumOfEvenNumbers(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            sum += arr[i];
        }
    }
    return sum;
}
console.log(sumOfEvenNumbers("returned sum is: ",numbersForSum));







