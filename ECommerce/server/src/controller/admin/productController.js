const { default: slugify } = require("slugify")
const { Color } = require("../../modal/colorModal")
const { MaterialModal } = require("../../modal/materialModal")
const { ParentCategoryModal } = require("../../modal/parentCategoryModal")
const { subCategoryModal } = require("../../modal/subCategoryModal")
const { subsubCategoryModal } = require("../../modal/subsubCategoryModal")
const { productModal } = require("../../modal/productModal")

const activeColor = async (req, res) => {

    try {

        let data = await Color.find({ status: true })//.select("parentCategoryName")

        // here find works as a filter it used to send a filtered data for example status of the data should be true etc , select is used if we want to send only a specific key  

        res.status(200).json({ message: "active color view successfully  ....", data })

    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })
    }

}

const activeMaterial = async (req, res) => {

    try {
        let data = await MaterialModal.find({ status: true })//.select("parentCategoryName")
        // here find works as a filter it used to send a filtered data for example status of the data should be true etc , select is used if we want to send only a specific key  
        res.status(200).json({ message: "active Material view successfully  ....", data })
    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })
    }

}

const activeParentCategory = async (req, res) => {

    try {

        let data = await ParentCategoryModal.find({ status: true }).select("parentCategoryName")

        // here find works as a filter it used to send a filtered data for example status of the data should be true etc , select is used if we want to send only a specific key  

        res.status(200).json({ message: "active parent category view successfully  ....", data })

    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })
    }

}


const activeSubCategory = async (req, res) => {

    try {

        // console.log(req.params)
        let data = await subCategoryModal.find({ status: true, parentCategory: req.params }).select("subCategoryName")

        // here find works as a filter it used to send a filtered data for example status of the data should be true etc , select is used if we want to send only a specific key  

        res.status(200).json({ message: "active sub category view successfully  ....", data })



    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })
    }

}

const activeSubSubCategory = async (req, res) => {

    try {


        console.log(req.params)
        let data = await subsubCategoryModal.find({ status: true, subCategory: req.params }).select("subsubCategoryName")

        // here find works as a filter it used to send a filtered data for example status of the data should be true etc , select is used if we want to send only a specific key  

        res.status(200).json({ message: "active Sub Sub category view successfully  ....", data })


    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })
    }

}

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

const viewProduct = async (req, res) => {

    try {
        let data = await productModal.find().populate("color").populate("parentCategory").populate("material").populate("subCategory").populate("subsubCategory")
        res.status(200).json({ message: "product view properly ....", data})
    }

    catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })

    }
}

const singleDelete = async(req,res) => {
    try{

        // console.log(req.params)

        await productModal.findByIdAndDelete(req.params)
        res.status(200).json({message:"singledeleted successfully"})
    }
    catch(error){


        res.status(500).json({message: "an errro occured "})

    }
} 

module.exports = {
    activeColor,
    activeMaterial,
    activeParentCategory,
    activeSubCategory,
    activeSubSubCategory,
    addProduct,
    viewProduct,
    singleDelete

}