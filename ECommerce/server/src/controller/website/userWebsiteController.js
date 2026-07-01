const bcrypt = require('bcrypt');
const { User } = require('../../modal/userModal');
var jwt = require('jsonwebtoken');


// const User = require('../../modal/userModal');
const userRegister = async (req, res) => {
    try {

        let bcryptPassword = await bcrypt.hash(req.body.password, 10)
        let isUser = await User.findOne({ email: req.body.email })
        // console.log(isUser)
        let data = new User({ email: req.body.email, password: bcryptPassword })

        if (isUser) {
            console.log("already exist ")
        } else {
            await data.save()
        }

        console.log(req.body)
        res.status(200).json({ message: "user Registered Successfully " })
    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "error occured while registering the user" })
    }
}

const loginUser = async (req, res) => {

    try {


        console.log(req.body)


        let isUser = await User.findOne({ email: req.body.email });
        // console.log(isUser)

        // console.log("Incoming email:", req.body.email);

        // email validation --

        if (!isUser) { 
            return res.status(200).json({ message: "Invalid Email" });
        }

        // password validation --

        const checkPassword = await bcrypt.compare(req.body.password, isUser.password)

        if (checkPassword == false) {
             return res.status(200).json({ message: "Invalid Password" });
        }


        let jwtToken = jwt.sign(
            { email: isUser.email },
            process.env.JWT_KEY,
            { expiresIn: "6h" }
        )

        // res.status(200).json({ message: " Login successfully ", token: jwtToken })
                res.status(200).json({ message: " Login successfully " , token: jwtToken , status:true })

    }
    catch (error) {

        console.error(error)
        res.status(500).json({ message: error.message })

    }
}




module.exports = { userRegister , loginUser } 