function greet(callback){
    console.log("Hello!")
    callback(); 
    // here we are calling back the function passed as an argument
}

//Notice how Hello will be outputted first, followed by what we passed in as argument below
//Think of it essentially as calling an argument passsed in as a function, that is a callback.
greet(function sayName(){
    console.log("John Doe")
})
//Output:
//Hello!
//John Doe

function outsideCalledFunction(passAFunctionHere){
    console.log("This is a normal console log from thhe native function itself")
    passAFunctionHere() //Here, we call the function that is passed
}

function insideFunction1(){
    console.log("This is from the first insideFunction ")
}

function insideFunction2(){
    console.log("This is from the second insideFunction")
}
outsideCalledFunction(insideFunction1)
outsideCalledFunction(insideFunction2)