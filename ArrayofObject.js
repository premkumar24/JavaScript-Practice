let arr = [
    {"id":1,"course":["Java","C#"]},
    {"id":2,"course":["Javascript","Angular"]},
    {"id":3,"course":["React","Angular"]},
    {"id":4,"course":["Node.js","Javascript"]},
]

let courseList = [...new Set(arr.flatMap((items)=>items.course))];

console.log("FlatMap : "+courseList)         //FlatMap : ["Java", "C#", "Javascript", "Angular", "React", "Node.js"]

                //Find the matching elements in another array

let arr1 = [1,2,3,4,5];
let arr2 = [2,4,6,8,10];

let matchingElements = arr1.filter((items)=>arr2.includes(items));

console.log("MatchingElements :"+matchingElements);              //MatchingElements :[2,4]


                //Find the matching objects of Id with another array
            
let arr3 = [
    {"id":2,"course":["Java","C#"]},
    {"id":4,"course":["Javascript","Angular"]},
    {"id":5,"course":["React","Angular"]},
    {"id":6,"course":["Node.js","Javascript"]},
]                

let arrFilter = arr.filter((items)=>(
    arr3.some((items1)=>items.id == items1.id))
)

console.log("ArrFilter :"+arrFilter);                /*ArrFilter :
                                                                [
                                                                 {"id":2,"course":["Javascript","Angular"]},
                                                                 {"id":4,"course":["Node.js","Javascript"]}
                                                                 ]
                                                            */
                   //Add a new key to all Object of an array

let resultArr = arr.map((items)=>({...items,"Session":"1hr"}))

console.log("resultArr "+resultArr);            /*resultArr:
                                                [
                                                {"id":1,"course":["Java","C#"],"Session":"1hr"},
                                                {"id":2,"course":["Javascript","Angular"],"Session":"1hr"},
                                                {"id":3,"course":["React","Angular"],"Session":"1hr"},
                                                {"id":4,"course":["Node.js","Javascript"],"Session":"1hr"},
                                                ]
                                                */
                   
                //Modify an existing key to all Object of an array

 let modifyArr = arr.map((items)=>({...items,"id":items.id+2}));
 
 console.log("modifyArr "+modifyArr);       /*modifyArr : 
                                                [
                                                {"id":3,"course":["Java","C#"]},
                                                {"id":4,"course":["Javascript","Angular"]},
                                                {"id":5,"course":["React","Angular"]},
                                                {"id":6,"course":["Node.js","Javascript"]},
                                            ]
                                            */
                //Remove a particular key in all Object of an Array

let deleteArr = resultArr.map(({Session,...items})=>items);

console.log("deleteArr :"+ deleteArr);       /*deleteArr : 
                                            [
                                            {"id":1,"course":["Java","C#"]},
                                            {"id":2,"course":["Javascript","Angular"]},
                                            {"id":3,"course":["React","Angular"]},
                                            {"id":4,"course":["Node.js","Javascript"]},
                                            ]
                                            */
                                     
      