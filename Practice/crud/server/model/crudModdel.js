import mongoose from "mongoose";

const crudSchema = new mongoose.Schema({
    name:String,
    age:Number,
    email:String
} , {timestamps:true})

export const crudModel = mongoose.model("practicedatas" , crudSchema)

export default crudModel