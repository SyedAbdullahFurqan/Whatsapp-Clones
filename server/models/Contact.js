
import mongoose from "mongoose"


const Schmas= new mongoose.Schema({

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
   emails:{
        type:String,
        required:true
    },
   message:{
        type:String,
        required:true
    }
})

export const Scam=mongoose.model("contact",Schmas)