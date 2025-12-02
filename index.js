//A. Part 1:

// 1-
let numString = "123";
let num = Number(numString) + 7;
console.log(num);

// 2-
let numInput = 0;

if(numInput == false){
    console.log("Invalid");
}else{
    console.log("true value"); 
}

// 3-
for(let i = 1; i <= 10 ; i++){
    if(i % 2 == 0){
        continue;
    }
    console.log(i);
}

// 4- 
let numbers = [1, 2, 3, 4, 5];

let evenNumbers = numbers.filter((num) => {
    return num % 2 == 0;
})
console.log(evenNumbers);

// 5- 
let numbers1 = [1, 2, 3];
let numbers2 = [4, 5, 6];

let fullNumber = [...numbers1,...numbers2];

console.log(fullNumber);

// 6- 
let day = 2;

switch(day){
    case 1 :
        console.log("Sunday");
        break;
        
    case 2 :
        console.log("Monday");
        break;

    case 3 :
        console.log("Tuesday");
        break;
    
    case 4 :
        console.log("Wednesday");
        break;

    case 5 :
        console.log("Thursday");
        break;

    case 6 :
        console.log("Friday");
        break;

    case 7 :
        console.log("Saturday");
        break;
    default:
        console.log("you do not select anyday");
  
}

// 7-
let arr = ["a", "ab", "abc"]

let newArr = arr.map((ele) => {
    return ele.length;
    
})
console.log(newArr);

// 8-
function isDivisible (num){
    if (num % 3  == 0 && num % 5 == 0){
        console.log("Divisible by both");
    }else{
        console.log("Not Divisible");
    }
}

isDivisible(15);

// 9-

let squareNumber = (num) => {
    return num * num;
}

console.log(squareNumber(10));


// 10-
let user = {
    name:"ahmed",
    age:25,
}

function interdouceUser (){
    let {name,age} = user;
    console.log(`${name} is ${age} years old`);
    
}

interdouceUser();

// 11-

function calcNumber (num1, num2, num3, num4, num5) {
    let sum = num1 + num2 + num3 + num4 + num5;
    return sum;
}
console.log(calcNumber(1,2,3,4,5));

// 12-

function printSuccess(success){
    return new Promise ((resolve,reject) => {
        setTimeout(()=>{
            if (success){
                resolve("Success")
            }else{
                reject("error")
            }
        },3000)
    })
}

printSuccess(true)
    .then (result => console.log(result))
    .catch (error => console.log(error));


// 13- 
function findLargestNumber (){
    let numbers = [1, 3, 7, 2, 4];
    numbers.sort((a,b)=>b-a);
    let largestNumber = numbers[0];
    return largestNumber;
   
}
console.log(findLargestNumber());

// 14-

function convertObject (person){

    let keysPerson = [];

    for (key in person){
        keysPerson.push(key);
    }

    return keysPerson;

}

console.log(convertObject({name: "John", age: 30}));

 // 15-

function spiltText(text){
    words = text.split(" ");
    return words;
}

console.log(spiltText("The quick brown fox"));

console.log(5 + "5");


//==============================================================================================

// B. Part 2:

// 1- 
// forEach skip over items that take time with async and await,
//  or does forOf handle items that take time with async and await normally.
//===========================================================================================================================

// 2-
/*
Hoisting is the process of moving all variables that have been declared to the top of the file before the code runs. 
Only the declaration is hoisted, not the initialization, except for functions declared using function declarations, 
which are hoisted completely.

Hoisting occurs for variables declared with var, let, and const:

For var, only the declaration is hoisted, and it gets a default value of undefined. 
This means you can reference it before its definition:

console.log(x);
var x = 5;


For let and const, the declaration is hoisted but they do not get a default value,
 so you cannot use them before initialization. Doing so will cause an error:

console.log(y);
let y = 5;


This behavior is called the Temporal Dead Zone (TDZ). The TDZ is the area between the hoisting of 
the variable and its initialization, during which the variable cannot be accessed.

For functions declared using function declarations, the entire function is hoisted. 
This means you can call the function before its declaration in the code:

sum(2, 3);

function sum(x, y) {
  let sumNumber = x + y;
  console.log(sumNumber);
}

//=============================================================================================================================


// 3-  
== compare with value only  example if(5 == "5") true.  
=== compare with value and type  example if(5 == "5") false.
===============================================================================================================================

// 4-

try-catch works by placing the code that may cause an error inside the try block, and if an error occurs,
 execution moves to the catch block to handle it without stopping the program.

In async/await, it is important because any error in await can stop the function,
so we use try-catch to catch and handle errors instead of letting the application stop.

===============================================================================================================================

// 5-

Type conversion is the process of converting a data type manually by the programmer.

console.log(5 + Number("5"));

Here, you converted the string "5" to a number so the addition happens correctly, resulting in 10.

Type coercion is the process of data type conversion done automatically by JavaScript, not the programmer.

console.log(5 + "5");

JavaScript automatically converts the number 5 to a string to perform concatenation, resulting in "55".

*/
//==============================================================================================================================


 



