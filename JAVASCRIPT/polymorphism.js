//Polymorphism in js

class Animal {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    eat() {
        console.log(this.name + " is eating");
    }
    sleep() {
        console.log(this.name + " is sleeping");
    }
}

class Dog extends Animal {
    constructor(name, age, breed) {
        super(name, age);
        this.breed = breed;
    }
    bark() {
        console.log(this.name + " is barking"); 
    }
    sleep() {
        console.log(this.name + " Dog is sleeping");
    }
}

let dog = new Dog("Buddy", 3, "Golden Retriever");
dog.eat(); // here parent class method in child class is called
dog.bark(); // here child class method is called
dog.sleep(); //here overridden method is called this is called method overriding
//because we have overridden the sleep method in child class and this is called method overriding
//or runtime polymorphism

//upcasting is not possible in js because js is a statically typed language
// and uses let and const for referencing variables to objects