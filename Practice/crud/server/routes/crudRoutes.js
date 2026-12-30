import express from "express"
import addData, { deleteData, getData, updateData }  from "../controllers/crudControllers.js"


// http://localhost:5000/api/crud/add
// http://localhost:5000/api/crud/all
// http://localhost:5000/api/crud/update/
// http://localhost:5000/api/crud/delete/





export const routes = express.Router()

routes.post("/add" , addData)
routes.get("/all" , getData)
routes.put("/update/:userid" , updateData)
routes.delete("/delete/:userid" , deleteData)

export default routes