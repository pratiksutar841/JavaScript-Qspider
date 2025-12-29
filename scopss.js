// var personName = "suraj"
// console.log(personName)

// function printMsg(){
//     var place ="pune"
//     console.log("Hey " + personName + " I am from " + place)
// }
// printMsg()
// console.log(place)



// // -----------globle scope : we can access a variable called var, anywhere  in the  code
// // ----------- eg.
   

// var place = "pune"
// console.log(place);

// {
//     var place = "wakad"
//     console.log(place);
// }

// conlose.log(place);

// // --------but if ion case will change the variable var into let pr  const inside  a scope the output will
// // -------- be -> pune wakad pune

// // functio scope or local scope
// function msg (){
//     let Name ="suraj"
//     console.log("Hello ", + Name);
//     console.log(Name);
// }
// msg()
// // --------the output will be # hello suraj
// console.log(Name);

// //----------- uncaught ReferenceError: Name is not defined

// // practic
// let Name = "javascript"
// {
//     var surname = "programing"
//     console.log(surname)
//     console.log(Name)
// }
// console.log(Name)
// console.log(Name +" " + surname)

//------- Nested scop we can acess the varible inside nested fucntion
function msg(){
    let place ="pune"
    function printmsg(){
        console.log("Nice city " + place)
        // output will be nice city pune
    }
    printmsg()
    console.log(place)
}
msg()
console.log(place)
// ^
// |
// output will be : ucought refernce error -place is not define
// block scope
function msg(){
    let Name = "suraj"
    console.log(Name)

    if (true){
        let surname = "Patil"
        console.log(Name + " " + surname)
    }
    console.log(surname)
    
}

// -------------------Higer order function-------------------------

// Higher order function- it is the function which take another function as an argument

//whenever we are calling the function inside another function as an argument we dont require
 // parathesis as calling statements but make sure that we will store that argument in one parameter and then will call
 // that the function as an function 


function msg1 (){
    return "hello"
}

function greet (value,names){
    console.log(value(msg) + " " + names)

}

// we are calling msg function as an argument below
greet(msg,"A")
greet(msg,"B")
greet(msg,"C")
greet(msg,"D")
greet(msg,"E")

// alternatively we can write actual function as an argument so no nedd to
// write function somewhere outside and call, direcTLY we can write as an argument