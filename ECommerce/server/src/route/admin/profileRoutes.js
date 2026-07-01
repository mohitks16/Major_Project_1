const express=require("express")
const app = express()
const profileRouter=express.Router()
const multer=require("multer")
const { loginAdmin, viewProfile } = require("../../controller/admin/profileController")
const authMiddleware = require("../../middleware/authMiddleware")
const upload = multer() 



profileRouter.post("/login",upload.none(), loginAdmin)
profileRouter.get("/view-profile", authMiddleware,viewProfile)







module.exports=profileRouter

