const express=require("express")
const app = express()
const { addMaterial, viewMaterial, singleDelete, multipleDelete, fetchData, EditMaterialData, updateStatus } = require("../../controller/admin/materialController")
const materialRouter=express.Router()
const multer=require("multer")
const upload = multer() 



materialRouter.post("/add",upload.none(),addMaterial)
materialRouter.get("/view",viewMaterial)
materialRouter.delete("/single-delete/:_id" , singleDelete)
materialRouter.post("/multiple-delete",upload.none(),  multipleDelete)
materialRouter.get("/UpdateMaterial/fetch/:_id",fetchData)
materialRouter.put("/UpdateMaterial/Edit/:_id",upload.none(),EditMaterialData)
materialRouter.put("/statusUpdate/:_id" , upload.none() ,updateStatus)

module.exports=materialRouter
