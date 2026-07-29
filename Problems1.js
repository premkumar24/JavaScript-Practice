//-------------------------------------1. To filter the Age above 30---------------------------------------------------------------------


const users = [
    { id: 1, name: "Alice", age: 25 },
    { id: 2, name: "Bob", age: 35 },
    { id: 3, name: "Charlie", age: 40 },
    { id: 4, name: "David", age: 28 }
];

let filteredUser = users.filter((items) => {
    return items.age > 30
})

console.log(filteredUser);

//-------------------------------------2. To get the distinct categories---------------------------------------------------------------------

            

const products = [
    { id: 1, name: "Laptop", category: "Electronics" },
    { id: 2, name: "Shirt", category: "Clothing" },
    { id: 3, name: "Phone", category: "Electronics" },
    { id: 4, name: "Shoes", category: "Footwear" },
    { id: 5, name: "T-Shirt", category: "Clothing" }
];


//Approach - 1 
let productCategory = products.map((items)=>{
    return items.category
  })

  let productFilter = productCategory.filter((items,index,self)=>{
    return self.indexOf(items) == index
  })
  
  console.log(productFilter)

//Approach - 2 (Best)
let productFilter2 = [...new Set(products.map((items) => items.category))];

console.log(productFilter2);

//-----------------------------------------3. To sort the Product based on Price-----------------------------------------------------------------

const products1 = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Phone", price: 600 },
    { id: 3, name: "Tablet", price: 400 },
    { id: 4, name: "Monitor", price: 200 }
  ];
  
  let sortedPrice = [...products1].sort((a,b)=>{
    return a.price-b.price
  })
  
  console.log(sortedPrice);
  
//--------------------------------------4. To group the students based on Grades--------------------------------------------------------------------

  const students = [
    { name: "Alice", grade: "A" },
    { name: "Bob", grade: "B" },
    { name: "Charlie", grade: "A" },
    { name: "David", grade: "C" },
    { name: "Eve", grade: "B" }
  ];
  
  //Approach 1

  let grades = {};
  
  let distinctGrades = [...new Set(students.map((items)=>items.grade))];
  
  distinctGrades.forEach((items)=>{
    grades[items] = students.filter((items1)=> items==items1.grade)
  })
  
  console.log(grades);

 //Approach 2 (Best)

 let groupStudent = students.reduce((acc,items)=>{
    if(!acc[items.grade]){
        acc[items.grade] = [];
    }
        acc[items.grade].push(items);
        return acc;
  },{})

  console.log(groupStudent);

//Approach 3 (Best)


let groupedStudent = students.reduce((acc,items)=>{
    (acc[items.grade] ||= []).push(items)
    return acc
  },{})
  
console.log(groupedStudent);
  

//--------------------------------------5. To Merge the 2 obj based on Id --------------------------------------------------------------------
  
const arr1 = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" }
  ];
  
  const arr2 = [
    { id: 1, age: 25 },
    { id: 2, age: 30 }
  ];
  
  // Expected Output: 
  // [
  //   { id: 1, name: "Alice", age: 25 },
  //   { id: 2, name: "Bob", age: 30 }
  // ]
  
  //Approach 1

  let arr3 = arr1.map((items)=>{
    var age;
    let filtered = arr2.filter((items2)=>{
      return items.id == items2.id
    })
    age = filtered[0].age
    return {...items,age:age}
  })
  
  console.log(arr3);

  //Approach 2 (best)
  
  let ageMap = new Map(arr2.map((items)=>[items.id,items.age]));
  
  let arr5 = arr1.map((items)=>{
    return {...items,age:ageMap.get(items.id)}
  })
  
  console.log(arr5)

  