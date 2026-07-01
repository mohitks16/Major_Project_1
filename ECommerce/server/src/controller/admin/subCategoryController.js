const { default: slugify } = require("slugify");
const { ParentCategoryModal } = require("../../modal/parentCategoryModal");
const { subCategoryModal } = require("../../modal/subCategoryModal");
const filepath = "http://localhost:5200/uploads/"


const addsubCategory = async (req, res) => {
    try {
        console.log("Body:", req.body);
        console.log("File:", req.file); // <-- Multer puts uploaded file here

        let obj = {
            subCategoryName: req.body.subCategoryName,
            parentCategory: req.body.parentCategory,
            order: req.body.order,
            slug: slugify(req.body.slug, { replacement: '-', lower: true, trim: true }),
            subCategoryImage: req.file.filename,
        }


        let data = await subCategoryModal(obj)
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



const viewsubCategory = async (req, res) => {

    try {
        
        let data = await subCategoryModal.find().populate("parentCategory")
        res.status(200).json({ message: "material view properly ....", data , filepath })
    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })

    }
}


const fetchSubCategory = async(req,res)=>{
    try{
        let data = await subCategoryModal.findById(req.params)
        res.status(200).json({message:"sub category fetched successfully " , data })
    }
    catch(error){
        console.error(error)
        res.status(500).json({message:"error occured while fetching .... "})
    }
}

const editSubcategory = async(req,res)=>{
    try{
        console.log(req.params)
        await subCategoryModal.findByIdAndUpdate(req.params , {$set:req.body})
        res.status(200).json({message:"sub category edited "})
    }

    catch(error){
        console.error(error)
        res.status(500).json({message:"error occured while updating"})
    }
}


const singleDelete = async(req,res)=>{
    try{
        await subCategoryModal.findByIdAndDelete(req.params)
        // console.log(req.params)
        res.status(200).json({message:"deleted the data successfully "})
    }
    catch(error){
        console.error(error)
        res.status(500).json({message:"error occured while deleting the entry "})
    }
}

module.exports = {
    addsubCategory,
    activeParentCategory,
    viewsubCategory,
    fetchSubCategory,
    editSubcategory,
    singleDelete
}