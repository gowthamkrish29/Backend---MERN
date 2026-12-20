import express from "express"
import dotenv from 'dotenv'
import cors from 'cors'
import proRoutes from "./router/productRouter.js"
import connectDb from "./config/db.js"

dotenv.config()

connectDb()

const product = express()

const PORT = process.env.PORT || 1000

product.use(cors())

product.use(express.json())

product.use("/api/products" ,proRoutes)

product.listen(PORT , ()=>{

    console.log(`server running on http://localhost:${PORT}`);
    
})


// http://localhost:5000/api/products