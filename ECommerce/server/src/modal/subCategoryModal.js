const mongoose = require('mongoose')
const subCategorySchema = new mongoose.Schema({
    subCategoryImage: {
        type: String,
        required: true

    },

    parentCategory: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"parentCategory"
    }, 

    subCategoryName: {
        type: String,
        required: true
    },

    order: {
        type: Number,
        required: true
    },

    slug: {
        type: String,
        required: true,
        trim: true
    }, 
    status:{
        type:Boolean,
        default:true
    }

}, {
    timestamps: true
})

subCategorySchema.virtual("childTwo" , {
    ref:"subsubCategory",
    localField:"_id",
    foreignField:"subCategory"
})


subCategorySchema.set("toJSON" , {virtuals: true})
subCategorySchema.set("toObject" , {virtuals: true})


const subCategoryModal = mongoose.model("subCategory", subCategorySchema)
module.exports = {
    subCategoryModal
}
