import loginModel from "../model/loginModel.js";
import bcrypt from 'bcrypt'

export const addData = async(req ,res)=>{

    try {

        const {username , useremail ,userpassword} = req.body || {}

        if(!username || !useremail || !userpassword){
            return res.status(400).json({message:"Please Fill The Form"})
            }

            if(username.trim().length < 2){
            return res.status(400).json({message:"Name must be at least 2 characters"})
            }

            if(userpassword.length < 6){
            return res.status(400).json({message:"Password must be at least 6 characters"})
            }

            const existingUser = await loginModel.findOne({useremail})
            if(existingUser){
            return res.status(409).json({message:"An account with this email already exists"})
        }

        const hashedPassword = await bcrypt.hash(userpassword , 8)
        const adding = await loginModel.create({username , useremail ,userpassword:hashedPassword})
        res.status(201).json({message:"Data Added Successfully" , adding})
        
    } catch (error) {
        
        console.log("Error" ,error);
        res.status(500).json({message:"Internal Error"})

    }

}


export const loginprocess = async(req, res)=>{

    try {
        
        const {useremail , userpassword} = req.body || {}

       if(!useremail || !userpassword){
        return res.status(400).json({message:"Please enter your email and password"})
       }

       const checkEmail = await loginModel.findOne({useremail})

       if(!checkEmail){
        return res.status(404).json({message:"Invalid Email"})
       }

       const checkPassword = await bcrypt.compare(userpassword , checkEmail.userpassword)

       if(!checkPassword){
        return res.status(404).json({message:"Wrong Password"})
       }

       return res.status(200).json({
        message:"Login Successful",
        checkEmail:{
         _id:checkEmail._id,
         username:checkEmail.username,
         useremail:checkEmail.useremail
        }
       })

    } catch (error) {
        console.log("Error" ,error);
        return res.status(500).json({message:"Internal Error"})
    }

}