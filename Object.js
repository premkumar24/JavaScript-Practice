          //Iterate over an object by Keys

let objItems = arr.forEach((items)=>{
Object.keys(items).forEach((items1)=>{
    console.log(`${items1} : ${items[items1]}`)
})
})                                      /*
                                        "id : 1"
                                        "name : xyz"
                                        "id : 2"
                                        "name : abc" 
                                        */
                
            // Shallow Copy

let obj = {"id":1,"name":"xyz"}

let obj2 = {...obj}

obj2.id = 2

console.log("Shallow Copy : "+obj.id)                 //Shallow Copy : 2                                 
                                                      //Alternative option : Object.assign({},obj)
            //Deep Copy

let obj3 = {"id":4,"name":"abc"}

let obj4 =JSON.parse(JSON.stringify(obj3))

obj4.id = 3

console.log("Deep copy : "+obj3.id)                   //Deep copy : 4
                                                      //Alternative option : structedClone(obj3)