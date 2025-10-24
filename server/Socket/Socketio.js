import {Server, Socket} from "socket.io"
import { Message } from "../models/Notes.js";



let io=null;
let onlineUser=new Map()

export const setupSocket = (server) => {
  io = new Server(server, {
    cors: {
        origin:"http://localhost:5174",
methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "HEAD"],

    },
  })
  
  
 io.on("connection", (socket) => {
    console.log("🟢 User connected:", socket.id);

    // when user logs in
//     socket.on("userOnline", (userId) => {
//       onlineUser.set(userId, socket.id);
//       console.log("✅ User online:", userId);

//  io.emit("onlineUsers", Array.from(onlineUser.keys()));

// socket.on("joinRoom", ({ userId, receiverId }) => {
//     // Create a unique room for both users
//     const roomId = [userId, receiverId].sort().join("_"); // same for both sides
//     socket.join(roomId);
//     console.log(`User ${userId} joined room ${roomId}`);
//   });


//   socket.on("sendMessage", async ({ senderId, receiverId, text }) => {
//     const roomId = [senderId, receiverId]
//    let chat = await Message.findOne({ users: { $all: [senderId, receiverId] } });

//     if (!chat) {
//       chat = await Message.create({
//         users: [senderId, receiverId],
//         messages: [],
//       });
//     }

//     const newMessage = {
//       sender: senderId,
//       text,
//       seen: false,
//       createdAt: new Date(),
//     };
//     io.to(roomId).emit("receiveMessage", { senderId, text });
//   });





//     });
//  socket.on("disconnect", () => {
//     for (let [uid, sid] of onlineUser.entries()) {
//       if (sid === socket.id) {
//         onlineUser.delete(uid);
//         console.log("🔴 User disconnected:", uid);

//         // 🔥 update all clients about who is online
//         io.emit("onlineUsers", Array.from(onlineUser.keys()));
//       }        
//     }})

 socket.on("userOnline", (userId) => {
      if (!onlineUser.has(userId)) {
        onlineUser.set(userId, []);
      }

      const sockets = onlineUser.get(userId);
      sockets.push(socket.id);
    onlineUser.set(userId, sockets);

      console.log("✅ User online:", userId);
      io.emit("onlineUsers", Array.from(onlineUser.keys()));
    });

    // ✅ join room for chat
    socket.on("joinRoom", ({ userId, receiverId }) => {
      const roomId = [userId, receiverId].sort().join("_");
      socket.join(roomId);
      console.log(`User ${userId} joined room ${roomId}`);
    });

    // ✅ handle message sending
    socket.on("sendMessage", async ({ senderId, receiverId, text }) => {
      const roomId = [senderId, receiverId].sort().join("_");

      let chat = await Message.findOne({ users: { $all: [senderId, receiverId] } });
      if (!chat) {
        chat = await Message.create({
          users: [senderId, receiverId],
          messages: [],
        });
      }

      const newMessage = {
        sender: senderId,
        text,
        seen: false,
        createdAt: new Date(),
      };

      chat.messages.push(newMessage);
   chat.save();

      io.to(roomId).emit("receiveMessage", newMessage);
    });
    socket.on("disconnect", () => {
      for (let [userId, sockets] of onlineUser.entries()) {
        const updated = sockets.filter((id) => id !== socket.id);
        if (updated.length === 0) {
          onlineUser.delete(userId);
          console.log("🔴 User disconnected:", userId);
        } else {
          onlineUser.set(userId, updated);
        }
      }})



})


  ;}






