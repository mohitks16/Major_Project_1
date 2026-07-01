const express = require("express")
var jwt = require('jsonwebtoken');
const app = express()
require("dotenv").config()
const db = require("./src/db/db_config")
const { adminRouter, websiteRouter } = require("./src/route/app")
const cors = require("cors")
const path = require("path")
const { registerAdmin } = require("./src/controller/admin/profileController")


registerAdmin()

db()
app.use(cors())
app.use(express.json())



app.use("/uploads" , express.static(path.join(__dirname, "uploads")))

app.use("/admin",adminRouter)
app.use("/api",websiteRouter)


app.listen(process.env.PORT,()=>{
    console.log(`server runs on ${process.env.PORT}`)
})








