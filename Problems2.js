//--------------------------------------6. To Get the no of occurences for distinct category --------------------------------------------------------------------

const orders = [
    { id: 1, category: "Laptop" },
    { id: 2, category: "Phone" },
    { id: 3, category: "Laptop" },
    { id: 4, category: "Tablet" },
    { id: 5, category: "Phone" },
    { id: 6, category: "Laptop" }
  ];
                                                              /*{
                                                                  Laptop: 3,
                                                                  Phone: 2,
                                                                  Tablet: 1
                                                                }*/
  //Approach - 1

  let order = {}
  orders.forEach((items)=>{
    if(!order[items.category]){
      order[items.category] = 0;
    }
    order[items.category]++;
  })

  console.log(order);

  //Approach - 2 (best)

  let order2 = orders.reduce((acc,{category})=>{
    acc[category] = (acc[category] || 0) +1;
    return acc;
  },{})

  console.log(order2)


  //--------------------------------------7. To remove the particular object from an array of object --------------------------------------------------------------------

  const products = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Phone", price: 600 },
    { id: 3, name: "Tablet", price: 400 }
  ];
  
  let product = products.map(({price,...items})=>{
    return items
  })
  
  console.log(product);
  
//--------------------------------------8. To find the expensive product --------------------------------------------------------------------


  const products2 = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Phone", price: 600 },
    { id: 3, name: "Tablet", price: 400 }
  ];
  
  // Expected Output: { id: 1, name: "Laptop", price: 1000 }

  //Approach - 1
  
  let product1 = products2.sort((a,b)=>{
    return b.price - a.price
  })[0]
  
  console.log(product1);

  //Approach - 2 (best)
  
  let product2 = products2.reduce((acc,items)=>{
    if(items.price > acc.price){
      acc = items
    }
    return acc
  })
  
  console.log(product2);


  //--------------------------------------9. To Merge the two arrays of object --------------------------------------------------------------------

  const array1 = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" }
  ];
  
  const array2 = [
    { id: 2, age: 30 },
    { id: 3, age: 35 },
    { id: 4, age: 40 }
  ];
  
                                                            // Expected Output: 
                                                            // [
                                                            //   { id: 1, name: "Alice" },
                                                            //   { id: 2, name: "Bob", age: 30 },
                                                            //   { id: 3, name: "Charlie", age: 35 },
                                                            //   { id: 4, age: 40 }
                                                            // ]
  let array3 = [...array1,...array2];
  
  //console.log(array3);
  
  let mergedArray = array3.reduce((acc,items)=>{
    acc[items.id] = {...acc[items.id],...items};
    return acc
  },{});
  
  console.log(Object.values(mergedArray));

  //--------------------------------------10. To find the First Non-repeating Charcater --------------------------------------------------------------------

  
const input = "abeacabad";
                                        //output : e

var alphas = {};

for(let i = 0;i <input.length;i++){
  let s = input.charAt(i);
   alphas[s] = (alphas[s] || 0) + 1
}

for (let i = 0; i < input.length; i++) {
  if (alphas[input[i]] === 1) {
    console.log("First non-repeating character:", input[i]);
    break;
  }
}

