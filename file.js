// function-  the block of statements which perform some specific task


let Task = function(x,y)
{
    console.log(x+y);  
}

Task(12,32)
Task(100,300)
Task(9000,1000)





// call back function
function msg(){
    return "Hello"
}

//Higher oder function5
function greet(value, name){
    console.log(value()+ " " +name);
    
}

greet(msg,"Pratik")
greet(msg,"Soham")
greet(msg,"Nishant")
greet(msg,"Abbas")






let place = ["Pune","Sangali","Satara","Nipani"]
console.log(place);
let age = [21,2,34,5,6,4]
console.log(age);

let studentdetails = ["raj",21,true,["singing",'Dancing']]
console.log(studentdetails);

// push add elemnts at the last index
place.push("Ratnagiri")
console.log(place);

//pop - remove the elemts in last
place.pop()
console.log(place);

// unshift - add elemnts at the first
place.unshift("goa")
console.log(place);

// shift - remove elemts at the last function
place.shift()
console.log(place);


//slice -


let movies=["sholy","bahubali","Pushpa","yarr","jannat","baby","premalu"]
console.log(movies);

let telgumovies= movies.splice(3,5)
console.log(telgumovies);


console.log(place.slice(1,3));

//splice - 
place.splice(1,2,"Kolhapur","Dubai")
console.log(place);



//filter
let Favnumbers= [5,7,19,18,27,25,10,1,3,6]
console.log(Favnumbers);

let evennumber = Favnumbers.filter((n)=>{
    console.log(n);
    return n%2==0
    
})
console.log(evennumber);

// map



let multiplynumber = Favnumbers.map((num)=>{
    // console.log(n);
    // return n%2==0
    return num*2
})
console.log(multiplynumber);






//reduce
let multiplynumbers = Favnumbers.reduce((num, num2)=>{
    // console.log(n);
    // return n%2==0
    console.log(num+"-->"+num2);
    
    return num + num2
})
console.log(multiplynumbers);


function add(a,b) {
    console.log(a+b);
    
}
add(10,20)
     







