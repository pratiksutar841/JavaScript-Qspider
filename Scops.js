// Lexical Scopes-
// variables - let ,var, const

//1. Global scope// function scope

console.log(place);
var place = "pune"
console.log(place);
{
    let place="satara"
    console.log(place);
    console.log(place);
}
console.log(place);

//2. Function or local scope
let native= "pune"
function msg(){
    let native = "Satara"
    console.log("Hello" + native);
}
msg()
console.log(native);

//3. Nested Scope

function parent() {
    console.log("Im parent function");
    let name="suraj"
    let name2 = "Aman"

    function child() {
        console.log("Im child function");
        console.log(name);

        let name2 = "Aman"
        console.log(name2);
    }
    console.log(name2);
    child()
}
parent()

//4. block or script scope
//it is a ES concept which has been introduced newly in javascript

function outer() {
    let place = "mumbai"
    if(true){
        console.log("Nice city" + place);
    }
    console.log(place);
}
outer()
console.log(place);

//5. Module scope

//write the html in javascript using dom

let h1 = document.createElement("h1")
document.body.appendChild(h1)
console.log(h1);
h1.innerHTML = "Hello Pune !"
h1.style.backgroundColor="Yellow"
h1.style.fontSize= "80px"

//image

// let image = document.createElement("img")
// document.body.appendChild(image)
// image.setAttribute("src","./nexon.jpg")