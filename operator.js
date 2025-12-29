// This code print Hello world
console.log("Hello World ");

/* This is multi line 
comment in java script */

// Artimetic operator

let a = 10;
let b = 6;

console.log("a+b = ", a+b);
console.log("a-b = ", a-b);
console.log("a/b = ", a/b);
console.log("a*b = ", a*b);
console.log("a%b = ", a%b);
console.log("a**b = ", a**b);

console.log(++a);

// Comparison

console.log("a<b = ", a<b);
console.log("a>b = ", a>b);
console.log("a<=b = ", a<=b);
console.log("a>=b = ", a>=b);
console.log("a==b = ", a==b);
console.log("a===b = ", a===b);
console.log("a!=b = ", a!=b);

// Logical Operator


console.log("a&&b = ", a&&b);
console.log("a||b = ", a||b);
console.log("!(a<b) = ", !(a<b))


// Conditional statements

let age = 25;
if (age>=18)
    {
        console.log("You Can Vote");
    } 


if (age < 18)
{
    console.log("you CAnnot Vote");
    
}

let mode = "dark";
let color;

if (mode ==="dark")
{
    color = "black";
}

if (mode === "light")
    {
     color = "White";
    }

console.log(color);


// also we have if- 

let result = age >= 18 ? "Adult":"not adult";
console.log(result);



// MDN Docs

alert("Hello world !")

//Q1. get user to input a number using prompt("Enter a number :"). Check if the number is a multiple of 5 or not


let num = prompt("Enter a Number : ");

if (num%5===0)
    {
    console.log(num, " is multiple of 5");
    }
else{
    console.log(num, "is multiple of 5 ");
    
}