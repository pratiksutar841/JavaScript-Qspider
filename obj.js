//object - it is type of data where will store key value pair data
// real time entity or data datatype to store value key pair value

// object will define  with {} braces
// and here data will be stored in key valure pair
// left side fata are key and right will data

// in object we can stoe any kind of data such as strinf number boolean array nested object and function also

// let stdDet = {
//     name:"Narayan",
//     age : 21,
//     id : 213,
//     ispassed : true,
//     hobbies:["singing",'Playing'],
//     address :{
//         place : "Pune",
//         state : "maharastra"
//     }
// }

// console.log(stdDet);
// console.log(stdDet.name);
// console.log(stdDet.ispassed);
// console.log(stdDet.hobbies[2]);
// console.log(stdDet.address);
// console.log(stdDet.address.place);



//Hoisting - accessing or utilising a variable before its declaration


// let person = {
//     pname : "Piyush",
//     place : "Pune",
//     printMsg : function(){
//         console.log(`Im ${this.pname} and im from ${this.place}`);
        
//     }
// }

// console.log(person.place);
// console.log(person.pname);

// //console.log(person.printMsg());

// person.printMsg()

// let person2= {
//     pname : "shravani",
//     place : "pimpri",
// }

// // call() -  it is used to borrow the function from another object and use it in current object
// person.printMsg.call(person2)























let person = {
    pname : "Piyush",
    place : "Pune",
    printMsg : function(state, country){
        console.log(`Im ${this.pname} and im from ${this.place}, ${state} , ${country}`);
        
    }
}

let person2= {
    pname : "shravani",
    place : "Benguluru",
}


console.log(person.place);
console.log(person.pname);

// console.log(person.printMsg());
person.printMsg("Maharastra","india")
person.printMsg.apply(person2,["Karnataka","india"])