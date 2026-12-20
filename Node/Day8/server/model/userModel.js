import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, trim: true },
    usermobile: {type:String , minlength:9, maxlength:10},
    userage: Number,
    createdBy: { type: String, default: "Developer" }
}, { timestamps: true })

const newuserModel = mongoose.model("tabledata", userSchema)

export default newuserModel