//Encapsulation in javascript
class BankBalance {
    #balance;
    constructor(name, balance) {
        this.name = name;
        this.balance = balance;
    }

    getBalance() {
        return this.balance;
    }

    deposit(amount) {
        this.balance += amount;
        console.log(`Deposited ${amount}. New balance: ${this.balance}`);
    }

}

let account = new BankBalance("John", 1000);
console.log(account.getBalance());      // Output: 1000

// account.balance = 500; // This will cause an error because balance is private
//this is encapsulation where we hide the implementation details and only expose the public 
//interface

account.deposit(500);
console.log(account.getBalance());      // Output: 1500