const { ParentCategoryModal } = require("../../modal/parentCategoryModal")
var slugify = require('slugify')

const filepath = "http://localhost:5200/uploads/"




const addParentCategory = async (req, res) => {

    try {
        console.log("Body:", req.body);
        console.log("File:", req.file); // <-- Multer puts uploaded file here
        
        let obj={
            parentCategoryName:req.body.parentCategoryName,
            order:req.body.order,
            slug:slugify(req.body.slug ,{ replacement: '-',lower: true,trim: true} ),
            parentCategoryImage:req.file.filename,
        }
        let data=await ParentCategoryModal(obj)
        await data.save()

        
        // let obj = {
        //     parentCategoryName
        // }


        res.status(200).json({ message: "parent category add properly ....", data })

    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })
    }
}


const viewParentCategory = async (req, res) => {

    try {
        let data = await ParentCategoryModal.find()
        res.status(200).json({ message: "material view properly ....", data , filepath })
    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })

    }
}

const singleDelete = async (req,res) => {

    try {
        await ParentCategoryModal.findByIdAndDelete(req.params)
        res.status(200).json({ message: "deleted successfully ...." })
    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })
    }
}


const fetchParentData = async (req, res) => {
    try {
        let data = await ParentCategoryModal.findById(req.params)
        res.status(200).json({ message: "Fetch Successfully", data })
    }
    catch {

        console.log(error)
        res.status(500).json({ message: "internal server error " })
    }
}



const EditParentData = async(req,res)=>{
    try{
        console.log(req.params)
         await ParentCategoryModal.findByIdAndUpdate(req.params , {$set:req.body})
        res.status(200).json({message:" parent data  edited successfully " })
    }
    catch(error){
        console.error(error) ; 
        res.status(500).json({message:"cant edit the data"})
    }
}

const updateStatus = async (req, res) => {
    try {

        let currentStatus=await ParentCategoryModal.findById(req.params)
        let oldStatus=!(currentStatus.status)
        
        console.log(oldStatus)
        await ParentCategoryModal.findByIdAndUpdate(req.params , {$set:{status:oldStatus}})
        
        res.status(200).json({ message: "material status updated properly ...." } )

    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })

    }
}

module.exports = {
    addParentCategory,
    viewParentCategory ,
    singleDelete,
    fetchParentData,
    EditParentData,
    updateStatus
}

