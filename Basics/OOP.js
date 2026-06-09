const Person = require('./classes');
const book1 = {
    title: "Book One",
    author: "John Doe",
    year: "2013",
    getSummary : function() {
    return `${this.title} was written by ${this.author} in ${this.year}`;
}
}

//console.log(book1.getSummary());

person = {
    name: "Shanab",
    age: 22
}

console.log(person.name);
person.gender = 'Male'
console.log(person.gender);
console.log(person);

