const { MaterialModal } = require("../../modal/materialModal")

const addMaterial = async (req, res) => {

    try {
        console.log(req.body)
        let data = await MaterialModal(req.body)
        await data.save()
        res.status(200).json({ message: "material add properly ....", data })
    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })
    }
}


const viewMaterial = async (req, res) => {
    try {
        let searchValue=req.query.search
        console.log(searchValue)
        console.log(typeof(searchValue))  
        
        let filterObj={}

        if(searchValue){
            if(isNaN(searchValue)){
                filterObj.materialName={$regex:searchValue , $options:"i"}
            }
        }

        let data = await MaterialModal.find(filterObj)
        res.status(200).json({ message: "material view properly ....", data })

    }
    catch (error) {
        
        console.error(error)
        res.status(500).json({ message: "internal server error " })

    }
}

const updateStatus = async (req, res) => {
    try {

        let currentStatus=await MaterialModal.findById(req.params)
        let oldStatus=!(currentStatus.status)
        
        console.log(oldStatus)
        await MaterialModal.findByIdAndUpdate(req.params , {$set:{status:oldStatus}})
        
        res.status(200).json({ message: "material status updated properly ...." } )

    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })

    }
}

const singleDelete = async (req,res) => {

    try {
        
        await MaterialModal.findByIdAndDelete(req.params)
        res.status(200).json({ message: "deleted successfully ...." })

    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })
    }
}

const multipleDelete = async (req,res) => {

    try {
        console.log(req.body)        
        await MaterialModal.deleteMany({_id:req.body})
        res.status(200).json({ message: "deleted successfully ...." })

    }
    catch (error) {

        console.error(error)
        res.status(500).json({ message: "internal server error " })

    }

}

    const fetchData = async(req,res)=>{
        try{
            console.log(req.params)
            let data = await MaterialModal.findById(req.params)
            
            res.status(200).json({message:"Fetch Successfully" , data})
        }
        catch (error) {

        console.error(error)
        res.status(500).json({ message: "internal server error " })
    }

    }

    const EditMaterialData = async(req,res)=>{
        try{
            
            console.log(req.params)
            await MaterialModal.findByIdAndUpdate(req.params , {$set:req.body})

            res.status(200).json({message:"Fetch Successfully"})
        }
        catch (error) {
        console.error(error)
        res.status(500).json({ message: "internal server error " })
    }
    }
    

module.exports = {
    addMaterial,
    viewMaterial,
    singleDelete,
    multipleDelete,
    fetchData,
    EditMaterialData,
    updateStatus

    // updateStatus
}


