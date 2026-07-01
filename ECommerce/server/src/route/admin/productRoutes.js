const express = require("express")
const productRouter = express.Router()


const upload = require("../../middleware/multer")
const { activeColor, activeMaterial, activeParentCategory, activeSubCategory, activeSubSubCategory, addProduct, viewProduct, singleDelete } = require("../../controller/admin/productController")

// productRouter.post("/add",upload.single("subsubCategoryImage"),addsubSubCategory)
productRouter.get("/active-color", activeColor)
productRouter.get("/active-material", activeMaterial)
productRouter.get("/active-parent", activeParentCategory)
productRouter.get("/active-sub/:_id", activeSubCategory)
productRouter.get("/active-sub-sub/:_id", activeSubSubCategory)
productRouter.delete("/single-delete/:_id", singleDelete)



productRouter.post("/add", upload.fields([
    { name: "productImage", maxCount: 1 },
    { name: "backImage", maxCount: 1 },
    { name: "galleryImage", maxCount: 10 }

]), addProduct)
productRouter.get("/viewProduct", viewProduct)

// productRouter.get("/active-sub-category/:_id",activeSubCategory )
// productRouter.get("/view" , viewsubsubCategory )



module.exports = productRouter 
