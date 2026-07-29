        //Expand the orders Items

const order = [
  {
    "_id": "67b494ffcc7f4e25810605db",
    "UserId": "679f7bcdfd66e1e10fe27467",
    "OrderedAt": "2025-02-18T14:10:58.310Z",
    "TotalCost": 5410,
    "Is_Delivered": false,
    "orderItems": [
      {
        "ProductId": "679fabe74b5e7317b4199db5",
        "Quantity": 1,
        "Cost": 1010,
        "Name": "Men's Stylish Checkered Buttondown Casual Shirt",
        "_id": "67b494ffcc7f4e25810605dc"
      },
      {
        "ProductId": "679fabf54b5e7317b4199db8",
        "Quantity": 2,
        "Cost": 2200,
        "Name": "Men's Regular Fit Poly Popcorn Casual Shirt",
        "_id": "67b494ffcc7f4e25810605dd"
      }
    ],
    "__v": 0
  },
  {
    "_id": "67b5986a0c5173f8ca008130",
    "UserId": "679f7bcdfd66e1e10fe27467",
    "OrderedAt": "2025-02-19T08:33:03.033Z",
    "TotalCost": 4400,
    "Is_Delivered": false,
    "orderItems": [
      {
        "ProductId": "679fabf54b5e7317b4199db8",
        "Quantity": 2,
        "Cost": 2200,
        "Name": "Men's Regular Fit Poly Popcorn Casual Shirt",
        "_id": "67b5986a0c5173f8ca008131"
      }
    ],
    "__v": 0
  },
  {
    "_id": "67b853d66fbaaf10f86e94ca",
    "UserId": "679f7bcdfd66e1e10fe27467",
    "OrderedAt": "2025-02-21T08:28:29.175Z",
    "TotalCost": 6000,
    "Is_Delivered": false,
    "orderItems": [
      {
        "ProductId": "67b31efb9a71b1aef726cdfd",
        "Quantity": 3,
        "Cost": 2000,
        "Name": "Men's Self-Design Sugarcane Regular Fit Shirt For Casual Wear",
        "_id": "67b853d66fbaaf10f86e94cb"
      }
    ],
    "__v": 0
  },
  {
    "_id": "67b97567f74e86f8df955360",
    "UserId": "679f7bcdfd66e1e10fe27467",
    "OrderedAt": "2025-02-22T06:19:26.217Z",
    "TotalCost": 3000,
    "Is_Delivered": false,
    "orderItems": [
      {
        "ProductId": "679fac044b5e7317b4199dbb",
        "Quantity": 1,
        "Cost": 3000,
        "Name": "Men's Cotton Non-Iron Formal Shirt",
        "_id": "67b97567f74e86f8df955361"
      }
    ],
    "__v": 0
  }
]


let mappedOrders = order.flatMap((items)=>{
    return items.orderItems.map((order)=>{
        return {
            productName : order.Name,
            cost: order.Cost,
            Quantity : order.Quantity,
            OrderedAt : items.OrderedAt
        }
    })
})

console.log(mappedOrders)                                              // Using Map

let reducedOrders = order.reduce((acc,items)=>{
     items.orderItems.forEach((order)=>{
        acc.push ({
            productName : order.Name,
            cost: order.Cost,
            Quantity : order.Quantity,
            OrderedAt : items.OrderedAt
        })
    })
     return acc;
},[])                                                           // Using Reduce (Both are optimal)


console.log(reducedOrders) 


/*
[
  {
    "productName": "Men's Stylish Checkered Buttondown Casual Shirt",
    "cost": 1010,
    "Quantity": 1,
    "OrderedAt": "2025-02-18T14:10:58.310Z"
  },
  {
    "productName": "Men's Regular Fit Poly Popcorn Casual Shirt",
    "cost": 2200,
    "Quantity": 2,
    "OrderedAt": "2025-02-18T14:10:58.310Z"
  },
  {
    "productName": "Men's Regular Fit Poly Popcorn Casual Shirt",
    "cost": 2200,
    "Quantity": 2,
    "OrderedAt": "2025-02-19T08:33:03.033Z"
  },
  {
    "productName": "Men's Self-Design Sugarcane Regular Fit Shirt For Casual Wear",
    "cost": 2000,
    "Quantity": 3,
    "OrderedAt": "2025-02-21T08:28:29.175Z"
  },
  {
    "productName": "Men's Cotton Non-Iron Formal Shirt",
    "cost": 3000,
    "Quantity": 1,
    "OrderedAt": "2025-02-22T06:19:26.217Z"
  }
]
*/