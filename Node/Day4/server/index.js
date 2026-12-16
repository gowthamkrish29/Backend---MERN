import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import studentRoutes from "./routes/studentRoutes.js"

dotenv.config()

const app = express()

app.use(cors())

app.use(express.json())

app.use("/api/data" , studentRoutes)

const PORT = process.env.PORT || 2000



app.listen(PORT , ()=>{
    console.log(`server running on http://localhost:${PORT}`);
    
})


// http://localhost:500/api/data
