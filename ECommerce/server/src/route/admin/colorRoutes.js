const express=require("express")
const app = express()
const { addColor, viewColor ,singleDelete, multipleDelete, fetchColorData, EditColorData, updateStatus } = require("../../controller/admin/colorController")
const colorRouter=express.Router()
const multer=require("multer")
const upload = multer() 


colorRouter.post("/add",upload.none(),addColor)
colorRouter.get("/view" , viewColor )
colorRouter.delete("/single-delete/:_id" , singleDelete )
colorRouter.post("/multiple-delete",upload.none(),  multipleDelete )
colorRouter.get("/UpdateColor/fetch/:_id",fetchColorData)
colorRouter.put("/UpdateColor/Edit/:_id",upload.none(),EditColorData)
colorRouter.put("/statusUpdate/:_id" , upload.none() ,updateStatus)





module.exports=colorRouter

