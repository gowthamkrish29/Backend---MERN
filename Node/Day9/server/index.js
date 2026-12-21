import express from 'express'
import cors from 'cors'
import dotnev from 'dotenv'
import routes from './routes/crudRoutes.js'
import connectDB from './config/db.js'

dotnev.config()

connectDB()

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/crud" ,routes)

const PORT  = process.env.PORT || 3000

app.listen(PORT ,()=>{

    console.log(`Server Running on http://localhost:${PORT}`);

})