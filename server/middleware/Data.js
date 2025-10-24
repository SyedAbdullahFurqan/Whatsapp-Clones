import jwt from "jsonwebtoken"
import { Users } from "../models/User.js"




const data= async (req,res, next)=>{
 const token= req.header("Authorization")


if (!token) {
    res.status(401).json({msg:"unauthotziatiom"})
}

const trim=token.replace("Bearer"," ").trim()



 try {
  
const verify=jwt.verify(trim,"this my courese")



//const verifyEmail= await User.findOne({emails:verify.email})
const userData = await Users.findOne({ email: verify.email })

   


req.user=userData
req.tokens=token
    next()
    }

 catch (error) {

res.status(500).json({msg:error+"error"})
    console.log(error)
 }   
}


export const con=data