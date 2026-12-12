import express from "express"
import dotenv from "dotenv"
import { filePath, getFileName } from "./path.js"
import { getSystem, system } from "./os.js"
import { data, fileName, updateData } from "./file.js"

dotenv.config()

const app = express()

const PORT = process.env.PORT || 1000

app.listen(PORT, ()=>{
    console.log(`server ruuning on https://localhost:${PORT}`);
    
})

console.log(filePath);

console.log(getFileName())

console.log("Operating System:",system);

console.log("Platform", getSystem);

console.log(fileName);

console.log(data);

console.log(updateData);





