import mongoose from "mongoose";

const loginScehema = new mongoose.Schema({
    username : String,
    useremail : String,
    userpassword : String
} ,{timestamps:true})

export const loginModel = mongoose.model("logindatas" , loginScehema)

export default loginModel