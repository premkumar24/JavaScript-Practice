let arr = [11,22,33,44,55,22,44];

arr = arr.filter((items,index,self)=>{
    return self.indexOf(items) === index
})

console.log("Distinct Element : "+ arr);       //Distinct Element : [11,22,33,44,55]

let arr2 = [10,100,20,40,30];

arr2.sort((a,b)=>{
    return a - b;
})

console.log("Sorting in Asc : "+ arr2);       //Sorting in Asc : [10,20,30,40,100]

let arr3 = ["Apple","Carrot","Banana"];

arr3.sort((a,b)=>{
    return b .localeCompare(a);
})

console.log("Sorting in Desc : "+ arr3);       //Sorting in Desc :  ["Apple","Banana","Carrot"]

let arr4 = [11,22,33,44,55,66];

arr4 = arr.filter((items)=>items%2==0)

console.log("Filter : "+arr4)                 //Filter : [22,44,66]

let arr5 = [1,2,3,4,5];

arr5 = arr5.map((items)=>items*5);

console.log("Map :"+arr5)                    //Map : [5,10,15,20,25]

let arr6 = [1,2,3,4,5];

arr6 = arr6.reduce((acc,items)=>acc+items,0)

console.log("Sum : "+arr6)                    //Sum : 15

let arr7 = [10,13,15,20,25,30,45,67,39,78];

arr7 = arr7.slice(2,-3);                     //[15,20,25,30,45]
arr7 = arr7.slice(1,4)                      //[20,25,30]

console.log("Slice : "+arr7)              //Slice : [20,25,30]

let arr8 = [10,13,15,20,25,30,45,67,39,78];

let removedItems = arr8.splice(2,2);                   //[10,13,25,30,45,67,39,78]
arr8.splice(3,0,99,100);            //[10,13,25,99,100,30,45,67,39,78]

console.log("Splice :"+arr8)                //Splice : [10,13,25,99,100,30,45,67,39,78]
console.log("RemovedItems : "+removedItems)  //RemovedItems : [15,20]