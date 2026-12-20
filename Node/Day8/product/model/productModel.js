import mongoose from "mongoose";

export 








   const proSchema = new mongoose.Schema({
    productname:String,
    productprice : Number,
    productcategory : String,
    productrating: Number,
    createdBy : {type:String , default:"Manager"}
} , {timestamps:true})

const proModel = mongoose.model("products" , proSchema)

export default proModel