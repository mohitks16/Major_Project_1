
now our task id that we have to include more fields in our product model , so my product modal is like this -->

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
 
heres how we are currently adding new products --> 

const addProduct = async (req, res) => {
    try {

        // console.log("req:", req);
        console.log("Body:", req.body);
        console.log("File:", req.files);

        let obj = {
            productName: req.body.productName,
            subCategory: req.body.subCategory,
            material: req.body.material,
            productType: req.body.productType,
            topRated: req.body.topRated,
            stock: req.body.stock,
            parentCategory: req.body.parentCategory,
            subsubCategory: req.body.subsubCategory,
            color: req.body.color,
            bestSelling: req.body.bestSelling,
            upsell: req.body.upsell,
            actualPrice: req.body.actualPrice,
            slug: slugify(req.body.slug, { replacement: '-', lower: true, trim: true }),
            sellingPrice: req.body.sellingPrice,
            order: req.body.order,
            description: req.body.description,
            subCategory: req.body.subCategory,
            productImage: req.files.productImage?.[0]?.filename || null,
            backImage: req.files.backImage?.[0]?.filename || null,
            galleryImage: req.files.galleryImage?.map((v) => v.filename)

        }

        let data = new productModal(obj)
        await data.save()

        console.log(req.body)

        res.status(200).json({ message: " product added  successfully  ...."})

    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })
    }
}

and the new fields that we are adding are -->


1. EstimateDelivery : this is the estimated delivery time of the product in days that will be added by admin 

2. product rating (out of 5) : this is the rating of the product that will be calculated from reviews dynamically 
3. product stock : this is the stock of the product that will be added by admin

please take the context of the code and my requirement ,

 one more doubt that i have in mind before moving forward also clear this ,  is that should we use the product review field inside the product model or should we create a new model for product review and link it to the product model using refrence ? so these reviews can be displayed for their linked product on the website , and can be added by any user visitin that product , first you should clarify this , then will decide what task to do first .

example for product reviews : 
    for example -->

    "reviews": [
    {
      "rating": 3,
      "comment": "Would not recommend!",
      "date": "2025-04-30T09:41:02.053Z",
      "reviewerName": "Eleanor Collins",
      "reviewerEmail": "eleanor.collins@x.dummyjson.com"
    },
    {
      "rating": 4,
      "comment": "Very satisfied!",
      "date": "2025-04-30T09:41:02.053Z",
      "reviewerName": "Lucas Gordon",
      "reviewerEmail": "lucas.gordon@x.dummyjson.com"
    }] 




