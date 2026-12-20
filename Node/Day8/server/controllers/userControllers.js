import userModel from "../model/userModel.js"

const  userData = async (req , res )=>{

    try {

        const {username , usermobile , userage} = req.body

        if(!username || !usermobile || !userage){
            res.status(404).json({message:"Please Fill The Form"})
            return
        }

        const adding = await userModel.create({username , usermobile , userage})

        res.status(201).json({message:"Data Added Successfully" ,  data:adding})

        
    } catch (error) {
        console.log("Error" , error);
        res.status(500).json({message:"Internal Error"})            
    }

}


export const getUserData = async(req , res)=>{

    try {
        
        const getting = await userModel.find()

        res.status(200).json({message:"Data Fetched Successfully" , data:getting})

    } catch (error) {
        console.log("Error" , error);
        res.status(500).json({message:"Internal Error"})
        
    }

} 




export default userData