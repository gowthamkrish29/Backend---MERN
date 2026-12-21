import mongoose from "mongoose";

const connectDB = async () => {

    try {

        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log(`DataBase Successfully connected ${conn.connection.host}`);
        

    } catch (error) {

        console.log("ERROR", error);
        res.status(500).json({ messgage: "Internal Error" })

    }

}

export default connectDB