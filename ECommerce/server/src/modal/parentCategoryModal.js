const mongoose = require('mongoose')


const parentCategorySchema = new mongoose.Schema({

    parentCategoryImage:{
        type:String,
        required:true 
    },

    parentCategoryName:{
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
    },

    slug:{
        type:String,
        required:true,
        trim:true
    }
 }, {
    timestamps:true
 })

parentCategorySchema.virtual("childOne", {
    ref:"subCategory",
    localField:"_id",
    foreignField:"parentCategory"
})


parentCategorySchema.set("toJSON" , {virtuals: true})
parentCategorySchema.set("toObject" , {virtuals: true})



const ParentCategoryModal = mongoose.model("parentCategory",parentCategorySchema)
 module.exports= {
    ParentCategoryModal
}
