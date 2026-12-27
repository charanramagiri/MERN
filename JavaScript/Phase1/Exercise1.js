const name = "Charan";
const age = 23;
const college = "ACE Engineering College";

console.log(`Hi, I'm ${name}, ${age} years old, studying at ${college}.`);


// Primitive types
const myString = "Charan";
const myNumber = 23;
const myBoolean = true;
const myNull = null;
let myUndefined;
const mySymbol = Symbol("id");
const myBigInt = 123n;

// Reference types
const myArray = [1, 2, 3];
const myObject = { name: "Charan" };
const myFunction = function () {};

// Print typeof each
console.log(typeof myString);     // string
console.log(typeof myNumber);     // number
console.log(typeof myBoolean);    // boolean
console.log(typeof myNull);       // object (quirk in JS)
console.log(typeof myUndefined);  // undefined
console.log(typeof mySymbol);     // symbol
console.log(typeof myBigInt);     // bigint
console.log(typeof myArray);      // object
console.log(typeof myObject);     // object
console.log(typeof myFunction);   // function

for(let i=1;i<=20;i++){
    if(i%2===0){
        console.log(i);
    }
}

function squareNormal(num){
    return num*num;
}
const squareArrow = (num) => num*num;

console.log(squareNormal(5));
console.log(squareArrow(5));