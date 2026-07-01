const express=require("express")
const subCategoryRouter=express.Router()
const { addsubCategory, activeParentCategory, viewsubCategory, fetchSubCategory, editSubcategory, singleDelete} = require("../../controller/admin/subCategoryController")

const upload = require("../../middleware/multer")
const { subCategoryModal } = require("../../modal/subCategoryModal")



subCategoryRouter.post("/add",upload.single("subCategoryImage"),addsubCategory)
subCategoryRouter.get("/active-parent-category",activeParentCategory )
subCategoryRouter.get("/view" , viewsubCategory )
subCategoryRouter.get("/UpdateSub/fetch/:_id",fetchSubCategory)
subCategoryRouter.put("/UpdateSub/edit/:_id",upload.none(),editSubcategory)
subCategoryRouter.delete("/single-delete-subCategory/:_id",singleDelete )



module.exports=subCategoryRouter 
