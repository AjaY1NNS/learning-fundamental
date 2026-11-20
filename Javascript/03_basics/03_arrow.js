const user = {
    username: "hitesh",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username} , welcome to website`);
        console.log(this);
    }

}

// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()

// console.log(this);

// function chai(){
//     let username = "hitesh"
//     console.log(this.username);
// }

// chai()

// const chai = function () {
//     let username = "hitesh"
//     console.log(this.username);
// }

const chai =  () => {
    let username = "hitesh"
    console.log(this);
}


// chai()

// const addTwo = (num1, num2) => {
//     return num1 + num2
// }

// const addTwo = (num1, num2) =>  num1 + num2

// const addTwo = (num1, num2) => ( num1 + num2 )

const addTwo = (num1, num2) => ({username: "hitesh"})


// console.log(addTwo(3, 4))


// const myArray = [2, 5, 3, 7, 8]

// myArray.forEach()

// console.log(this)

function nameCalling (){

console.log(this)

    console.log("Calling...")
}

// nameCalling();


// <ref *1> Object [global] {
//   global: [Circular *1],
//   clearImmediate: [Function: clearImmediate],
//   setImmediate: [Function: setImmediate] {
//     [Symbol(nodejs.util.promisify.custom)]: [Getter]
//   },
//   clearInterval: [Function: clearInterval],
//   clearTimeout: [Function: clearTimeout],
//   setInterval: [Function: setInterval],
//   setTimeout: [Function: setTimeout] {
//     [Symbol(nodejs.util.promisify.custom)]: [Getter]
//   },
//   queueMicrotask: [Function: queueMicrotask],
//   structuredClone: [Function: structuredClone],
//   atob: [Function: atob],
//   btoa: [Function: btoa],
//   performance: [Getter/Setter],
//   fetch: [Function: fetch],
//   navigator: [Getter],
//   crypto: [Getter]
// }

// let encoded = btoa("hello ajay");
// console.log("btoa : ",encoded) // Decrypted
// console.log("atob : ",atob(encoded)) // Encrypted
// const start = performance.now()
// const _start = Date.now()

// console.log("performance [1]: ",performance.now()) // execution time (in MS)

/*let response = await fetch("https://jsonplaceholder.typicode.com/users/1")
const data = await response.json();
console.log(data)

const end = performance.now();
const _end = Date.now();

console.log("Exection Time : ",end-start); // More aacuracy by using perfomance.now()
console.log("Exection Time : ",_end-_start); // */

// console.log("performance [2]: ",performance.now()) // execution time (in MS)

// console.log(navigator.language)

// console.log("crypto : ",crypto.randomUUID()); //  4d64aca0-9189-4710-b94b-e3ecb*******

const aarowFun = () =>{
    console.log(this)
    console.log(globalThis)
}
// aarowFun();

// console.log(this)
// console.log(globalThis)