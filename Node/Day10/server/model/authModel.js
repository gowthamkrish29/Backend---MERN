import mongoose from "mongoose";

const authSchema = new mongoose.Schema({
    username:String,
    useremail:String,
    userpassword:String
} , {timestamps:true})

export const authModel = mongoose.model("authDatas" , authSchema)

export default authModel