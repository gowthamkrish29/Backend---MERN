import crudModel from "../model/crudModdel.js"
import jwt from 'jsonwebtoken'

export const addData = async(req , res)=>{

    try {
        
        const {name , eamil , password} = req.body

        if(!name || !eamil || !password){
            res.status(404).json({message:"Please Fill The Form"})
            return
        }

        const hashPassword = await bcrypt.hash()

        const add = await crudModel.create({name , eamil , password:hashPassword})

        res.status(201).json({message:"Data Added Successfully" , data:add})
        
    } catch (error) {
        
        console.log("Error" , error);
        res.status(500).json({message:"Interenal Error"})

    }

}


export const loginData = async(req,res)=>{


    try {

        const {email , password} = req.body

        const checkEmail = await crudModel.findOne({email})

        if(!checkEmail){
            return res.status(404).json({message:"Invalid Email"})
        }

        const checkPassword = await bcrypt.compare(password , checkEmail.password)

        if(!checkPassword){

            return res.status(404).json({message:"Wrorng Password"})
        }


        const token = jwt.sign({id:checkEmail._id.toString(),
            name:checkEmail.name} , 
            process.env.JWT_SECURE,
        {alogorithm : "HS256" , expiresIn : "3d"})

        console.log(token);

        res.status(200).json({message:"Success" , checkEmail , token})
        

        
    } catch (error) {
        
        console.log("Error" , error);
        res.status(500).json({message:"Interenal Error"})

    }


}


export const dashboardProcess = async(req , res)=>{

    try {
        
        res.status(200).json({message:"Success" , myUserData:req.myUserData})

    } catch (error) {
        
        console.log('Error',error);
        res.status(500).json({msg:"error"})

    }

}



export default addData