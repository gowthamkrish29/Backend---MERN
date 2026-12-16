import express from "express"

import { addDatas } from "../controllers/studentControllers.js"

// http://localhost:5000/api/data/add

const routes = express.Router()

routes.post("/add" , addDatas)

export default routes

// http://localhost:5000