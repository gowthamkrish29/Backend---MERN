import express from "express"
import dotenv from "dotenv"
import cors from "cors"

import studentData from './routes/studentRoutes.js'

dotenv.config()

const server = express()

server.use(cors())

server.use(express.json())

server.use("/api/data" , studentData)

const PORT = process.env.PORT || 3000

server.listen(PORT, ()=>{

    console.log(`server running on http://localhost:${PORT}`);
    
})

// http://localhost:5000/api/data