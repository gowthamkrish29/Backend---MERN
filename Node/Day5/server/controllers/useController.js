import express from "express"


// let arr = []
export const registerData = (req , res)=>{

    console.log(req.body);

    res.status(201).json({
        message:"User Registered succesfully",
        data : req.body
    })
    

}