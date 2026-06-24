// Abstraction in js

class CoffeeMachine {
    #boilwater(){
        console.log("Boiling water");
    }
    
    #addCoffee() {
        console.log("Adding coffee");
    }

    #addMilk() {
        console.log("Adding milk");
    }

    makeCoffee(){
        this.#boilwater();
        this.#addCoffee();
        this.#addMilk();
    }
}

const coffeeMachine = new CoffeeMachine();
coffeeMachine.makeCoffee();

//we cannot access boilwater, add