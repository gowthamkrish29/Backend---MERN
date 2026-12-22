import mongoose from "mongoose";

const connectDB = async (req, res) => {

    try {

        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log(`Server connected Successfully ${conn.connection.host}`);
        

    } catch (error) {

        console.log("Error", error);
        res.status(500).json({ message: error })

    }

}

export default connectDB