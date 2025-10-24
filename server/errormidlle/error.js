    const errors=async (req,res,err,next)=>{
const status=err.status ||500
const message= err.message||"backend error"
const deatils=err.errorMessages || "error from backhend"


res.status(status).json({message,deatils})


    }

export    const errorMiddle=errors