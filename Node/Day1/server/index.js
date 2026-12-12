import http from 'http'
import sum, { greet, looping, multiply, subtract } from './control/sum.js';



console.log("Sum:",sum(30 , 40));
    
console.log("Multiply:" ,multiply(20 , 90));

console.log("Subtract:" , subtract(90  , 50));

console.log("Total:" ,looping(20,40,50,70,90));

console.log(greet("Gowtham"));

const port = 5000;

const app = http.createServer()

app.listen(port,  ()=>{
    console.log(`Welcome to Node.js!:${port}`);
})

