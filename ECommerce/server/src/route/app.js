const express = require("express")
const materialRouter = require("./admin/materialRoutes")
const colorRouter = require("./admin/colorRoutes")
const parentCategoryRouter = require("./admin/parentCategoryRoutes")
const subCategoryRouter = require("./admin/subCategoryRoutes")
const subsubCategoryRouter = require("./admin/subsubCategoryRoutes ")
const productRouter = require("./admin/productRoutes")
const profileRouter = require("./admin/profileRoutes")
const colorWebsiteRouter = require("./website/colorWebsiteRoutes")
const categoryWebsiteRouter = require("./website/categoryWebsiteRoutes")
const productWebsiteRouter = require("./website/productWebsiteRoutes")
const userWebsiteRouter = require("./website/userWebsiteRouter")
const { cartRouter } = require("./website/cartWebsiteRoutes")
const app = express()
const adminRouter=express.Router()
const websiteRouter=express.Router()



adminRouter.use("/material",materialRouter)
adminRouter.use("/color" ,colorRouter )
adminRouter.use("/parentCategory" , parentCategoryRouter )
adminRouter.use("/subCategory" , subCategoryRouter)
adminRouter.use("/subsubCategory" , subsubCategoryRouter)
adminRouter.use("/product" , productRouter)
adminRouter.use( profileRouter)


// for website 

// /api/color/viewWebsiteColour

websiteRouter.use("/color" , colorWebsiteRouter)
websiteRouter.use("/viewCategory" , categoryWebsiteRouter )
websiteRouter.use("/viewProduct" , productWebsiteRouter)
websiteRouter.use("/user" , userWebsiteRouter)
websiteRouter.use("/cart" ,cartRouter )




module.exports={
    adminRouter, 
    websiteRouter
}

