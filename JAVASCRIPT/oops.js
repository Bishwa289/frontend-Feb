let Student = {
    name: "John",
    age: 20,
    grade: "A",
    printDetails: function() {
        console.log("Name: " + this.name);
        console.log("Age: " + this.age);
        console.log("Grade: " + this.grade);
    }
}

Student.printDetails();
console.log(Student.age);
console.log(Student.grade);
//after object creation i heap area object will have a reference in stack area and we can access the 
// properties of object by using reference variable and dot operator
//it has has part(properties) and does part(methods)

console.log("--------------------------------------------------");


// Class syntax in JavaScript

class StudentClass {
    name = "John"; 
    age = 20;
    grade = "A";
    printDetails() {
        console.log("Name: " + this.name);
        console.log("Age: " + this.age);
        console.log("Grade: " + this.grade);
    }
}

let student1 = new StudentClass();
student1.printDetails();
console.log(student1.age);
console.log(student1.grade);

//Constructor in JavaScript

class StudentConstructor {
    constructor(name, age, grade) {
        this.name = name;
        this.age = age;
        this.grade = grade;
    }
    printDetails() {
        console.log("Name: " + this.name);
        console.log("Age: " + this.age);
        console.log("Grade: " + this.grade);
    }
}

let student2 = new StudentConstructor("John", 20, "A");
student2.printDetails();
console.log(student2.age);
console.log(student2.grade);
let student3 = new StudentConstructor("Jane", 22, "B");
student3.printDetails();
console.log(student3.age);
console.log(student3.grade);