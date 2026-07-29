        // To get the sum of orders Amount for each users ID in Async

const users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" }
];

const fetchOrders = (userId) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const orders = {
                1: [{ id: 101, amount: 500 }, { id: 102, amount: 300 }],
                2: [{ id: 103, amount: 700 }],
                3: []
            };
            resolve(orders[userId]);
        }, 300);
    });
};


const getUsersWithTotalOrderAmount = async () => {
    let result = await Promise.all(
        users.map(async (items) => {
            let order = await fetchOrders(items.id);
            let amount = order.reduce((acc, i) => {
                acc = acc + i.amount
                return acc;
            }, 0)
            return { amount: amount, ...items }
        }))
        return result
}


getUsersWithTotalOrderAmount().then((res) => {
    console.log(res)
})

/*

[
  { id: 1, name: "Alice", totalAmount: 800 },
  { id: 2, name: "Bob", totalAmount: 700 },
  { id: 3, name: "Charlie", totalAmount: 0 }
]

*/