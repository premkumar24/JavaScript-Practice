            //Get Total Wages group by department

const employees = [
    { name: "A", department: "HR", salary: 60000 },
    { name: "B", department: "HR", salary: 35000 },
    { name: "C", department: "IT", salary: 50000 },
    { name: "D", department: "IT", salary: 45000 },
    { name: "E", department: "Finance", salary: 40000 }
];


let getWagesByDepartment = employees.reduce((acc, items) => {
    acc[items.department] = (acc[items.department] || 0) + items.salary;
    return acc;
}, {})

console.log(getWagesByDepartment)           /*{
                                                Finance: 40000,
                                                HR: 95000,
                                                IT: 95000
                                            }*/

          //Get Max Wages of each department group by department                                   

let getMaxWageByDepartment = employees.reduce((acc, items) => {
    if(!acc[items.department] || (items.salary  > acc[items.department].salary)){
        acc[items.department] = items;
    }
    
    return acc;
}, {})

console.log(getMaxWageByDepartment)

        // Get Total Price group by Item Array of Product Name

const orders = [
  {
    orderId: 1,
    customer: "Alice",
    items: [
      { product: "Laptop", price: 50000, qty: 1 },
      { product: "Mouse", price: 1000, qty: 2 }
    ]
  },
  {
    orderId: 2,
    customer: "Bob",
    items: [
      { product: "Laptop", price: 50000, qty: 1 },
      { product: "Keyboard", price: 2000, qty: 1 }
    ]
  }
];

let product = orders.flatMap((items)=>items.items);

let productPrice = product.reduce((acc,items)=>{
    acc[items.product] = (acc[items.product] || 0) + (items.qty * items.price)
    return acc;
},{})

console.log(productPrice);      /* 
                                    {
                                    Keyboard: 2000,
                                    Laptop: 100000,
                                    Mouse: 2000
                                    }
                                */
