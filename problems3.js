//--------------------------------------11. To Get the Anangrams --------------------------------------------------------------------

const words = ["listen", "silent", "enlist", "rat", "tar", "art"];
                                                                    /* [
                                                                    ["listen", "silent", "enlist"],
                                                                    ["rat", "tar", "art"]
                                                                    ]*/
//Approach - 1
var dummyWords = []
words.forEach((items)=>{
  dummyWords.push(items.split("").sort().join(""));
})

dummyObj = dummyWords.reduce((acc,items,i=0)=>{
  (acc[items]||=[]).push(words[i]);
  i++
  return acc;
},{})

console.log(Object.values(dummyObj))

//Approach - 2 (best)
let anagramWords = words.reduce((acc,items)=>{
  let sorted = items.split("").sort().join("");
  (acc[sorted]||=[]).push(items);
  return acc;
},{})

console.log(Object.values(anagramWords));

//--------------------------------------12. To Find the most occurence Number & occured times in an array --------------------------------------------------------------------


const arr = [3, 1, 4, 4, 5, 3, 3, 1, 3, 4];

let arr2 = arr.reduce((acc,items)=>{
  acc[items] = (acc[items] || 0) + 1;
  return acc;
},{});

var max = 0;
var obj = null;
for(let i in arr2){
  if(arr2[i]>max){
    max = arr2[i]
    obj = i
  }
}
console.log(`Most frequent number is ${obj} and has ${max} time exists`);


//--------------------------------------13. To Find the intersection of items --------------------------------------------------------------------

const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];

                                //[3, 4, 5]

//Approach - 1
let arr3 = array1.filter((items)=>{
  return array2.find((items1)=>items==items1)
})

console.log(arr3);

//Approach - 2(best)
let set2 = new Set(array2);
let arr4 = array1.filter((items)=>{
    return set2.has(items)
})

console.log(arr4)

//--------------------------------------14. To Find the Union of items --------------------------------------------------------------------


const arr_1 = [1, 2, 3, 4, 5];
const arr_2 = [3, 4, 5, 6, 7];

                                //[1,2,3,4,5,6,7]

let arr_3 = [...new Set([...arr_1,...arr_2])];

console.log(array3);


//--------------------------------------15. To Find the Non-Intersection of items --------------------------------------------------------------------

const array_1 = [1, 2, 3, 4, 5];
const array_2 = [3, 4, 5, 6, 7];

                                //[1, 2, 6, 7]
let set_1 = new Set(array_1)
let set_2 = new Set(array_2)

let array3 = array_1.filter((items)=>{
  return !set_2.has(items)
})

let array4 = array_2.filter((items)=>{
  return !set_1.has(items)
})

let array5 = [...new Set([...array3,...array4])];

console.log(array5)

//--------------------------------------16. To Find the Most occurence Number in an array --------------------------------------------------------------------

const numbers = [1, 3, 2, 3, 4, 1, 3, 2, 1, 1, 1];

//Approach - 1
let numObj = numbers.reduce((acc,items)=>{
  acc[items] = (acc[items] || 0) + 1;
  return acc;
},{})


let max = 0;
let num = null;

for(let i in numObj){
  if(numObj[i]>max){
    max = numObj[i];
    num = i
  }
}

console.log(Number(num))

//Approach - 2 (best)

let numObj2 = numbers.reduce((acc,items)=>{
    acc[items] = (acc[items] || 0) + 1;
    return acc;
  },{})
  
const mostFrequent = Object.entries(numObj2).reduce((a, b) => (b[1] > a[1] ? b : a))[0];
console.log(Number(mostFrequent));


//http://chatgpt.com/c/67c6a9c7-8708-8003-be4b-d76a9f4e375d