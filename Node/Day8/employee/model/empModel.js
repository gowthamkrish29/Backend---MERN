import mongoose, { Mongoose } from "mongoose";

export const empSchema = new Mongoose.Schema({
    employeeName:String,
    employeeDepartment : String,
    employeeSalary : Number,
    employeeSkills : String,
    createdBy : {type:String , default:"Admin"}
} , {timestamps:true})


const empModel = mongoose.model("emplyoees" , "empSchema")

export default empSchema