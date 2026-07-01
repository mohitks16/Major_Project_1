const { Color } = require("../../modal/colorModal")
const { MaterialModal } = require("../../modal/materialModal")

const viewColorWebsite=async(req,res)=>{
    try{
        data= await Color.find({status:true}).select("colorName colorCode order")
        res.status(200).json({message:"coloured view succeddfully" , data})
    }
    catch(error){
        console.error(error)
        res.status(500).json({message:"internal server error"})        
    }
}

const viewMaterialWebsite=async(req,res)=>{
    try{
        data= await MaterialModal.find({status:true})
        res.status(200).json({message:"Material view successfully" , data})
    }
    catch(error){
        console.error(error)
        res.status(500).json({message:"internal server error"})
    }
}



// module.exports =  viewColorWebsite

module.exports = {
    viewColorWebsite , 
    viewMaterialWebsite
}