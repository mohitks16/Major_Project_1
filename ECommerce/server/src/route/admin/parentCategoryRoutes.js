const express=require("express")
const parentCategoryRouter=express.Router()
const { addParentCategory, viewParentCategory, singleDelete, fetchParentData, EditParentData, updateStatus } = require("../../controller/admin/parentCategoryController")
const upload = require("../../middleware/multer")

parentCategoryRouter.post("/add",upload.single("parentCategoryImage"),addParentCategory)
parentCategoryRouter.get("/view" , viewParentCategory )
parentCategoryRouter.delete("/single-delete/:_id" , singleDelete)
parentCategoryRouter.get("/UpdateParent/fetch/:_id",fetchParentData)
parentCategoryRouter.put("/UpdateParent/edit/:_id",upload.none(),EditParentData)
parentCategoryRouter.put("/statusUpdate/:_id" , upload.none() ,updateStatus)


module.exports=parentCategoryRouter 
