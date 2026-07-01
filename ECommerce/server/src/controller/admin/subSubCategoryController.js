const { default: slugify } = require("slugify");
const { ParentCategoryModal } = require("../../modal/parentCategoryModal");
const { subCategoryModal } = require("../../modal/subCategoryModal");
const { subsubCategoryModal } = require("../../modal/subsubCategoryModal");
const filepath = "http://localhost:5200/uploads/"


const addsubSubCategory = async (req, res) => {

    try {
        // console.log("Body:", req.body);
        // console.log("File:", req.file); // <-- Multer puts uploaded file here

        let obj = {

            subsubCategoryName: req.body.subsubCategoryName,
            parentCategory: req.body.parentCategory,
            subCategory: req.body.subCategory,
            order: req.body.order,
            slug: slugify(req.body.slug, { replacement: '-', lower: true, trim: true }),
            subsubCategoryImage: req.file.filename,


        }

        let data = await subsubCategoryModal(obj)

        await data.save()

        res.status(200).json({ message: "sub category add properly ...." })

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

        res.status(200).json({ message: "active parent  category view successfully  ....", data })

    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })
    }

}



const activeSubCategory = async (req, res) => {

    try {

        console.log(req.params)
        let data = await subCategoryModal.find({ status: true, parentCategory: req.params }).select("subCategoryName")

        // here find works as a filter it used to send a filtered data for example status of the data should be true etc , select is used if we want to send only a specific key  

        res.status(200).json({ message: "active parent  category view successfully  ....", data })


    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })
    }

}



const viewsubsubCategory = async (req, res) => {

    try {

        let data = await subsubCategoryModal.find().populate("subCategory").populate("parentCategory")
        res.status(200).json({ message: "material view properly ....", data, filepath })

    }


    catch (error) {

        console.error(error)
        res.status(500).json({ message: "internal server error " })

    }
}

const singleDelete = async (req, res) => {

    try {
        // console.log(req.params)
        await subsubCategoryModal.findByIdAndDelete(req.params)
        res.status(200).json({message:"deleted successfully "})
    }
    catch (error) {
        console.error(error)
    }
    
}


const fetchSubSubCategory = async(req,res) =>{

    try{

        console.log(req.params)
         data =  await subsubCategoryModal.findById(req.params)
        
        res.status(200).json({message:"fetched sub sub successfully " , data})
    }
    catch(error){
        console.error(error)
    }
    console.log(req.params)

    // let data = await subsubCategoryModal.findBy Id(req.params)
}
const editSubSubcategory = async(req,res)=>{
    try{
        console.log(req.params)
        await subsubCategoryModal.findByIdAndUpdate(req.params , {$set:req.body})
        res.status(200).json({message:"sub sub category edited  successfully  "})
    }
    catch(error){
        console.error(error)
        res.status(500).json({message:"error occured while updating"})
    }
}

module.exports = {
    addsubSubCategory,
    activeParentCategory,
    activeSubCategory,
    viewsubsubCategory,
    singleDelete,
    fetchSubSubCategory,
    editSubSubcategory
}