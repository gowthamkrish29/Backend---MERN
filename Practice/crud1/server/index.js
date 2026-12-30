import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import routes from './routes/crudRoutes.js'
import connectDB from './config/db.js'

dotenv.config()

connectDB()

const app = express()

const PORT = process.env.PORT || 2000

app.use(cors())

app.use(express.json())

app.use("/api/crud" , routes)

app.listen(PORT , ()=>{

    console.log(`server running on http://localhost:${PORT}`); 

})



// http://localhost:/api/crud