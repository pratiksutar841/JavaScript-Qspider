// laxical scopes -
// variable - let var and const

// 1.global scope


console.log(place);
var place = "pune"
console.log(place);
{
    let place = "satara"
    console.log(place);
    console.log(place);
    
    
}
console.log(place);

// 2. function scope or local scops

// 1st native = 'PUNE"
native = "Pune"
function MSG()
{
    var native = "satara"
    console.log("Hello" + native);
    
}
MSG()

console.log(native);

// 3 . nested scops

function parent(){
    console.log("Iam parent function");
    let name = "suraj"
    function child(){
        console.log("Im child  function");
        console.log(name);

        let name2 = "aman"
        console.log(name2);
        
        
        
    }
    console.log(name2);
    child()
    //parent
    
    
}
parent()


// 4 . block scope  or script scopw
 // it is a ES6 concept which has been introduced newly to java scripts

 function outer(){
    let place = "mumbai"
    if(true){
        console.log("Nice place "+place);
        
    }
    console.log(place);
    
 }
 outer()

 console.log(place);

 let image = document.createElement("img")
 document.body.appendChild(image)
 image.setAttribute("src","./airbnb9.avif")
 


