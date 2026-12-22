import authModel from "../model/authModel.js";
import bcrypt from "bcrypt"

export const addData = async (req, res) => {

    try {

        const { username, useremail, userpassword } = req.body

        if (!username || !useremail || !userpassword) {
            return res.status(400).json({ message: "Please fill all fields" });
        }

        const hashedPassword = await bcrypt.hash(userpassword, 10)

        // console.log(hashedPassword);

        const adding = await authModel.create({ username, useremail, userpassword: hashedPassword })

        res.status(201).json({ message: "Data Added Successfully" })

    } catch (error) {

        console.log("Error", error);
        res.status(500).json({ message: error })

    }
}


export const login = async (req, res) => {

    try {

        const { useremail, userpassword } = req.body

        const checkEmail = await authModel.findOne({ useremail })

        if (!checkEmail) {
            res.status(404).json({ message: "Email Not Found" })
            return
        }

        const checkPassword = await bcrypt.compare(userpassword, checkEmail.userpassword)

        if (!checkPassword) {
            res.status(404).json({ message: "Wrong Password" })
            return
        }

        res.status(200).json({ message: "Success" })

    } catch (error) {

        console.log("Error", error);
        res.status(500).json({ message: error })


    }

}


export const getData = async (req, res) => {

    try {

        const getting = await authModel.find()
        res.status(200).json({ message: getting })

    } catch (error) {

        console.log("Error", error);
        res.status(500).json({ message: error })

    }

}

export const upadateData = async (req, res) => {

    try {

        const { userid } = req.params

        const { username, useremail, userpassword } = req.body ?? {}

        if (!username || !useremail || !userpassword) {
            return res.status(400).json({ message: "Please fill all fields" });
        }

        const hashedPassword = await bcrypt.hash(userpassword, 10)

        const upadetProcess = await authModel.findByIdAndUpdate(userid, { username, useremail, userpassword }, { returnDocument: "after", runValidators: true })

        if (!upadetProcess) {
            res.status(404).json({ message: "User Not Found" })
            return
        }


        res.status(200).json({ message: "Updated Successfully", data: { username: upadetProcess.username, useremail: upadetProcess.useremail } })


    } catch (error) {

        console.log("Error", error);
        res.status(500).json({ message: error })

    }

}

export const deleteData = async (req, res) => {

    try {

        const {userid} = req.params

        const deleteProcess = await authModel.findByIdAndDelete(userid)
        res.status(200).json({message:"Deleted Successfully"})

    } catch (error) {

        console.log("Error", error);
        res.status(500).json({ message: error })

    }

}


export default addData