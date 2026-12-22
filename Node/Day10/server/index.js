import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import routes from './routes/authRoutes.js'
import connectDB from './config/db.js'

dotenv.config()

connectDB()

const app = express()

app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 3000

app.use("/api/auth" , routes)

app.listen(PORT ,()=>{

    console.log(`server running on http://localhost:${PORT}`);

})

