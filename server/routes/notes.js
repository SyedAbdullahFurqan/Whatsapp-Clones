import express from 'express'
import bcrypt, { hashSync } from "bcrypt";

import { storage } from '../config/Cluod.js';

import { errorMiddle } from '../errormidlle/error.js';
import { login } from '../validation/login.js';
import { compares } from '../middleware/check.js';
import {con} from "../middleware/Data.js"
import multer from 'multer';
import { Users } from '../models/User.js';
//import datas from "../api.json" assert { type: "json" };
 const route=express.Router()

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "./public/Uploads");
//   },
//   filename: function (req, file, cb) {
//     cb(null, Date.now() + "-" + file.originalname);
//   },
// });

// const upload = multer({ storage });




 // this is register logic in this register we take data  from body req   validation  validation(midlle),upload.single("imgfile"),     
route.route('/about').post(  async (req, res,next) => {

try { const { name, email, password ,imgfile} = req.body;
 // Cloudinary URL
  
    // if (!req.file) {
    //   return res.status(400).json({ msg: "Image not uploaded" });
    // }



// bcrypte is used for password hiding from user or secuurty purpose
//const salt=10s

//const hashed=await bcrypt.hash(password,salt)

const exist= await Users.findOne({email})
if (exist) {
    return res.status(400).json({msg:"alerdy have email"})
} 
 const users= await Users.create({
  name,
  email,
  password,
 profile:`${imgfile}`
})
res.status(200).json(
  {
  msg:"register",
 userid:users._id.toString()
})
 
} catch (error) {

   res.status(500).json({ msg: 'Internal error', error: error.message });
}
});




route.route('/login').post( compares(login),async (req, res) => {

// validation of login 
//compares(login),
  const {email,password}=req.body
  const allData = await Users.find({})


// bcrypte is used for password hiding from user or secuurty purpose
//const salt=10

//const hashed=await bcrypt.hash(password,salt)


const exist= await Users.findOne({email})

console.log(exist)
 const users= await bcrypt.compare(password,exist.password)
try {





 if (!exist) {
    return res.status(400).json({msg:"invalid email"})
} 


if (users) {
  res.status(200).json(
  {
  msg:"login succesful",
  admin:{names:exist.name,all:allData},
//admin:{name:exist.name,emails:exist.email},
    token:await exist.generateToken(),
  userid:exist._id.toString()
})
}else {
        return res.status(400).json({msg:"invalid password"})
  }

 

} catch (error) {
  res.status(500).json(error,"internal server error")
console.log(error)
}
 
});



/*
route.get("/apis", async (req, res, next) => {
  return res.status(200).json({ data: datas });
});
*/


route.route('/user').get(con,async (req, res) => {

try{
const resp= req.user
const tokeens=req.tokens
return res.status(200).json({msg:resp,Takens:tokeens})

} catch (error) {
  res.status(500).json(error,"internal server error")
console.log(error)
}
 
});








export const page= route; 
