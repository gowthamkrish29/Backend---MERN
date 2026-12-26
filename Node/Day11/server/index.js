import express from 'express'
import cors from 'cors'
import dotenv from "dotenv"
import routes from './routes/loginRoutes.js'
import connectDB from './config/db.js'

dotenv.config()

connectDB()

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())
app.use("/api/pages" , routes)

app.listen(PORT , ()=>{

    console.log(`SERVER RUNNING ON http://localhost:${PORT}`);


})