console. log(1 + "2" + 3); //123

console. log(1 + 2 + "3"); //33

console. log("5" - 2); //3
// this will do subtraction and convert the string "5" to a number before performing the operation
console. log("5" + 2); //52

console. log(0 == false); //true
console. log(0 === false); //false

let a = 5;
console. log(a++); //5
console. log(a); //6

let b = 5;
console. log(++b); //6 

let x = 5;
let y = x++ + ++x; //5 + 7 = 12
console. log(y); // Explanation: x++ returns 5, then x becomes 6. ++x increments x to 7 and returns 7. So the expression evaluates to 5 + 7 = 12.

console. log(true + true); //2
console. log(true + false); //1
// Explanation: In JavaScript, true is treated as 1 and false is treated as 0 when used 
// in arithmetic operations. So true + true equals 1 + 1 which is 2, and true + false equals 1 + 0 which is 1.

console. log([] == false); // output: true
// Explanation: The == operator performs type coercion. An empty array [] is converted to an empty string "", which is then converted to false when compared to a boolean. Therefore, [] == false evaluates to true.

console. log("" == 0); //true
// Explanation: The == operator performs type coercion. An empty string "" is converted to 0 when compared to a number. Therefore, "" == 0 evaluates to true.
console. log("" === 0); //false
// Explanation: The === operator does not perform type coercion, so it compares both value and type, resulting in false since "" is a string and 0 is a number.

console. log(5 && 10); //10
//this will do binary AND operation and return the last truthy value

console. log(0 && 10); //0
//this will do binary AND operation and return the first falsy value

console. log(0 || 100); //100
//this will do binary OR operation and return the first truthy value

console. log(!"hello");//output: false
// Explanation: The ! operator is the logical NOT operator. It converts its operand to a boolean value and then negates it. In this case, !"hello" evaluates to false because "hello" is a non-empty string, which is truthy.
//"not empty" is true
//"" is false
console. log(!""); //output: true
// Explanation: The ! operator is the logical NOT operator. It converts its operand to a boolean value and then negates it. In this case, !"" evaluates to true because "" is an empty string, which is falsy.

console. log(!0); //output: true
// Explanation: The ! operator is the logical NOT operator. It converts its operand to a boolean value and then negates it. In this case, !"hello" evaluates to false because "hello" is a non-empty string, which is truthy. On the other hand, !0 evaluates to true because 0 is falsy.




console. log("10" * "2"); //20
// this will do multiplication and convert the strings to numbers before performing the operation

console. log("10" / 2); //5
// this will do division and convert the string "10" to a number before performing the operation

console. log("hello" * 2); //NaN
// this will do multiplication but since "hello" cannot be converted to a number, it will result in NaN
// NaN stands for "Not-a-Number" and is a special value in JavaScript that represents an invalid number. It is the result of an operation that cannot produce a valid number, such as multiplying a non-numeric string by a number.

console. log(typeof NaN); // Output: "number"
// Explanation: In JavaScript, NaN is considered a number type, even though it represents an invalid number. Therefore, the typeof operator returns "number" when applied to NaN.

console. log( [] + []); // ""
// Explanation: When you use the + operator with arrays, JavaScript converts the arrays to strings. An empty array [] is converted to an empty string "", so [] + [] results in "".

console. log([] + {}); // output: "[object Object]" (it is doing "" + "[object Object]")
// Explanation: When you use the + operator with an array and an object, JavaScript converts both to strings. An empty array [] is converted to an empty string "", and an empty object {} is converted to the string "[object Object]". Therefore, [] + {} results in "[object Object]".
console. log({} + []); // output: "[object Object]" (it is doing "[object Object]" + "")
// Explanation: When you use the + operator with an object and an array, JavaScript converts both to strings. An empty object {} is converted to the string "[object Object]", and an empty array [] is converted to an empty string "". Therefore, {} + [] results in "[object Object]".

let c = "5";
let d = 2;
console. log(c - d + c); // output: "35"

console. log([] == ![]); 

console. log(typeof null); // output: "object"
// Explanation: In JavaScript, the typeof operator returns "object" for null due to a historical bug in the language. This is a well-known quirk and is not indicative of null actually being an object.

console. log([] == 0); // output: true
// Explanation: The == operator performs type coercion. An empty array [] is converted to an empty string "", which is then converted to 0 when compared to a number. Therefore, [] == 0 evaluates to true.

console. log( [1,2] + [3,4]); // output: "1,23,4"
// Explanation: When you use the + operator with arrays, JavaScript converts the arrays to strings. The array [1,2] is converted to the string "1,2", and the array [3,4] is converted to the string "3,4". Therefore, [1,2] + [3,4] results in "1,23,4".

console.log(1<2<3); // true
// Explanation: The expression is evaluated from left to right. First, 1 < 2 is evaluated, which is true. Then, true is coerced to 1 when compared to 3, so the expression becomes 1 < 3, which is also true. Therefore, the final result is true.
// true < 3 is true , true is coerced to 1 when compared to 3, so the expression becomes 1 < 3, which is true.

console. log("2" > "12"); // output: true
// Explanation: this does not convert the strings to numbers, instead it compares them lexicographically (like in a dictionary). Since "2" comes after "1" in lexicographical order, "2" is considered greater than "12", resulting in true.

console. log("2" < "12"); // output: false
// Explanation: this does not convert the strings to numbers, instead it compares them lexicographically (like in a dictionary). Since "2" comes after "1" in lexicographical order, "2" is considered greater than "12", resulting in false.

console.log("2" < "123"); // output: false
// Explanation: this does not convert the strings to numbers, instead it compares them lexicographically (like in a dictionary). Since "2" comes after "1" in lexicographical order, "2" is considered greater than "123", resulting in false.

console.log("23" > "123"); // output: true
// Explanation: this does not convert the strings to numbers, instead it compares them lexicographically (like in a dictionary). Since "2" comes after "1" in lexicographical order, "23" is considered greater than "123", resulting in true.

console. log(2 > "12"); // output: false
// Explanation: The < and > operators perform type coercion. The string "12" is converted to the number 12, and 2 is compared to 12, resulting in false.

console. log(Boolean("false"));  //output: true
// Explanation: In JavaScript, any non-empty string is considered truthy, even if the string is "false". Therefore, Boolean("false") evaluates to true.

console. log(Boolean("") ); //output: false
// Explanation: In JavaScript, an empty string "" is considered falsy. Therefore, Boolean("") evaluates to false.




console. log(100 / "10"); //10
// this will do division and convert the string "10" to a number before performing the operation

console. log(true == "1"); // true
// Explanation: The == operator performs type coercion, so true is converted to 1 and "1" is converted to 1 before comparison, resulting in true.

console. log(false == "0"); // true
// Explanation: The == operator performs type coercion, so false is converted to 0 and "0" is converted to 0 before comparison, resulting in true.


console.log(1 < 2 < 3); // true
// Explanation: The expression is evaluated from left to right. First, 1 < 2 is evaluated, which is true. Then, true is coerced to 1 when compared to 3, so the expression becomes 1 < 3, which is also true. Therefore, the final result is true.

console. log(3 > 2 > 1); // true
// Explanation: The expression is evaluated from left to right. First, 3 > 2 is evaluated, which is true. Then, true is coerced to 1 when compared to 1, so the expression becomes 1 > 1, which is false. Therefore, the final result is false.

console. log(+"10"); // 10
// Explanation: The unary + operator converts its operand to a number. So +"10" converts the string "10" to the number 10.

console. log(+"hello"); // NaN
// Explanation: The unary + operator attempts to convert its operand to a number. Since "hello" cannot be converted to a valid number, it results in NaN.

let p = 10;
console. log(p += 5); // 15

let q = 10;
console.log(q *= 2); //20

console.log(2 ** 3); // 8

console.log(typeof typeof 1); // "string"
// Explanation: The typeof operator returns a string indicating the type of the operand. In this case, typeof 1 returns "number". Then, applying typeof to that result gives us typeof "number", which returns "string".

console. log(typeof null); // "object"
// Explanation: In JavaScript, the typeof operator returns "object" for null due to a historical bug in the language. This is a well-known quirk and is not indicative of null actually being an object.

console. log([] instanceof Array); // output: true

console. log({} instanceof Object); // output: true

console. log([] == ""); // output: true
// Explanation: The == operator performs type coercion. An empty array [] is converted to an empty string "", which is equal to the empty string "".

console. log([0] == 0); // output: true
// Explanation: The == operator performs type coercion. The array [0] is converted to the number 0, which is equal to the number 0.

console.log([1,2] == "1"); // output: false
// Explanation: The == operator performs type coercion. The array [1,2] is converted to the string "1,2", which is not equal to the string "1". Therefore, the result is false.