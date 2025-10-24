import React from 'react'
import { useAuth } from './content/Auth.jsx'
import { IoSettingsOutline } from "react-icons/io5";
import {io} from "socket.io-client"
import { useEffect } from 'react';
import { useState } from 'react';
import { IoChatboxEllipses } from "react-icons/io5";
const socket = io("http://localhost:3000");

const Profile = ({set}) => {
 const [OnlineUsers, setOnlineUsers] = useState([])

 
  const {Res}=useAuth()


  console.log(Res)



const loginUser=Res?.msg?._id

console.log(OnlineUsers)

useEffect(() => {
  socket.on("connect", () => {
    console.log("✅ Connected to socket server", socket.id);
  });

socket.emit("userOnline", loginUser);

 socket.on("onlineUsers", (userss) => {
      console.log("🟢 Online users:", userss);
      setOnlineUsers(userss);
    });

}, [loginUser]);


function edit(params) {
  set(true)
}
  return (
    < >





      <div className=' flex flex-col items-center  justify-end h-screen  ' >


        <div className='' onClick={edit}>

          
        <h1 className={`my-4 ms-1 text-3xl cursor-pointer  `} ><IoSettingsOutline /></h1>
  {Res?.msg?.profile && (
  <img src={Res.msg.profile} alt="Profile" className='w-10 mb-2 rounded-3xl cursor-pointer  ' />
)}
    </div> 
{OnlineUsers.includes(loginUser) ? (
  <p>Online 🟢</p>
) : (
  <p>Offline 🔴</p>
)}
   {/* {OnlineUsers[1]  ?<p>online 🟢</p> :<p>offline🔴</p>} */}
     </div>
    </>
  )
}

export default Profile
