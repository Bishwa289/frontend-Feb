//Array 2 ways
//in javascript arrays are heterogeneous meaning they can contain different data types

//1. using []    index 0  1 . . . n-1   here n is length n=5, n-1=4
let a1 = [101, "harsh", true , 3.14, null];

//2. using Array constructor
let a2 = new Array(101, "harsh", true , 3.14, null);
console.log(a1);
console.log(a1.length);
console.log("the first element of the array is "+a1[0]);
console.log(a2);

//Add an element to the array
a1.push(5); // it will be pushed at the end of the array
console.log("pushing an element at the end of the array",a1);
a1.unshift(10); // it will be pushed at the start of the array
console.log("pushing an element at the start of the array",a1);

//adding a blank line
console.log("\n");

//remove an element from the array
a1.pop(); // it will be removed from the end of the array
console.log("removing an element from the end of the array",a1);
a1.shift(); // it will be removed from the start of the array
console.log("removing an element from the start of the array",a1);

console.log("\n");


//Splice method
//a.splice(start, deleteCount, item1, item2, ...);
//start - index at which to start changing the array
//deleteCount - an integer specifying how many elements to remove
//item1, item2, ... - the elements to insert in the place of the deleted elements
//splice modifies the original array
let a3 = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
a3.splice(1,2); // it will remove 2 elements from index 1
console.log("removing 2 elements from index 1: "  + a3); 


//current array is [4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
a3.splice(2,1,"hello"); // it will remove 2 elements from index 1 and add "hello" at index 1
console.log("removing 2 elements from index 1 and adding 'hello' at index 1: " + a3);

//Slicemethod
//a.slice(start, end);
//start - index at which to start the extracted part
//end - index at which to end the extracted part and end is excluded
//slice does not modify the original array
//current array is [4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
console.log("slice method: " + a3.slice(1,3)); // it will return the elements from index 1 to index 2


//Array searching and sorting
//indexOf
let a4 = [1, 2, 3, 4, 5];
console.log(a4.indexOf(3)); // it will return the index of the element 3
console.log(a4.indexOf(6)); // it will return -1 because 6 is not present in the array

//lastIndexOf
console.log(a4.lastIndexOf(3)); // it will return the index of the last occurrence of the element 3
console.log(a4.lastIndexOf(6)); // it will return -1 because 6 is not present in the array

//includes
console.log(a4.includes(3)); // it will return true because 3 is present in the array
console.log(a4.includes(6)); // it will return false because 6 is not present in the array

//sort
a4.sort(); // it will sort the array in ascending order
console.log(a4);

//reverse
a4.reverse(); // it will reverse the array
console.log(a4);




//Array iteration methods
let fruit = ["apple", "banana", "cherry", "date", "elderberry"];

//forEach
fruit.forEach((element) => { // when one line in the function then {} is not required
let a = 3;
console.log(element + a);
});

//or process.stdout.write  this will print the output in the same line
//let fruit = ["apple", "banana", "cherry", "date", "elderberry"];
// fruit.forEach((element) => {
// process.stdout.write(element + " ");
// });

let number = [1, 2, 3, 4, 5];
let count = 0;
number.forEach((element) => {
console.log(`The element at index ${count} is ${element}`);
count++;
});

//Array mapping
let a5 = [1, 2, 3, 4, 5];
let b5 = a5.map((element) => { //map returns a new array separately
    if(element % 2 === 0){
        return element * 2;
    }else{
        return element; // it will return the element as it is when the element is odd
    }
});
console.log(b5);
//if you are using {} then return is not required
//output: [ 1, 4, 3, 8, 5 ] because when the element is odd then it will return the element as it is and when the element is even then it will return the element multiplied by 2
//if there is not else statement then it will return undefined for the odd elements and the even elements will be multiplied by 2 and returned in the new array


//Array filtering
let a6 = [1, 2, 3, 4, 5];
let b6 = a6.filter((element) => {
return element > 3;
});
console.log(b6);// it will return the elements greater than 3


//to print array in same line we can use join method
console.log(b6.join(" "));// it will print the elements in same line
//example
let a7 = ["apple", "banana", "cherry", "date", "elderberry"];
console.log(a7.join(", ")); // it will print the elements in same line separated by comma and space
//output: apple, banana, cherry, date, elderberry



//destructuring an array
let a8 = [1, 2, 3, 4, 5];
let [x, y, z] = a8;
console.log(x); // it will print 1
console.log(y); // it will print 2
console.log(z); // it will print 3

console.log("\n");

//if you want to skip an element then you can use ,,
let [a, , b] = a8;
console.log(a); // it will print 1
console.log(b); // it will print 3


//reduce method
//syntax: arr.reduce(accumulator, num) => accumulator + num, initialAccumulatorValue); 
// if initialAccumulatorValue is not provided then it will use the first element of the array as the 
// initial accumulator value
let a9 = [1, 2, 3, 4, 5];
let sum = a9.reduce((accumulator, currentValue) => {
return accumulator + currentValue;
}, 0); // 0 is the initial value of the accumulator
console.log(sum); // it will return the sum of all the elements in the array
//output: 15

// | Iteration | accumulator | currentValue | Return |
// | --------- | ----------- | ------------ | ------ |
// | 1         | 0           | 1            | 1      |
// | 2         | 1           | 2            | 3      |
// | 3         | 3           | 3            | 6      |
// | 4         | 6           | 4            | 10     |
// | 5         | 10          | 5            | 15     |
// same when accumulator is 10,12 or any value then it will be added to the currentValue and returned as the new accumulator for the next iteration.
//accumulaor = accumulator + currentValue; this is the operation performed in each iteration and the result is returned as the new accumulator for the next iteration.


//concat method
let a10 = [1, 2, 3];
let b10 = [4, 5, 6];
b10 = a10.concat(b10); //reassigning of let is possible
console.log(b10);



//spread operator
let a11 = [1, 2, 3];
let b11 = [4, 5, 6];
b11 = [...a11, ...b11]; // it will spread the elements of a11 and b11 and create a new array with all the elements of a11 and b11
console.log(b11);

let [a, b, ...rest] = b11; // it will assign the first two elements of b11 to a and b and the rest of the elements to rest
console.log(a); // it will print 1
console.log(b); // it will print 2
console.log(rest); // it will print [3, 4, 5, 6] because the rest operator will collect the remaining elements of the array and assign it to rest as an array

b12 = [...b11, 7, 8, 9]; // it will spread the elements of b11 and add 7, 8, 9 at the end of the new array
console.log(b12); // it will print [1, 2, 3, 4, 5, 6, 7, 8, 9] because the spread operator will spread the elements of b11 and add 7, 8, 9 at the end of the new array

b13 = [0, ...b11, 7, 8, 9]; // it will add 0 at the start of the new array and spread the elements of b11 and add 7, 8, 9 at the end of the new array
console.log(b13); // it will print [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] because the spread operator will spread the elements of b11 and add 7, 8, 9 at the end of the new array and add 0 at the start of the new array


//rest operator
function sum(...numbers) { // it will collect all the arguments passed to the function and assign it to numbers as an array
    return numbers.reduce((accumulator, currentValue) => {
        return accumulator + currentValue;
    }, 0); // 0 is the initial value of the accumulator
}

console.log(sum(1, 2, 3, 4, 5)); // it will return the sum of all the arguments passed to the function
//output: 15 because the rest operator will collect all the arguments passed to the function and assign it to numbers as an array and then the reduce method will return the sum of all the elements in the numbers array

//difference between rest and spread operator
//Spread operator: 
//1. It is used to spread the elements of an array or object.
//2. It is denoted by three dots (...).
//3. It creates a new array or object with the spread elements.
//4. It is used in array literals, object literals, and function calls.
//Rest operator:
//1. It is used to collect the remaining elements of an array or object.
//2. It is denoted by three dots (...).
//3. It creates a new array or object with the collected elements.
//4. It is used in function parameters and destructuring assignments.