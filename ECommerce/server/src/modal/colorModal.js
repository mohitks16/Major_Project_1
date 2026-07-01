const mongoose = require('mongoose');
const colorSchema = new mongoose.Schema({
    colorName:{
        type:String,
        required:true 
    },

    colorCode:{
        type:String,
        required:true
    },
    order:{
        type:Number,
        required:true
    },
    status:{
        type:Boolean,
        default:true
    }
 }, 
 {
    timestamps:true
 }
)
const Color = mongoose.model("Colors",colorSchema)
module.exports= {
    Color
}

