let Restol = {
    Name:"Teera",
    Timimg : "12pm- 1pm",
    RedID:1234,
    cuisine:["North indian","Italian"],
    incertified : true,
    adress:{
        place:"Pune",
        state:"Maharastra"
    }
}

let Restol2 = {
    Name:"henga seera",
    Timimg : "12pm- 3pm",
    RedID:1234,
    cuisine:["North indian","Italian"],
    incertified : false
}


console.log(Restol);
console.log(Restol2);

// how to update property
// by using eual notation or oprrator we have to update the property



// by using delete keyword we can delete any of the object properties . it will be permenataly deleted frojm object


// by using one spedific new key we can add new object property
Restol2.phono = 77967373472
console.log(Restol2);

delete Restol2.Name
console.log(Restol2);
