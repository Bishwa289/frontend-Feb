//inheritance in javascript
class Employee {
    constructor(name, age, salary) {
        this.name = name;
        this.age = age;
        this.salary = salary;
    }
    printDetails() {
        console.log("Name: " + this.name);
        console.log("Age: " + this.age);
        console.log("Salary: " + this.salary);
    }

    designation(e) { // here e is designation but we are using d in work method so we can change e to d or
    //d to e because it is just a parameter and we can name it anything we want
        return e;
    }
}

class Developer extends Employee {
    constructor(name, age, salary, programmingLanguage) {
        super(name, age, salary);
        this.programmingLanguage = programmingLanguage;
    }
    printDetails() {
        super.printDetails();
        console.log("Programming Language: " + this.programmingLanguage);
    }

    designation(d) { //  overridden method
        console.log(this.name + " is a " + d);
        return d;
    }

    work(d) {
        console.log(this.name + " is working as a " + this.designation(d) + " and coding in " + this.programmingLanguage);
    }
}    

class Tester extends Employee {
    constructor(name, age, salary, testingTool) {
        super(name, age, salary);
        this.testingTool = testingTool;
    }
    printDetails() {
        super.printDetails();
        console.log("Testing Tool: " + this.testingTool);
    }

    designation(d) { //  overridden method
        console.log(this.name + " is a " + d); // this will only return d there no use of console.log(this.name + " is a " + d); it will not work
        return d;
    }

    work(d) {
        console.log(this.name + " is working as a " + this.designation(d) + " and testing using " + this.testingTool);
    }
}

let Employee1 = new Employee("John", 30, 50000);
Employee1.printDetails();

let Developer1 = new Developer("Jane", 25, 60000, "JavaScript");
Developer1.printDetails();
Developer1.work("Developer");

let Tester1 = new Tester("Bob", 28, 55000, "Selenium");
Tester1.printDetails();
Tester1.work("Tester");

// types of methods in inheritance
// 1. inherited method - it is a method that is inherited from parent class and can be used in child class 
// without overriding it
// 2. overridden method - it is a method that is inherited from parent class but we can change its 
// implementation in child class by overriding it
// 3. Specialized method - it is a method that is specific to child class and is not present in parent class

//overriding concept in inheritance - it is a concept where we can change the implementation of a 
// method in child class that is inherited from parent class by using the same method name and 
// parameters in child class and providing a new implementation for it.
//example
class Parent {
    method1() {
        console.log("This is method 1 of parent class");
    }
}

class Child extends Parent {
    method1() { // this is an overridden method
        console.log("This is method 1 of child class");
    }
}