export const verifyToken = async (req, res, next) => {

    try {

        const authHeaders = req.headers.authorization

        if (!authHeaders.startsWith("Bearer")) {

            res.status(410).json({ message: "Token Requires" })

            return

        }

        if (!authHeaders) {
            res.status(401).json({ msg: "Token Required" })
            return
        }

        const token = authHeaders.split(" ")[1]

        console.log(token);

        const decoded = jwt.verify(token, process.env.JWT_SECURE, { algorithm: ["HS256"] })

        console.log(decoded);

        req.myUserData = decoded

        next()



    } catch (error) {

        console.log(error);

        res.status(500).json({ msg: "Internal Server error" })

    }

}