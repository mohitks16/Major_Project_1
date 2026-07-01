const express = require("express")
const { addToCart, viewCart } = require("../../controller/website/cartController")
const upload = require("../../middleware/multer")
const authMiddleware = require("../../middleware/authMiddleware")

const cartRouter = express.Router()

cartRouter.post("/add" , authMiddleware ,upload.none(),addToCart)
cartRouter.get("/view" , authMiddleware ,upload.none(),viewCart)


module.exports = {
    cartRouter
}