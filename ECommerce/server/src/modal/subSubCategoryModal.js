const mongoose = require('mongoose')
const subsubCategorySchema = new mongoose.Schema({
    subsubCategoryImage: {
        type: String,
        required: true

    },

    subCategory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "subCategory"
    },

    parentCategory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "parentCategory"
    },

    subsubCategoryName: {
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
    status: {
        type: Boolean,
        default: true
    }

}, {
    timestamps: true
})

const subsubCategoryModal = mongoose.model("subsubCategory", subsubCategorySchema)
module.exports = {
    subsubCategoryModal
}
