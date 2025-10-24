

const check= (check) => async(req,res,next)=>{

try {
    const parseBody=await check.parseAsync(req.body)

req.body=parseBody
next()
} catch (err) {
 const message="fill input value"
   const errorMessages = err.issues.map((issue) => issue.message);
    console.log(errorMessages)
    res.status(400).json({ errors: errorMessages ,message}); 

next(err)
}
}
export const compares=check