const express=require("express")
const subsubCategoryRouter=express.Router()
const { addsubSubCategory, activeParentCategory, viewsubsubCategory, activeSubCategory, singleDelete, fetchSubSubCategory, editSubSubcategory} = require("../../controller/admin/subSubCategoryController")

const upload = require("../../middleware/multer")



subsubCategoryRouter.post("/add",upload.single("subsubCategoryImage"),addsubSubCategory)
subsubCategoryRouter.get("/active-parent-category",activeParentCategory )
subsubCategoryRouter.get("/UpdateSubSub/fetch/:_id",fetchSubSubCategory)
subsubCategoryRouter.put("/UpdateSubSub/edit/:_id",upload.none(),editSubSubcategory)

subsubCategoryRouter.get("/active-sub-category/:_id",activeSubCategory )
subsubCategoryRouter.get("/active-sub-sub-category/:_id",activeSubCategory )
subsubCategoryRouter.get("/view" , viewsubsubCategory )
subsubCategoryRouter.delete("/single-delete-subsub/:_id",singleDelete )

module.exports=subsubCategoryRouter 
