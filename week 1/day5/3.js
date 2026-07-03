// Array data
var arr = [1, true , "Mohit"];
console.log(arr);

arr.push(5);
console.log(arr);


// 1.create

var arr =[];
arr = [1,2,3]

// 2. Read
console.log(arr, typeof arr);

// Read specific position /index value
console.log(arr[1]);

// 3. update
// add RHS/Ending [push]
arr.push(10);
console.log(arr);

// add LHS/starting[]

arr.unshift(100);

console.log(arr);

arr[2] = 20;
console.log(arr);

// 4. Delete

// RHS pop()

arr.pop()
console.log(arr);

//LHS shift()

arr.shift()
console.log(arr);