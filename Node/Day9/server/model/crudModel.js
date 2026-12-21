import mongoose from "mongoose";

const crudSchema = new mongoose.Schema({
    username:String,
    userage:Number,
    useremail:String,
    usermobile:Number,
    createdBy:{type:String , default:"Developer"}
} , {timestamps:true})

const crudModel = mongoose.model("mydata" , crudSchema)


export default crudModel
