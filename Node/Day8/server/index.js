import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import userRoutes from "./routes/userRoutes.js"
import ConnectDB from "./config/db.js"

dotenv.config()

const app = express()

const PORT = process.env.PORT || 3000

app.use(cors())
    
app.use(express.json())

ConnectDB()

app.use("/api/datas" ,userRoutes )

app.listen(PORT, () => {

    console.log(`server running on http://localhost:${PORT}`);

})

// http://localhost:5000/api/datas

