const express = require("express")
const app = express()


const colorWebsiteRouter=express.Router()
const {viewColorWebsite , viewMaterialWebsite} = require("../../controller/website/colorWebsite")

colorWebsiteRouter.get("/viewWebsiteColour" , viewColorWebsite )
colorWebsiteRouter.get("/viewWebsiteMaterial" , viewMaterialWebsite )



module.exports=colorWebsiteRouter 
