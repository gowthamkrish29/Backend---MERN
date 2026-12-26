import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { connectDB } from "./config/db.js"
import crudRoutes from "./routes/crudRoutes.js"

dotenv.config()

connectDB()

const app = express()

const PORT = process.env.PORT || 3000

app.use(cors())

app.use(express.json())

app.use("/api/datas" ,  crudRoutes)

app.listen(PORT ,()=>{

    console.log(`Server Running on http://localhost:${PORT}`);
    

})


// http://localhost:5000/api/datas