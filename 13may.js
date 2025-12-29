let Person = {
    PName : "Mohit",
    Pid : 1234,
    PAddress : "Pune",
    PState : "Maharashtra",
}

// Keys() -> It will return the keys of current objcet, and whenever we are accessing the keys methods we have
//  to utilize the object keyword

let KeysOfPerson = Object.keys(Person);
console.log(KeysOfPerson);

// Values() -> It will return the values of current object, and whenever we are accessing the values methods 
// we have to utilize the object keyword
let ValuesOfPerson = Object.values(Person);
console.log(ValuesOfPerson);

// Entries() -> It will return the key value pair of current object, and whenever we are accessing the entries methods we have to utilize the object keyword
let EntriesOfPerson = Object.entries(Person);
console.log(EntriesOfPerson);









let STD1 = {
    Name : "Mohit", 
    age : 10
}
let STD2 = {
    Name : "Akshay", 
    age : 12
}
let STD3 = {
    Name : "Rohan", 
    age : 14
}
let STD4 = {
    Name : "Hitesh", 
    age : 12
}
let STD5 = {
    Name : "Prashant", 
    age : 18
}

Same_Age = []
All_Student = [STD1, STD2, STD3, STD4, STD5]
for (let i = 0; i < All_Student.length; i++) {
    for (let j = i + 1; j < All_Student.length; j++) {
        if (All_Student[i].age == All_Student[j].age) {
            Same_Age.push(All_Student[i].Name);
            Same_Age.push(All_Student[j].Name);
        }
    }
}
console.log(Same_Age);