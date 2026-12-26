import studentModel from "../model/studentModel.js";

export const addData = async (req, res) => {

    try {

        const { studentname, studentemail, studentage } = req.body

        if (!studentname || !studentemail || !studentage) {
            res.status(404).json({ message: "Please Fill The Form" })
            return
        }

        const add = await studentModel.create({ studentname, studentemail, studentage })


        res.status(201).json({ message: "Data Added successfully" , data:add})



    } catch (error) {

        console.log("Error", error);
        res.status(500).json({ message: "Intrenal Error" })


    }

}


export const getdata = async (req, res) => {

    try {

        const getting = await studentModel.find()

        res.status(200).json({ message: "Success" , data:getting })


    } catch (error) {

        console.log("Error", error);
        res.status(500).json({ message: "Intrenal Error"  })

    }

}


export const updateData = async (req, res) => {

    try {

        const { userid } = req.params

        const { studentname, studentemail, studentage } = req.body

        if (!studentname || !studentemail || !studentage) {
            res.status(404).json({ message: "Please Fill The Form" })
            return
        }

        const newData = await studentModel.findByIdAndUpdate(userid , { studentname, studentemail, studentage }, {runValidator:true})

        res.status(200).json({ message: "Data Upadetd Succesasfully" })


    } catch (error) {

        console.log("Error", error);
        res.status(500).json({ message: "Intrenal Error" })

    }

}

export const deleteData = async (req, res) => {

    try {

        const {userid} = req.params

        const deletedValue = await studentModel.findByIdAndDelete(userid)

        res.status(200).json({message:"Data Deleted Successfully"})

    } catch (error) {

        console.log("Error", error);
        res.status(500).json({ message: "Intrenal Error" })

    }

}