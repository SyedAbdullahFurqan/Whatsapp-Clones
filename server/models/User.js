
import mongoose from "mongoose"
import bcrypte from  'bcrypt'
import jwt from 'jsonwebtoken'
const UserSchema= new mongoose.Schema({

    /*
name:String,
email:String,
password:String
*/
// code with hhary

    name:{
        type:String,
        required:true,
        default:"furqan"
    },
   email:{
        type:String,
        required:true
        
    },
   password:{
        type:String,
        required:true
    },

  profile:{
        type:String,
        required:true
    },



})
// this is hash bcrptr 2nd method 

UserSchema.pre("save", async function(next) {
    console.log("pre method",this)


    const users=this
 if (!users.isModified("password")) {
    next()
 }

try {
    const salt= await bcrypte.genSalt(10)
const hased= await bcrypte.hash(users.password,salt)
users.password=hased
} catch (error) {
    next(error)
}

})

// this jwt token generate and jwt is used for authentication or authorization
// authentication means veritfy user and if it is then it allow user to perform or enter
// authoration means acceses the user to enter or perform its task

UserSchema.methods.generateToken  =async function () {
    try {
       return jwt.sign({
userid:this._id.toString(),

email:this.email

        },
    "this my courese",
    {
        expiresIn:"30days",
    }
    )
    } catch (error) {
        console.log(error)
    }
}
export const Users=mongoose.model('Users',UserSchema)