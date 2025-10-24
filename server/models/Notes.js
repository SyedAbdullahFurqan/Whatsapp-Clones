


import mongoose from "mongoose"


const notes= new mongoose.Schema({
users: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  messages: [
    {
      sender: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      text: String,
      seen: { type: Boolean, default: false },
      createdAt: { type: Date, default: Date.now }
    }
  ]



})

export const Message=mongoose.model("Notes",notes)