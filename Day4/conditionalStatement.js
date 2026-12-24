/* 1. Conditional Statements

Conditional statements are used to make decisions in the program.
Based on a condition (true or false), JavaScript decides which block of code should execute.

Types of Conditional Statements:

a) if Statement
Used when we want to execute code only when a condition is true.

Syntax:
  if(condition){
    //code
  } */

    let age = 17;

    if(age>=18){
        console.log("You are eligible to vote")
    }

    /* Syntax
    if(condition){
    //code
  } esle {
   //code
  } */

   if(age<=18){
    console.log("You are eligible to vote")
   } else {
 console.log("You are not eligible to vote")
   }
   
   Syntax:
   /* if(condition){
    Code
   } else if(condition2){
    code2
   } else {
    code3
   } */

    if(age>=18){
         console.log("You are eligible to vote")
    } else if(age>18){
        console.log("Need to verify the age")
    } else {
        console.log("You have face ethical problem ")
    }

    let dressCode = false;

    if(dressCode){
        console.log("You are allowed to get into the class")
    } else if(!dressCode){
        console.log("not allowed")
    } 


    //Switch statement  - > Used for multiple exact value comparisons or matching

    let browser = "edge"

    switch(browser){
        case"Chrome":
        console.log("Chrome browser")
        break

        case "Firefox":
         console.log("Firefox browser")
         break
            
        case "edge":
        console.log("Edge browser")
        break
    }

    /* if else                                                   switch
        Used for conditions and ranges                         Used for exact matching,
         Supports logical operators                            Matches specific values
         Ex: age > 18                                           Ex: browser = "edge"  */