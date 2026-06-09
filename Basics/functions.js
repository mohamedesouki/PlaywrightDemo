function sum(number1,number2){
    return number1 + number2;
}

//console.log(sum(5,10));

let mod = (number1,number2)=> number1 % number2;
//console.log(mod(10,3));

let tryArray = (array) => {
    for(let i = 0; i < array.length; i++){
        console.log(array[i]);
    }

}
//tryArray([1,2,3,4,5]);

let marks = new Array(10,20,300);
marks.push(400);
console.log(marks[3]);
marks.shift();
console.log(marks[0]);