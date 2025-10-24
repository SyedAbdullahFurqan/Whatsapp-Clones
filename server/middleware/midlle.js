



const validate=(schema) => async(req,res,next)=>{

try {
    const parseBody=await schema.parseAsync(req.body)

req.body=parseBody
next()
} catch (err) {
    const status=422

    const message="fill input value"
   const errorMessages = err.issues.map((issue) => issue.message);
    console.log(errorMessages)
    res.status(400).json({ errors: errorMessages ,message}); 

    const error={
        errorMessages,
        status,
        message
    }

    console.log(error)

    next(error)
}

}

export const validation=validate