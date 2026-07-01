var jwt = require('jsonwebtoken');

const authMiddleware=(req,res,next)=>{

    try{

        let token = req.headers.auth.split(" ")[1]
        if(!token){
            return res.status(401).json({message:"Unauthorised"})
        }
        
        let decoded=jwt.verify(token,process.env.JWT_KEY)
        // console.log(decoded)

        req.user = decoded.email

        next()
 
    }

    catch(error){
        console.error(error)
        res.status(500).json({message:error.message})
    }
}



module.exports=authMiddleware