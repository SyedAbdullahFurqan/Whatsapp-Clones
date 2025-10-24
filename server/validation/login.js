import { z} from "zod";

 const schemas= z.object({


email:z
.string( {error:"email is requirded"})

.trim()
.email({error:"email is invalid"})
.min(3,{message:"email must is be 3 character"})
.max(223,{message:"email must is be 232 character"}),

password:z
.string( {error:"password is requirded"})

.trim()

.min(6,{message:"password must is at least  6 character"})
.max(233,{message:"password must is be 233 character"}),


})

export const login=schemas