// loops in obj

let obj = {
    name:"Mohit",
    age:20,
    status:true
}

// for .. in loop 
for(let key in obj){
    console.log(key, typeof key);
    console.log(obj[key]);

}