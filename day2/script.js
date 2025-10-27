function hello(){
    alert("hi form external js");
}

// variables in js 

var name = "ashesh";
let age = 23;
const isJStrainer = true;

//js is case senstive 

let NAME = "karan"

console.log(age);

//scope -->
function names(){
    let animal = "lion"
    console.log(animal);
} 

names();

//block scope A block is code inside curly braces { }.
{
let fruits = "mango";

console.log(fruits)
}


const man = "human";
console.log(man);

let a = 10;
let b = 20;

console.log(a+b);
console.log(a-b);
console.log(a/b);
console.log(a*b);
console.log(a%b);

// comparision operator.

console.log(a==b);
console.log(a!=b);
console.log(a>b);
console.log(a<b);

let c = 10;

// c = c+ 10; // 20
c +=10; //20
console.log(c);


// conditionals statement

let haskey = false;

if(haskey == true){
    console.log("good")
}else{
    console.log("not good")
}


//loops

for (let i = 1; i <= 10; i++) {
    console.log("hello friends", i);
}

let secretNumber = 7;
let guess = 6;
while (guess <= 10) {
     if (guess == secretNumber) {
      console.log("🎉 Secret number found ");
        break;  // Exit the loop when secret number is found
    }
    guess++;
}

