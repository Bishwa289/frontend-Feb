// Lexical Environment Concept in JavaScript


//

let a = 10; // global variable
function outer() {
    let b = 20; // local variable of outer function
    function inner() {
            if(true) {
                let c = 30; // Block scope variable
                // Lexical environment of inner function will have access to variables a, b, and c
                //if a is not present in the lexical environment of inner function then it will look for a 
                // in the outer function and if it is not present in the outer function then it will look for a in the global scope
                console.log(a);
                console.log(b);
                console.log(c);
        }


                console.log(a); // output: 10 because a is present in the global scope
                console.log(b); // output: 20 because b is present in the outer function scope
                //console.log(c); // not possible because c is not present in the block scope of inner function

    
    }
    inner();
    console.log(a); // output: 10 because a is present in the global scope
    //console.log(b); // not possible because b is not present in the outer function scope
    //console.log(c); // not possible because c is not present in the block scope of inner function
}
outer();

// own scope + parent scope + global scope = Lexical Environment
