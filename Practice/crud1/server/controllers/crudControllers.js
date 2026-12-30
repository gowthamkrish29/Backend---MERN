import crudModel from "../model/crudModdel.js"

export const addData = async(req , res)=>{

    try {
        
        const {name , age , email} = req.body

        if(!name || !age || !email){
            res.status(404).json({message:"Please Fill The Form"})
            return
        }

        const add = await crudModel.create({name , age , email})
        res.status(201).json({message:"Data Added Successfully" , data:add})
        
    } catch (error) {
        
        console.log("Error" , error);
        res.status(500).json({message:"Interenal Error"})

    }

}


export const getData = async(req , res)=>{

    try {

        const get = await crudModel.find()

        if(get.length === 0){
            res.status(404).json({message:"No Data Found"})
        }

        res.status(200).json({message:"Successfully Done" })
        
    } catch (error) {
        
        console.log("Error" , error);
        res.status(500).json({message:"Interenal Error"})

    }
    
}


export const updateData = async(req , res)=>{

    try {
        
        const {userid} = req.params

        const {name , age , email} = req.body

        if(!name || !age || !email){
            res.status(404).json({message:"Please Fill The Form"})
            return
        }

        const updateProcess = await crudModel.findByIdAndUpdate(userid , {name , age , email} , { returnDocument:"after", runValidators: true })

        if(!updateProcess){
            res.status(404).json({message:"User Not Found"})
            return
        }

        res.status(200).json({message:"Data Updated Successfully"})

    } catch (error) {
     
        console.log("Error" , error);
        res.status(500).json({message:"Interenal Error"})
        
    }

}


export const deleteData = async(req , res)=>{

    try {

        const {userid} = req.params

        const deleteProcess = await crudModel.findByIdAndDelete(userid)
        
        res.status(200).json({ message: "Data Successfully Deleted", data: deleteProcess })

        
    } catch (error) {
        
        console.log("Error" , error);
        res.status(500).json({message:"Interenal Error"})

    }


}



export default addData