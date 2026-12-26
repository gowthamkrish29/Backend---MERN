import mongoose from "mongoose";

const connectDB = async (req, res) => {

    try {

        const connectData = await mongoose.connect(process.env.MONGO_URI)
        console.log(`DataBase Connected Successfully ${connectData.connection.host}`);


    } catch (error) {

        console.log("Error".error);
        res.status(500).json({ message: "Intrenal Error" })

    }

}

export default connectDB