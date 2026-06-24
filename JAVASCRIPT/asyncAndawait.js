//async and await


function wait(ms) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve();
        }, ms);
    });
}
async function bookTicket() {
    await wait(1000);
    console.log("1. Book My Show");
    await wait(2000);
    console.log("2. Search Movie");
    await wait(3000);
    console.log("3. Choose Seat");
    await wait(4000);
    console.log("4. Payment");
    await wait(5000);
    console.log("5. Confirmation");
    await wait(6000);
    console.log("6. Enjoy Movie");
}

bookTicket();