module.exports = class Person{

    constructor(name, age){
        this.name = name;
        this.age = age;
    }
getName =()=> this.name;
getAge =()=> this.age;
 
}

class Student {

} 


let person1 = new Person("Shanab", 22);
console.log(person1.getName());
console.log(person1.getAge());