import mongoose from "mongoose";

const connectDB = async(req , res)=>{

    try {
        
        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log(`DB CONNECTED SUCCESSFULLY ${conn.connection.host}`);
        
        
    } catch (error) {
        console.log("Error" , error);
        process.exit(1)   
    }

}

export default connectDB