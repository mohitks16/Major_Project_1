const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({

    productImage: {
        type: String,
        required: true
    },
    backImage: {
        type: String,
        required: true
    },

    galleryImage: [{
        type: String,
        required: true
    }],
    productName: {
        type: String,
        required: true
    },
    parentCategory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "parentCategory"
    },
    subCategory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "subCategory"
    },
    subsubCategory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "subsubCategory"
    },
    material: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Material"
    },
    color: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Colors"
    },
    productType: {
        type: String,
        enum: ['Featured', 'New Arrivals', 'Onsale'],
        required: true
    },
    bestSelling: {
        type: Boolean,
        required: true
    },

    topRated: {
        type: Boolean,
        required: true
    },

    upsell: {
        type: Boolean,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    actualPrice: {
        type: Number,
        required: true
    },

    sellingPrice: {
        type: Number,
        required: true,
        min: [0, "sellingPrice must be positive "]

    },

    stock: {
        type: Number,
        required: true,
        min: [0, "Stocks must be positive "]
    },

    slug: {
        type: String,
        required: true,
        // unique: true
    },


    order: {
        type: Number,
        required: true
    },

    status: [{
        type: Boolean,
        default: true
    }]



}, {
    timestamps: true
})

const productModal = mongoose.model("product", productSchema)
module.exports = {
    productModal
}
