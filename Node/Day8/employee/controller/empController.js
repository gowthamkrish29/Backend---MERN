import empModel from "../model/empModel.js";

export const  empData = async(req , res)=>{

    try {
        
        const {employeeName , employeeDepartment , employeeSalary , employeeSkills} = req.body

        if(!employeeName || !employeeDepartment || !employeeSalary || !employeeSkills){
            res.status(404).json({message:"Please Fill the Form"})
        }

        const adding = await empModel.create({employeeName , employeeDepartment , employeeSalary , employeeSkills})
        res.status(201).json({message:"Employee Added Successfully" , data:adding})

    } catch (error) {
        
        console.log("Error" , error);
        res.status(500).json({message:"No Data Foound"})

    }

}

export const getEmp = async(req , res)=>{


    try {

        const getting = await empModel.find()
        res.status(200).json({message:"Employee Data fetched successfully" , data:getting})
        
    } catch (error) {
        
        console.log("Error" , error);
        res.status(500).json({message:"Internal Errro"})

    }

}


export default empData