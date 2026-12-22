//What is Async/Await?
//Syntactic sugar over promises -> basically it makes promises easier
//No new functionality, just simpler usages.

async function asyncFunction() {}
    let promise = new Promise((resolve, reject) => {
        setTimmeout(() => {
            //resolve("Promise resolved")
            reject("Promsie resolved")
        }, 2000)    
    })
    
    try {
    //The "await" keyword waits for the promsie to be resolved
    let result1 = await promise1; //Essentially acts like a .then()
    console.log(result1)//Promise 1 resolved


   let combinedPromise = await Promise.all([prommise1, promise2])
   console.log(combinedPromise)// ['Promsie 1 resolved', 'Promise 2 resolved']
}  catch (error) {
    console.log("Error:",error)
}

asyncFunction()