//primitive data types in JavaScript

//1. Number: Represents numeric values, including integers and floating-point numbers.
let num1 = 42; // integer
console.log(typeof num1); // "number"

let num2 = 3.14; // floating-point number
console.log(typeof num2); // "number"

//JavaScript is loosely typed
// In JavaScript, you can perform operations on different data types, and the language will attempt to convert them as needed. This is known as type coercion. For example:
let a = "5";
let b = 2;
console.log(a - b); // Output: 3
// Explanation: In this example, the string "5" is coerced to the number 5 when the subtraction operator is used. Therefore, "5" - 2 results in 3.
//using ; is optional in JavaScript, but it is generally recommended to use it to avoid potential issues with automatic semicolon insertion (ASI). ASI can lead to unexpected behavior in certain cases, such as when a line break occurs after a return statement or when using certain syntax. By consistently using semicolons, you can help ensure that your code behaves as intended and avoid potential bugs caused by ASI.   


//2. String: Represents a sequence of characters enclosed in single quotes, double quotes, or backticks.
let str1 = "Hello, World!";
console.log(typeof str1); // "string"

let str2 = 'JavaScript is fun!';
console.log(typeof str2); // "string"

let str3 = `The current year is ${new Date().getFullYear()}.`;
console.log(str3); // "The current year is 2026."
console.log(typeof str3); // "string"

console.log("hello i am", "don");
console.log("hello i am" + "don");
// Explanation: In the first console.log statement, the comma is used to separate multiple arguments, 
// and it will print them with a space in between. In the second console.log statement, the + operator
//  is used to concatenate the two strings, resulting in "hello i amdon" without a space.

//ES6 String literals (template literals) allow for easier string interpolation and multi-line strings.
console.log(`${str2} and another string ${str1}`); // Output: "JavaScript is fun! and another string Hello, World!"
// Explanation: In this example, the string is enclosed in backticks, so the ${} syntax is interpreted as a template literal. Instead, it is treated as a regular string, resulting in the output "JavaScript is fun! and another string Hello, World!". To use template literals, you need to enclose the string in backticks (`) instead of double quotes (") or single quotes (').

//3. Boolean: Represents a logical entity that can have two values: true or false.
let isTrue = true;
console.log(typeof isTrue, isTrue); // "boolean" true

let isFalse = false;
console.log(typeof isFalse, isFalse); // "boolean" false


//4. Undefined: Represents a variable that has been declared but has not been assigned a value.
let undefinedVar;
console.log(typeof undefinedVar, undefinedVar); // "undefined" undefined

//5. Null: Represents the intentional absence of any object value. It is often used to indicate that a variable should have no value.
let nullVar = null;
console.log(typeof nullVar, nullVar); // "object" null
// Explanation: In JavaScript, the typeof operator returns "object" for null due to a historical bug in the language. This is a well-known quirk and is not indicative of null actually being an object.    

console.log(null == undefined); // true
// Explanation: The == operator performs type coercion, and in this case, it considers null and undefined to be equal. Therefore, null == undefined evaluates to true.

console.log(null === undefined); // false
// Explanation: The === operator does not perform type coercion, so it compares both value and type. Since null is of type "object" and undefined is of type "undefined", null === undefined evaluates to false.



//infinity
console.log(10/0); // Infinity
// Explanation: In JavaScript, dividing a number by zero results in Infinity. This is a special value that represents an unbounded quantity. It is important to note that Infinity is not a number, but it is treated as a numeric value in certain contexts.
console.log(-10/0); // -Infinity
// Explanation: In JavaScript, dividing a negative number by zero results in -Infinity. This is a special value that represents an unbounded quantity in the negative direction. Similar to Infinity, -Infinity is not a number but is treated as a numeric value in certain contexts.


//6. BigInt
let bigInt1 = 1234567890123456789012345678901234567890n;
console.log(typeof bigInt1); // "bigint"
// Explanation: The "n" at the end of the number indicates that it is a BigInt literal. BigInt is a built-in object in JavaScript that provides a way to represent whole numbers larger than 2^53 - 1, which is the largest number that can be safely represented as a Number. BigInt allows you to work with arbitrarily large integers without losing precision.

//7. Symbol: Represents a unique identifier that can be used as a property key in objects.
let sym1 = Symbol("description");
console.log(sym1); // Symbol(description)
// Explanation: The Symbol function creates a new unique symbol each time it is called. The optional description parameter is a string that can be used for debugging purposes, but it does not affect the uniqueness of the symbol. Symbols are often used as property keys in objects to create properties that are not accessible through normal enumeration or to avoid name collisions with other properties.
console.log(typeof sym1); // "symbol"
// Explanation: The Symbol function creates a new unique symbol each time it is called. The optional description parameter is a string that can be used for debugging purposes, but it does not affect the uniqueness of the symbol. Symbols are often used as property keys in objects to create properties that are not accessible through normal enumeration or to avoid name collisions with other properties.

//8. NaN(Not-a-Number)
console.log(0/0); // NaN
// Explanation: In JavaScript, dividing zero by zero results in NaN (Not-a-Number). This is a special value that represents an undefined or unrepresentable value in mathematics. It is important to note that NaN is not equal to any value, including itself, and it is treated as a numeric value in certain contexts.




//Complex data types in JavaScript

//1. Array: Represents an ordered collection of values, which can be of any type.
let arr = [1, "hello", true, null, undefined, { name: "John" }, [1, 2, 3]];
console.log(arr); // [1, "hello", true, null, undefined, { name: "John" }, [1, 2, 3]]
// Explanation: In this example, we have an array that contains various types of values, including a number, a string, a boolean, null, undefined, an object, and another array. Arrays in JavaScript can hold values of any type and can be nested to create complex data structures.
console.log(typeof arr); // "object"
// Explanation: In JavaScript, arrays are a type of object. The typeof operator returns "object" for arrays because they are implemented as objects under the hood. However, you can use the Array.isArray() method to check if a value is an array.
console.log(Array.isArray(arr)); // true
// Explanation: The Array.isArray() method is used to determine whether a value is an array. It returns true if the value is an array and false otherwise. In this case, since arr is an array, Array.isArray(arr) returns true.
console.log(arr[0]); // 1
// Explanation: In JavaScript, you can access elements of an array using their index. The index starts at 0, so arr[0] refers to the first element of the array, which is 1 in this case.
console.log(arr[5].name); // "John"
// Explanation: In this example, arr[5] refers to the object { name: "John" } in the array. By accessing the name property of that object using arr[5].name, we can retrieve the value "John".




//2. Object: Represents a collection of key-value pairs, where the keys are strings (or symbols) and the values can be of any type.
let obj = {
  name: "Alice",
  age: 30
};
console.log(obj); // { name: "Alice", age: 30 }
// Explanation: In this example, we have an object that contains two key-value pairs: name and age. The keys are strings, and the values can be of any type. Objects in JavaScript are used to store and organize data in a structured way.
console.log(typeof obj); // "object"

console.log(obj.name); // "Alice"

console.log(Object.keys(obj)); // ["name", "age"]
// Explanation: The Object.keys() method returns an array of a given object's own enumerable property names. In this case, it returns ["name", "age"] because those are the keys of the obj object.

console.log(Object.values(obj)); // ["Alice", 30]
// Explanation: The Object.values() method returns an array of a given object's own enumerable property values. In this case, it returns ["Alice", 30] because those are the values of the obj object.

console.log(Object.entries(obj)); // [["name", "Alice"], ["age", 30]]
// Explanation: The Object.entries() method returns an array of a given object's own enumerable string-keyed property [key, value] pairs. In this case, it returns [["name", "Alice"], ["age", 30]] because those are the key-value pairs of the obj object.

console.log(obj) // { name: "Alice", age: 30 }
// Explanation: When you log an object to the console, it will display the object's properties and their corresponding values. In this case, it shows { name: "Alice", age: 30 } because those are the properties and values of the obj object.




//3. Function: Represents a reusable block of code that can be called with different arguments to perform a specific task.
function greet(name) {
  return `Hello, ${name}!`;
}
console.log(greet("Alice")); // "Hello, Alice!"