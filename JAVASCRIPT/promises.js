//Understanding promises in javascript

//promises are used to handle asynchronous operations in javascript

let myPromise = new Promise((resolve, reject) => {
    let success = "BMS";
    if (success === "BMS") {
        resolve();
    } else {
        reject(new Error("Failed"));
    }
});

//using .then() and .catch()
myPromise.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Open BMS - 2s");
            resolve();
        }, 2000);
    })
})

.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Choose Movie - 2s");
            resolve();
        }, 5000);
    })
})

.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Choose Seat - 2s");
            resolve();
        }, 3000);
    })
})

.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Pay - 1s");
            resolve();
        }, 1000);
    })
})

//above there are 4 promises that are chained together using .then()
//after 1st promise is resolved, 2nd promise is executed and so on

.catch((error) => {
    console.log("Error: " + error.message);
})

.finally(() => {
    console.log("Phone closed");
})

//the drawback of promises is that it creates a problem called chaining which is a 
// problem of nested callbacks

