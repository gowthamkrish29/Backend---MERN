import fs from  "fs"

export const fileName = "Student.txt"

fs.writeFileSync(fileName,"Name:Gowtham")
console.log("File created successfully")

export const data = fs.readFileSync(fileName, "utf-8")
console.log("Initial Content:")
console.log(data)

fs.appendFileSync(fileName , "\nAge:20")
console.log("Data Added Successfully");

export const updateData = fs.readFileSync(fileName , "utf-8")
console.log(updateData);



