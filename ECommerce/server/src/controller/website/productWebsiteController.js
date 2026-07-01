const { productModal } = require("../../modal/productModal")

const filepath = "http://localhost:5200/uploads/" ; 
const viewProductWebsite = async (req, res) => {
    try {

        let { productSlug } = req.params;
        // console.log(productSlug)
        // let data = await productModal.find({ slug: productSlug }) --> 

        let data = await productModal.find({ slug: productSlug })
        .populate({
            path:"color",
            select:"colorName colorCode order"
        })
        .populate({
            path:"parentCategory",
            select:"parentCategoryName parentCategoryImage order"
        })
        .populate({
            path:"subCategory",
            select:"subCategoryName subCategoryImage order"
        })
        .populate({
            path:"subsubCategory",
            select:"subsubCategoryName subsubCategoryImage order"
        })
        .populate({
            path:"material",
            // select:"subsubCategoryName subsubCategoryImage order"
        })
        res.status(200).json({ message: "Product view successfully ", data ,filepath})
    }
    catch (error) {
        res.error(error)
    }
}

const categoryProductWebsite = async (req , res ) => {
    try{
        const { categoryslug } = req.params;

        // console.log(categoryslug) ; 

        const products = await productModal.find() // products is an array of all the products element 
        .populate("parentCategory" , "slug")

        .populate("subCategory" , "slug")

        .populate("subsubCategory", "slug")  

         // filter will return a array which is filtered that is , product contains all the elements but we want only those product whose slug matched , so filter checks the condition and returns a filtered array that contains all those elemennts which satisfy those condition 

        const data = products.filter( 
            (p) =>
                 
                p.parentCategory?.slug === categoryslug ||
                p.subCategory?.slug === categoryslug ||
                p.subsubCategory?.slug === categoryslug


        );

        res.status(200).json({ message: "Fetched the products of a specific category " , data , filepath})

    }
    catch(error){
        res.error(error)
    }
}

const viewAllProductWebsite = async (req, res) => {
    try {
        let data = await productModal.find()
        res.status(200).json({ message: "Fetched all the products " , data , filepath}).populate({
            path:"color",
            select:"colorName colorCode order"
        })
        .populate({
            path:"parentCategory",
            select:"parentCategoryName parentCategoryImage order"
        })
        .populate({
            path:"subCategory",
            select:"subCategoryName subCategoryImage order"
        })
        .populate({
            path:"subsubCategory",
            select:"subsubCategoryName subsubCategoryImage order"
        })
    }
    catch(error){
        res.error(error)
    }
}


module.exports = {
    viewProductWebsite , 
    categoryProductWebsite , 
    viewAllProductWebsite
}


