import express from "express"
import { registerData } from "../controllers/useController.js"

const routes = express.Router()

routes.post("/register" , registerData)
// routes.get("getdata" , getData)

export default routes