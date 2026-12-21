import mongoose from "mongoose";

const empSchema = new mongoose.Schema({
    employeeName:String,
    employeeDepartment : String,
    employeeSalary : Number,
    employeeSkills : String,
    createdBy : {type:String , default:"Admin"}
} , {timestamps:true})


const empModel = mongoose.model("emplyoees" , empSchema)

export default empModel