// Object data type

// non primitive
// collection of key value pair
// mutable
//{}
// dynamic in size/length
// key -> string, value -> anything
// key ->unique, value ->can be duplicate

// 1. create

let obj = {};
obj = {
    id:23,
    name:"Mohit",
    hobby:["travelling", "singing", "training"],
    status:false,
    address:{
      city:"gurugram",
    },

};

console.log(obj);

//2. Read

console.log(obj, typeof obj);

// bracket notation ex. obj["key"]
// dot notation ex. obj.key

// update
obj["status"]=true;
obj.name = "Mohit"


// create a new key value pair
obj.email = "m@gmail.com"

console.log(obj);

// delete

delete obj["email"]
delete obj.id

console.log(obj);