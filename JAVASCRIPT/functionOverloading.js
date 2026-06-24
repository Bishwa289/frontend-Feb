//function overloading - same function name but different parameters

function add() {
    console.log(10 + 20);
}
function add(num1, num2) {
     console.log(num1 + num2);
}
    
function add(num1, num2, num3) {
    console.log(num1 + num2 + num3);
}

add(); //NaN
add(10, 20); //NaN
add(10, 20, 30); //60

//function overloading is not supported in JavaScript but last function called will be executed

//NaN comes before 60 because javascrpt is dynamically typed so the control goes from first to second to third and then NaN is returned as the result   

//function overloading possible in javascript through ...args  and this is called rest parameters or spread operator



//... = 0 - n = 1D[] array this feature was introduced in ES6
function add(...numbers) {
    let sum = 0;
    for (let num of numbers) {
        sum += num;
    }
    return sum;
}

console.log(add(10, 20)); //30
console.log(add(10, 20, 30)); //60