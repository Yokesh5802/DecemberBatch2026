//Operator - An opertaot is a symbol used to perform an opertaion based on values or variables

let a = 100
let b = 40;

console.log(a-b)

//1. Arithmetic operators

//addition
console.log(a+b)

//sub
console.log(a-b)

//multiplication
console.log(a*b)

//division
console.log(a/b)

//modulor
console.log(a%b)

//Operator 
console.log(2**3)
let result = Math.pow(2,3)
console.log(result)

//Logical operators - > helpl combine or reverse conditions 
//|&&|AND| Both condtions must be smae/true
//| || | - > pipline symbol OR At least one condition must be true
//| ! | - > Reverse true/false

let age = 25
let hasID = true;

console.log(age>=18&&hasID)
console.log(age>=18||hasID)
console.log(!hasID)

// Assignment operators - are used to assign or update values in variables

// = , += , -=

let blance = 100;
blance += 50
blance -= 50
blance *=2
console.log(blance)

//Comparison - > Compare two values/ variables and return true or false
// == - > compare values after possible type conversion
// === - > compares both value and data type withour converting types
console.log(5=="Dhana")
console.log(5===6)

//Operator precedence

let result1 = 10+5*2
let result2 = (10+5)*2
console.log(result1)
console.log(result2)
