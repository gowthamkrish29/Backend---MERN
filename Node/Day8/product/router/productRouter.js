import express from "express"
import productData, { getProductData } from "../controller/productController.js"


// http://localhost:5000/api/products/addproduct
// http://localhost:5000/api/products/getproduct
export const proRoutes = express.Router()

proRoutes.post("/addproduct" ,productData)
proRoutes.get("/getproduct" , getProductData)


export default proRoutes