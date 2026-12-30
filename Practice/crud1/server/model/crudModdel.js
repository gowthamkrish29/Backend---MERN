import mongoose from "mongoose";

const crudSchema = new mongoose.Schema({
    name:{type: String,
      required: true,
      trim: true},


    age:{type:Number,
        required : true,
    },
    

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    }

} , {timestamps:true})

export const crudModel = mongoose.model("newdatas" , crudSchema)

export default crudModel