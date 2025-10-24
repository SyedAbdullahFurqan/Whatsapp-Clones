import { Message } from "../models/Notes.js"
import { Users } from "../models/User.js"

export const getAll =async(req,res)=>{

try {
 const users=   req.user._id


const allUser=     await Users.find({_id:{$ne:users}}).select("-password")



return res.json({users:allUser})

} catch (error) {
    return  res.status(500).json({ msg: 'Internal error', error: error.message });
}
}

export const select =async(req,res)=>{

try {
   const users=   req.user._id
  const { id } = req.params;

  

//    const reciver=       await Message.find({ $or: [
//         { userId: users, ReciverId: id },
//         { userId: id, ReciverId: users }
//       ]
// })
// const msg=  await Message.updateMany({userId:ids,ReciverId:ids},{Seen:true})


   const allText=       await Message.find({users:[users,id]})
   const reciver=       await Users.findById(id)
return res.json({selectUser:allText,userID:reciver})

} catch (error) {
return  res.status(500).json({ msg: 'Internal error', error: error.message });
}
}


/// send message whhich i write infronthend to backhhhend
export const sendMessage = async(req,res)=>{

try {
   const users=   req.user._id
 const {nama,img}=req.body
 
  // return res.json({  Messages:req.body,userId:users,ReciverId:id,Seen:false})

   // const Send=       await Message.create({  Messages:message,userId:users,ReciverId:id,Seen:false})
// const msg=  await Message.updateMany({userId:ids,ReciverId:ids},{Seen:true})

// this logic for chatgpt but i did some changes and it is work well

  // if (!message) return res.status(400).json({ msg: "Message is required" });

    // find existing chat
    // let chat = await Message.findOne({
    //  users: { $all: [users,id] }
    // });

// const update=  await  Message.findOneAndUpdate({_id:chat}, {messages:[{sender:users,text:message,seen:false}]})
// return res.json({getMessage:update})

// this is i get from chat gpt and it is working well 
//  let chat = await Message.findOne({
//      users: { $all: [users,id] }
//     });
    
    // if not found, create new chat

        let updates = await Users.findByIdAndUpdate(users,{name:nama,profile:img});
    if (!updates) {
 return  res.json({msg:"invalid data"})
    }

    // add message to messages array
    // chat.messages.push({
    //   sender: users,
    //   text:message,
    //   seen: false
    // });



   return res.json({profileUpdate:updates,success:true})

  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal server error", error: error.message });
  }
};





// thhis is get all message of seclect user
export const allMessage =async(req,res)=>{

try {
   const users=   req.user._id
  const { id } = req.params;

  

const reciver = await Message.findOne({ users: {$all:[users,id]}});


return res.json({getMessage:reciver})
// return res.json({selectUser:id,userID:users,texts:reciver})
const msg=  await Message.updateMany({userId:ids,ReciverId:ids},{Seen:true})


  //  const reciver=       await Users.findById(id)


} catch (error) {
return  res.status(500).json({ msg: 'Internal error', error: error.message });
}
}