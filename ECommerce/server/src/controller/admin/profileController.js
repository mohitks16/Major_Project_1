const { profileModal } = require("../../modal/profileModal")
const bcrypt = require('bcrypt');
var jwt = require('jsonwebtoken');

const registerAdmin = async (req, res) => {
    //  this registerAdmin gets called evrytime upon refreshing this directory

    try {

        // an object created ith all fields containing all Dot env variables 

        let obj = {


            name: process.env.ADMIN_NAME,
            email: process.env.ADMIN_EMAIL,
            profileImage: process.env.ADMIN_IMAGE,
            password: await bcrypt.hash(process.env.ADMIN_PASSWORD, 10),
            phone: process.env.ADMIN_PHONE
        }



        //  isAdmin saves a boolean telling whether the modal have a email or not 

        let isAdmin = await profileModal.findOne({ email: process.env.ADMIN_EMAIL })

        // let showAdmin = await profileModal.find()
        // console.log(showAdmin)

        //  if the modal have the email it consoles  "admin already exists "


        if (isAdmin) {
            // console.log("admin already exists ")
            return
        }

        //  console.log(obj)

        let data = await profileModal.create(obj)
        console.log("registerd ..........")

    }
    catch (error) {
        console.error(error)
        // res.status(500).json({ message: "internal server error " })
    }

}


const loginAdmin = async (req, res) => {

    try {

        let isAdmin = await profileModal.findOne({ email: req.body.email });


        if (!isAdmin) { 
            return res.status(401).json({ message: "Invalid Email" });
        }


        const checkPassword = await bcrypt.compare(req.body.password, isAdmin.password)

        if (checkPassword == false) {
             return res.status(401).json({ message: "Invalid Password" });
        }


        let jwtToken = jwt.sign(
            { email: isAdmin.email },
            process.env.JWT_KEY,
            { expiresIn: "6h" }
        )



        res.status(200).json({ message: " Login successfully ", token: jwtToken })
    }
    catch (error) {

        console.error(error)
        res.status(500).json({ message: error.message })

    }
}

const viewProfile = async (req, res) => {
    try {

        // console.log(req.user)
        let data = await profileModal.findOne({email:req.user})
        // console.log(data)
        res.status(200).json({ message: "profile view successfully" , data })
    }

    catch (error) {

        console.error(error)
        res.status(500).json({ message: error.message })

    }

}


module.exports = {
    registerAdmin,
    loginAdmin,
    viewProfile
}
