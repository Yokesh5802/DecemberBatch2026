//1. primitive datatype : in built datatype, once created cannot be changed so- we say its has immutable
/* Number
String
Boolean
undefined
null
BigInt 
Symbol */

//Number
// this is called declaration + initialization in a single statement
let phoneNumber = 6354789976
console.log(typeof phoneNumber)

//String - represented usin "", '', `
let companyName = 'Soft Skills'
console.log(typeof companyName)

//Boolean
let hasPalywright = true
console.log(hasPalywright)

//undefined - > undefined means a value has not been assigned yet and may be assigned later at run time
let accountNumber;
console.log(accountNumber)

//null - > null means the value is intentionally set to 'no value' or empty
let landline = null
landline = 43264532645
console.log(landline)

//bigint - bigint is used to store very large integer beyond js bumber limit 2^53-1
let transactionID = 345475465465475645345434343n
console.log(transactionID)

//symbol
let id1 = Symbol("id")
let id2 = Symbol("id")
console.log(id1 === id2)


//2. Non Primitive DataTypes - that can store multiple values.
//They are mutable and stored by reference 
//1. Array
//2.Object

//Array - Used to store multiple value in a single variable
//Array positions starts with 0th index
let number = [10,20,30,20]

console.log(number)
console.log(number[0])

//Object - Stores data in key-value pairs

let user = {name: "Madhesh", age:25}

console.log(user.name)
console.log(user.age)

let stdentDetails = ["Ravi",27,30]