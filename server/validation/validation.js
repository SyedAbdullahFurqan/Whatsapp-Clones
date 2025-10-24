import { z} from "zod";

 const schema= z.object({

name: z
.string( {error:"name is requirded"})

.trim()
.min(3,{message:"name must is be 3 character"})
.max(223,{message:"name must is be 232 character"}),

email:z
.string( {error:"email is requirded"})

.trim()
.min(3,{message:"email must is be 3 character"})
.max(223,{message:"name must is be 232 character"}),

password:z
.string( {error:"password is requirded"})

.trim()
.min(3,{message:"password must is be 3 character"})
.max(33,{message:"name must is be 33 character"}),

profile:z
.string( {error:"img is requirded"})


})


export const midlle=schema