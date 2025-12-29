// filter () -filter methood is used to filter array elements based on the passed specific condition and in
//  return  i will return an output of only filtered elements.

// filter ():- it is  a higher order fucntion becouns it will accept one function as argument for logic

//ele - it is parameter which will act like varabia for each array elements


//---------------------- two way we can declare filter()

//first way to declear filter()

let Numbers=[2,3,4,5,108,6,7,8,9]
console.log(Numbers)

let evenNumbers = Numbers.filter((ele) => {      // inside
return ele%2 == 0
})
console.log(evenNumbers)

// secound way to declare filter()
let names=["Hello","Hey","javascript","hello","java","hej"]
console.log(names);

let Hnames = names.filter(names1)
function names1(ele){                           //outside
    return ele.includes("H")

}
console.log(Hnames)

// Hnames=names.filter((ele)=>{
//     return ele.includes("p")
// })

