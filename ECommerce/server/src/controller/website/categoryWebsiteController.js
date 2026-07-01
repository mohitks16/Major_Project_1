const { ParentCategoryModal } = require("../../modal/parentCategoryModal")


const viewCategoryWebsite = async(req,res)=>{
    
    try{

        let data = await ParentCategoryModal.find().select(" parentCategoryName parentCategoryImage order slug ")
        .populate({

            path:"childOne",
            select:"subCategoryImage subCategoryName slug -parentCategory",
            populate:{
                path:"childTwo",
                select:"subsubCategoryImage subsubCategoryName slug order "
            }
        }).sort({order:1})
        res.status(200).json({message:"category view successfully " ,data })
    }
    catch(error){
        res.error(error)
    }
}


module.exports=viewCategoryWebsite 