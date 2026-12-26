import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    studentname:String,
    studentemail:String,
    studentage:Number
} , {timestamps:true})

export const studentModel = mongoose.model("studentdatas" , studentSchema)

export default studentModel