import http from "http"
import dotenv from "dotenv"
import path from "path"
import fs from "fs"
import os from "os"

dotenv.config()

const port = 5000;

const app = http.createServer()

app.listen(port,  ()=>{
    console.log(`Welcome to Node.js!:${port}`);
})


const fullPath = path.join("documents" , "reports" , "students.csv");

// console.log("Full Path:" , fullPath);
// console.log("Parent Folder: ", path.dirname(fullPath));
// console.log("File Path: " , path.basename(fullPath));
// console.log("Extension: " , path.extname(fullPath));

const fileName = "student.txt"

fs.writeFileSync(fileName , "Name : Gowtham")
console.log("File created Successfully");

const data = fs.readFileSync(fileName , "utf-8")
console.log("Content:",data);

fs.appendFileSync(fileName , "\nCourse: MERN")
console.log("Data Added Successfully");

const updateData = fs.readFileSync(fileName , "utf-8")
console.log(updateData);

fs.unlinkSync(fileName)
console.log("File Deleted Successfully")


console.log("Platform:", os.platform())

console.log("Machine Name:", os.hostname())

console.log("Home Directory:", os.homedir())

const totalRAM = os.totalmem() / (1024 ** 3)

const freeRAM = os.freemem() / (1024 ** 3)

console.log("Total RAM:", totalRAM.toFixed(2), "GiB")

console.log("Free RAM:", freeRAM.toFixed(2), "GiB")
