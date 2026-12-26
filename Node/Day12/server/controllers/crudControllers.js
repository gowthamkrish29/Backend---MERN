import crudModel from "../model/crudModel.js";

export const addData = async (req, res) => {

    try {

        const { username, useremail, userage } = req.body

        if (!username || !useremail || !userage) {
            res.status(404).json({ message: "Please Fill The Form" })
        }

        const add = await crudModel.create({ username, useremail, userage })
        res.status(201).json({ message: "Data Added Successfully", data: add })

    } catch (error) {

        console.log("Error", error);
        res.status(500).json({ message: "Internal Error" })

    }

}

export const getData = async (req, res) => {

    try {

        const get = await crudModel.find()

        if (get.length === 0) {
            res.status(404).json({ message: "No Data Found" })
        }

        res.status(200).json({ message: "Successfully Done", data: get })

    } catch (error) {

        console.log("Error", error);
        res.status(500).json({ message: "Internal Error" })

    }

}


export const updateData = async (req, res) => {

    try {

        const { userid } = req.params

        const { username, useremail, userage } = req.body

        const updatedNew = await crudModel.findByIdAndUpdate(
            userid,
            { username, useremail, userage },
            { new: true, runValidators: true }
        )

        if (!updatedNew) {
            return res.status(404).json({
                message: "User Not Found"
            })
        }

        res.status(200).json({
            message: "Data Updated Successfully",
            data: updatedNew
        })

    } catch (error) {

        console.log("Error", error)

        res.status(500).json({
            message: error.message
        })

    }

}


export const deleteData = async (req, res) => {

    try {

        const { userid } = req.params

        const deleteProcess = await crudModel.findByIdAndDelete(userid)

        res.status(200).json({ message: "Data Successfully Deleted", data: deleteProcess })


    } catch (error) {

        console.log("Error", error);
        res.status(500).json({ message: "Internal Error" })

    }

}


export default addData



