//Map
//map()- it is used to map all the array elements which are present in array.if will pass some specific condition for array it will applay the condition for all array elements and return the result for all elements.

//map(): it is also higher order function and here also will pass ele as parametr


//it wil accept two argument one is parameter an secound is inde
// let age =["",23,24,25,60]
// console.log(age);

// let newAge = age.map((ele,index)=>{
//     console.log(index)
//     return ele + 5
// })
// console.log(newAge);


// ex no 2
// let Name = ['s','a','k','s','h','i']
// let newName = Name.reduce((ele,ele2)=>{
//     return ele+ele2
// })

// console.log(Name);
// console.log(newName);


// let arr = [10,20,30,40,50]
// console.log(arr);

// let newArr = arr.forEach((ele)=>{
//     console.log(ele + " "+ ele*(10));
    
// })

// console.log(newArr);

// let arr2 = ['d','e','v','i','l']
// console.log(arr2);

// let newArr2 = arr2.forEach((ele)=>{
//     console.log(ele.toUpperCase());
    
// })

// console.log(newArr2);


// // find second largest no [10,9,8,2,3,4,18]


// function secondLargest(arr) {
//     let sortedArr = [...new Set(arr)].sort((a, b) => b - a);
//     return sortedArr.length > 1 ? sortedArr[1] : null;
// }

// console.log(secondLargest([10,9,8,2,3,4,18])); // Output: 10


// // 3rd largest [9,8,3,2,4,15,29,65]
// function thirdLargest(arr) {
//     let sortedArr = [...new Set(arr)].sort((a, b) => b - a);
//     return sortedArr.length > 2 ? sortedArr[2] : null;
// }

// console.log(thirdLargest([9,8,3,2,4,15,29,65])); // Output: 15


// // find missing and repeat int [1,2,3,5,6,6,7,8]
// function findMissingAndRepeating(arr) {
//     let n = arr.length;
//     let missing, repeating;
//     let numSet = new Set();

//     for (let num of arr) {
//         if (numSet.has(num)) {
//             repeating = num;
//         }
//         numSet.add(num);
//     }

//     for (let i = 1; i <= n; i++) {
//         if (!numSet.has(i)) {
//             missing = i;
//             break;
//         }
//     }

//     return { missing, repeating };
// }

// console.log(findMissingAndRepeating([1,2,3,5,6,6,7,8])); // Output: { missing: 4, repeating: 6 }



// group arr elemnet in reverse
// input[1,2,3,4,5,6,7,8,9,10]
// output[3,2,1,6,5,4,9,8,7,10]
// function groupReverse(arr, groupSize = 3) {
//     let result = [];
//     for (let i = 0; i < arr.length; i += groupSize) {
//         result.push(...arr.slice(i, i + groupSize).reverse());
//     }
//     return result;
// }

// console.log(groupReverse([1,2,3,4,5,6,7,8,9,10])); // Output: [3,2,1,6,5,4,9,8,7,10]




let a = [1,2,3,4,5,6,7,8,9]
let n1 = a.slice(0,3).reverse();
let n2 = a.slice(3,6).reverse();
let n3 = a.slice(6,9).reverse();

let result = n1.concat(n2,n3);
// result.push(a[9])
console.log(result);



// let person={Name:"shubham",age:21,place:"pune"}

// console.log(person)

// person.state="maharashtra"
// console.log(person)

// person.Name="Nitesh"
// console.log(person)

// function printdata(){
//     document.writeln(name:${person.Name} <br>)
// }