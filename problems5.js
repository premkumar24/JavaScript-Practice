        //Group thr Products , Orders , Users Object in one object


const apiResponse = [
  {
    id: 1,
    name: "Order 1",
    user: { id: 101, name: "Alice" },
    products: [
      { id: 201, name: "Laptop", price: 50000 },
      { id: 202, name: "Mouse", price: 1000 }
    ]
  },
  {
    id: 2,
    name: "Order 2",
    user: { id: 102, name: "Bob" },
    products: [
      { id: 201, name: "Laptop", price: 50000 },
      { id: 203, name: "Keyboard", price: 2000 }
    ]
  }
];


let normalized = apiResponse.reduce((acc,items)=>{
  acc.users[items.id] = items.user;
  
  items.products.forEach((product)=>{
    acc.products[product.id] = product
  });
  
  acc.orders[items.id] = {
    id : items.id,
    name : items.name,
    userId : items.user.id,
    productIds : items.products.map((i)=>i.id)
  }
  
  return acc
},
 {
  users : {},
  products : {},
  orders : {}
}                                   
)

console.log(JSON.stringify(normalized));



/*
{
  orders: {
    1: { id: 1, name: "Order 1", userId: 101, productIds: [201, 202] },
    2: { id: 2, name: "Order 2", userId: 102, productIds: [201, 203] }
  },
  users: {
    101: { id: 101, name: "Alice" },
    102: { id: 102, name: "Bob" }
  },
  products: {
    201: { id: 201, name: "Laptop", price: 50000 },
    202: { id: 202, name: "Mouse", price: 1000 },
    203: { id: 203, name: "Keyboard", price: 2000 }
  }
}
*/