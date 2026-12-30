import mongoose from "mongoose";

const connectDB = async(req , res)=>{

    try {
        
    const connectProcess = await mongoose.connect(process.env.MONGO_URI)
    console.log(`DataBase connected successfully ${connectProcess.connection.host} `);
     

        
    } catch (error) {
        
        console.log("Error" , error);
        process.exit(1)

    }

}

export default connectDB