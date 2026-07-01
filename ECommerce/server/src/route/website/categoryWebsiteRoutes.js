const express = require('express')
const viewCategoryWebsite = require('../../controller/website/categoryWebsiteController')
const app = express()
const categoryWebsiteRouter = express.Router()

categoryWebsiteRouter.get("/view-Website-Category" , viewCategoryWebsite)



module.exports = categoryWebsiteRouter