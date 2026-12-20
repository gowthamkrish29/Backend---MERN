import proModel from "../model/productModel.js"

const productData = async(req , res)=>{


    try {
        
        const {productname , productprice , productcategory , productrating} = req.body

        if(!productname || !productprice || !productcategory ||!productrating){
            res.status(404).json({message:"Please Fill the Form"})
        }

        const adding = await proModel.create({productname , productprice , productcategory , productrating})
        res.status(201).json({message:"Products added successfully" , data:adding})

    } catch (error) {
        
        console.log("Error" , error);
        res.status(500).json({message:"Internal Error"})
        

    }

}

export const getProductData = async(req , res)=>{

    try {
        
        const getting = await proModel.find()

        res.status(200).json({message:"Products fetched successfully" , data:getting})

    } catch(error) {

        console.log("Error" , error);
        res.status(500).json({message:"Internal Errro"})
    }
   

} 

export default productData