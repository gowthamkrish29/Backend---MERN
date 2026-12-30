import mongoose from "mongoose";

const crudSchema = new mongoose.Schema({
    name:String,
    email:String,
    password:String
} , {timestamps:true})

export const crudModel = mongoose.model("practicedatas" , crudSchema)

export default crudModel