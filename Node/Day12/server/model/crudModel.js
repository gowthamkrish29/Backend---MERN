import mongoose from "mongoose";

const crudSchema = new mongoose.Schema({
    username:String,
    useremail:String,
    userage:Number
} , {timestamps:true})


export const crudModel = mongoose.model("day12" , crudSchema)

export default crudModel