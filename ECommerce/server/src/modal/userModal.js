const mongoose = require("mongoose")
let userSchema = mongoose.Schema({
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true

    },
    gender:{
        type:Boolean,
        enum:["Mr","Mrs"]
    },
    contact:{ 
        type:Number, 
    },
    address:{
        type:String,
    },
    billingAddress:{
        billingName:String,
        billingEmail:String,
        billingNumber:Number,
        billingState:String,
        billingCountry:String,
        billingPincode:Number
    }
})


const User = mongoose.model("User" ,userSchema )

module.exports={
    User
}