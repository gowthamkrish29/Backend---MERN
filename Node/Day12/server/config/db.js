import mongoose from "mongoose";

export const connectDB = async ( req , res)=>{

    try {

        const connectServer = await mongoose.connect(process.env.MONGO_URI)
        console.log(`DataBase Connected Successfully ${connectServer.connection.host}`);

        
    } catch (error) {
        
        console.log("Error" , error);
        res.status(500).json({message:"Internal Error"})

    }

}

export default connectDB
