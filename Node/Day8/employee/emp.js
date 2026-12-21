import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import empRoutes from './router/empRouter.js'
import connectDB from './config/db.js'

dotenv.config()

connectDB()

const employee = express()

const PORT = process.env.PORT || 3000

employee.use(cors())

employee.use(express.json())

employee.use("/api/employee",empRoutes)

employee.listen(PORT , ()=>{

    console.log(`server running on http://localhost:${PORT}`);
    
})

// http://localhost:5000/api/employee