import React, { useEffect, useRef, useState } from 'react'

import { useParams } from 'react-router'
import { LuSticker } from "react-icons/lu";
import { IoIosAddCircle } from "react-icons/io";
import { IoSettingsOutline } from "react-icons/io5"
import { useAuth } from './content/Auth.jsx'
import Getting from './Getting.jsx';
import {io} from "socket.io-client"

const socket = io("http://localhost:3000");


const Private =  () => {
const {singleUser,sendMessage,Reciver,allMessage,Gett,Res} = useAuth()


const [chat, setChat] = useState("");

// const sendingMessage=Reciver?.getMessage?.messages

const getallMessages=singleUser.selectUser
const {id} = useParams()
 const Separe=Reciver?.getMessage?.messages
const [Safi, setSafi] = useState(null);
const [Messages, setMessages] = useState([]);
const [OnlineUsers, setOnlineUsers] = useState([])
const messagesEndRef = useRef(null);
  console.log(Res)
const loginUser=Res?.msg?._id
const nameLogin=Res?.msg?.name

console.log(getallMessages)/// it show message i send 

console.log(OnlineUsers)

 console.log(Reciver)// bad sending doublem message


 console.log(Messages)

console.log(Gett)// good  it send all message correct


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


 useEffect(() => {
    if (id) {
      socket.emit("joinRoom", { userId: loginUser, receiverId:id });
    }
  }, [loginUser,id]);



 useEffect(() => {
    socket.on("receiveMessage", (datas) => {
    setMessages((prev) => {
      const alreadyExists = prev.some(
        (msg) => msg._id === datas._id || (msg.text === datas.text && msg.sender === datas.sender)
      );
      return alreadyExists ? prev : [...prev, datas];
    });
    });

    return () => socket.off("receiveMessage");
  }, []);

//  useEffect(() => {
//  setSafi( [...Messages , ...Gett?.getMessage?.messages])
//  }, [chat]);


useEffect(() => {
  if (id) allMessage(id);
}, [id]);


function messagessSend(e) {
  e.preventDefault()
// sendMessage(chat,id)
  // const messageData = {
  //   senderId: loginUser,
  //   receiverId: id,
  //   text: chat, // ✅ must match backend
  // };

  // socket.emit("sendMessage", messageData);
  // setMessages((prev) => [...prev, messageData])
   socket.emit("sendMessage",  {senderId: loginUser,receiverId: id,text:chat });

    

  setChat(" ")
  console.log(chat)
}
const solved = [
  ...(Gett?.getMessage?.messages || []),
  ...(Messages || []),
];


   console.log(Messages)


console.log(solved)

// useEffect(() => {
   
//     socket.emit("sendMessage",  {senderId: loginUser,receiverId: id,text:chat });

//      setMessages((prev) => [...prev, data]);

// }, [chat]);





useEffect(() => {
  messagesEndRef.current?.scrollIntoView(         {top:-0, behavior: "smooth" });
}, [Messages])



  return (
    <div>
        <section className='relative w-full h-screen '>
<div className='bg-neutral-800'>
      <div className='grid grid-cols-2 w-50 mx-3 fixed '>
<img src={singleUser.userID?.profile} className='ms-6 w-14 rounded-3xl'  alt="" />

    <div>
    <h1>{singleUser.userID?.name}</h1>
   <span>       {OnlineUsers.includes(id)?(
  <p>Online 🟢</p>
) : (
  <p>Offline 🔴</p>
)}
{/* {OnlineUsers === true ? <p>online</p>:<p>offline</p>} */}

   </span>
</div>
      </div>
</div>

<section className='bg-neutral-900 w-full h-170'>
{/*  below this is socket io live chat it work but problem is coming that when i send message it see top not bottom

    i want to show it bottom

the reason why it is happeng beacuse in upadate time chat arrange it all chat but sedning timg it send so it show top

solution 

first i made send message route when i send message it go to db and send data and i  recive and show it

and second problem is that if message is zada then it overflow and messaed up how to solve it

solution

scoroll  y axis if message is more and infinite scroll when user scroll top of the screen more messsage comes
and slice map i want to show only minim 10


*/}




{/* 

{Reciver?.getMessage?.messages?.map((saads, index) => (
  <div key={index} className="flex">
    {saads.sender === loginUser ? (
      <p className="w-55 p-2 my-1 text-end rounded-2xl mb-2 mt-3 ml-auto mx-2 bg-green-600 text-black">
        {saads.text }
      </p>
    ) : (
      <p className="w-55 ms-3 mt-3 py-2 bg-neutral-500 text-white flex justify-center rounded-2xl">
        {saads.text }
      </p>
    )}
  </div>
))} */}


{/* 

{Reciver?.success === true ? (
  Reciver?.getMessage?.messages?.map((saads, index) => (
    <div key={index} className="flex">
      {saads.sender === loginUser ? (
        <p className="w-55 p-2 my-1 text-end rounded-2xl mb-2 mt-3 ml-auto mx-2 bg-green-600 text-black">
          {saads.text}
        </p>
      ) : (
        <p className="w-55 ms-3 mt-3 py-2 bg-neutral-500 text-white flex justify-center rounded-2xl">
          {saads.text}
        </p>
      )}
    </div>
  ))
) : (
  Gett?.getMessage?.messages?.slice(0, 11).map((review, index) => (
    <div key={index} className="flex">
      {review.sender === loginUser ? (
        <p className="w-55 p-2 my-1 text-end rounded-2xl mb-2 mt-3 ml-auto mx-2 bg-green-600 text-black">
          {review.text || chat}
        </p>
      ) : (
        <p className="w-55 ms-3 mt-3 py-2 bg-neutral-500 text-white flex justify-center rounded-2xl">
          {review.text || chat}
        </p>
      )}
    </div>
  ))
)} */}






{/* below is for chat socket io real time message sending and reivce*/}





      <div  ref={messagesEndRef}
    className="flex flex-col flex-grow  pb-20  overflow-y-auto p-3 scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-neutral-800"
 >
       {Messages && singleUser ? (
   Messages?.map((msg, index) => (
    <p
      key={index}
      className={` rounded-2xl ${
          msg.sender === loginUser
          ? "w-55 p-2 my-1 text-end rounded-2xl mb-2 mt-3 ml-auto  mx-7  bg-green-600 text-black   "
          : "w-55 ms-3  mt-2 py-2 bg-neutral-500 text-white flex justify-center rounded-2xl"
      }`}
    >
      {msg.text }
    </p>
  ))
) : (
  <p>Loading...</p>
)}
  <div ref={messagesEndRef} />
    </div>


{/* above is for chat socket io real time message sending and reivce*/}







{Gett?.getMessage?.messages?.map((review) => {return(
<div   ref={messagesEndRef} className='flex flex-col  pb-20 overflow-y-auto py-2 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-neutral-800'>

{    review.sender === loginUser ? <p className={`w-44 p-2 my-1 text-end rounded-2xl mb-2 mt-3 ml-auto  mx-7 bg-green-600 text-black    `}>{review.text || chat}</p> 




:
<p className={ " w-45 ms-3  mt-3 py-2 bg-neutral-500 text-white flex justify-center rounded-2xl"}>{review.text || chat}</p> 
}

</div>

)}




  )


} 

 
 














</section>







 <div className="flex justify-center fixed bottom-0  right-9 items-center w-[40%] sm:w-[50%] md:w-[45%]   lg:w-[54%]  bg-neutral-700 rounded-2xl">
  <div className=" mt-2 flex text-[12px] sm:text-[17px]   ">
 <form action="" onSubmit={messagessSend}>
    {/* <span className='text-3xl mx-2 mt-1 text-emerald-500'><LuSticker /></span> */}
    <input type="text"  className=" text-center  bg-neutral-600 w-36 sm:w-60 md:w-65 lg:w-100 rounded-3xl" placeholder='Type a Message' value={chat} onChange={(e)=> setChat(e.target.value)} />
    {/* <span className='ms-3 mt-1 text-3xl text-emerald-500'><IoIosAddCircle /></span> */}

<button type="submit" className=' text-3xl text-emerald-500 py-2 mb-2'   ><IoIosAddCircle  className='cursor-pointer'    /></button>
</form>
  </div>

    
</div>





</section>










{/* 
 { getallMessages?.map((review) => (
  review?.messages?.map((saads) => (
<p   className={`max-w-[60%] p-2 my-1 rounded-2xl ${
       Gett.getMessage.users[1] === loginUser
          ? "bg-green-200 flex justify-end rounded-br-none"
          : "bg-gray-200 flex justify-center rounded-bl-none"
      }`}>{saads.text || chat}</p>

  )      )

   
  ))

 } */}


{/* <p className={`max-w-[60%] relative p-2 my-1 rounded-2xl ${
       review.sender === loginUser
          ? "bg-green-600 text-black  flex  justify-end-safe rounded-br-none absolute left-0 "
          : "bg-black text-white flex justify-center rounded-bl-none"
      }`}>{review.text || chat}</p>

    */}



{/* {Gett === true ? (
  getallMessages?.map((review) => (
    <Getting key={review._id} daads={review.text} />
  ))
) : (
  reciving?.map((review) => (
    <Getting key={review._id} daads={review.text} />
  ))
)} 
   console.log(review.messages)

two map is  lagna to work and get my text
*/}
{/* {Reciver.success=== true ? ( { sendingMessage.map((review) => (
  review?.messages?.map((saads) => (
<p>{saads.text}</p>

  )      )

   
  ))

 }
) :(


 { getallMessages?.map((review) => (
  review?.messages?.map((saads) => (
<p>{saads.text}</p>

  )      )

   
  ))

 })}
 */}
 {/* this message get after send data  and it show all message
{sendingMessage?.map((review) => 
<p>{review.text
}</p>
)
}
 */}

{/* 
{Reciver === Reciver?.success? (
  sendingMessage.map((review) =>
    review?.messages?.map((saads) => (
      <p key={saads._id}>{saads.text}</p>
    ))
  )
) : (
  getallMessages?.map((review) =>
    review?.messages?.map((saads) => (
      <p key={saads._id}>{saads.text}</p>
    ))
  )
)}

 */}

{/* {Reciver.success === true ? (
  sendingMessage?.map((review, index) => (
    <p key={index} className={review.sender._id === loginUser ? "text-amber-300 self-end rounded-br-none" : "text-amber-800 elf-start rounded-bl-none"}>{review.text}</p>
  ))
) : (
  getallMessages?.map((review, i) =>
    review?.messages?.map((saads, j) => (
      
      <p key={`${i}-${j} ` } className={saads.sender._id === loginUser? "text-amber-300 self-end rounded-br-none" : "text-amber-800 self-start rounded-bl-none"}           >
        

        
        {saads.text || chat}</p>
    ))
  )
)}

 */}



  









    </div>
  )
}

export default Private
