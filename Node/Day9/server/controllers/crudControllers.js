import crudModel from "../model/crudModel.js";

export const addingData = async (req, res) => {

    try {

        const { username, userage, useremail, usermobile } = req.body

        if (!username || !userage || !useremail || !usermobile) {
            res.status(404).json({ messgage: "Please Fill the Form" })
        }

        const checkEmail = await crudModel.findOne({ useremail })

        if (checkEmail) {
            res.status(404).json({ messgage: "Already In Use" })
            return
        }

        const adding = await crudModel.create({ username, userage, useremail, usermobile })

        res.status(201).json({ messgage: "Succesfully Added", data: adding })

    } catch (error) {

        console.log("ERROR", error);
        res.status(500).json({ messgage: "Internal Error" })

    }

}


export const gettingData = async (req, res) => {


    try {

        const getting = await crudModel.find()

        res.status(200).json({ mydatas: getting })

    } catch (error) {

        console.log("ERROR", error);
        res.status(500).json({ messgage: "Internal Error" })

    }

}


export const getById = async (req, res) => {


    try {

        const { userid } = req.params

        const getOne = await crudModel.findById(userid)

        res.status(200).json({ getOne })

    } catch (error) {

        console.log("ERROR", error);
        res.status(500).json({ messgage: "Internal Error" })

    }

}

export const updateData = async (req, res) => {

    try {

        const { userid } = req.params

        const { username, userage, useremail, usermobile } = req.body ?? {}

        if (!username || !userage || !useremail || !usermobile) {
            res.status(404).json({ messgage: "Please Fill the Form" })
        }

        const updateInfo = await crudModel.findByIdAndUpdate(userid, { username, userage, useremail, usermobile }, { returnDocument: "after" })

        res.status(200).json({ msg: "Successfully Updated" })


    } catch (error) {

        console.log("ERROR", error);
        res.status(500).json({ messgage: "Internal Error" })

    }


}

export const deleteData = async (req, res) => {

    try {

        const {usderid} = req.params
        const deleteNewData = await crudModel.findByIdAndDelete(userid)
        res.status(200).json({messgage:"Successfully Deleted"})

    } catch (error) {

        console.log("ERROR", error);
        res.status(500).json({ messgage: "Internal Error" })

    }

}

export default addingData