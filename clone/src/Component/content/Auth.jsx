



import { createContext, useContext, useEffect, useState } from "react";
import { Message } from "../../../../server/models/Notes";



const Auth=createContext()

/*
const [Nama, setNama] = useState( 

        const saad=localStorage.getItem("user")
if(!saad) return null
return JSON.parse(saad)
   );
*/

export const Providers=  ({children})=>{
const [All, setAll] = useState([]);// getting all user

 const [singleUser, setsingleUser] = useState("");// select single user
const [Reciver, setReciver] = useState("");// sender data of select user
const [Gett, setGett] = useState("");// getting message of select user

const [Token, setToken] = useState(localStorage.getItem("taken"));
console.log(Token)

// this is for getting name of user reigster or login
const [Nama, setNama] = useState(
 localStorage.getItem("user")
)
const [Res, setRes] = useState("");

// this is for getting name of user reigster or login

 const store=(users,token)=>{
const res=users.names
    console.log(users.names)

setToken(token)
 localStorage.setItem("taken",token)
    

setNama(res)
return localStorage.setItem("user", JSON.stringify(res));


}
const isLogin=!!Token
 console.log(isLogin)

 const logout=()=>{

setToken(" ")
//if (Nama) return localStorage.removeItem("users")
localStorage.removeItem("user")
 return localStorage.removeItem("taken")


 

}


const allUser= async ()=>{


 const response=await fetch("http://localhost:3000/contact",{
method:"POST",
headers:{
Authorization:`Bearer ${Token}`
}

}

)
if (response.ok) {
    console.log(response)
const gettings=   await response.json()
 console.log(gettings)
setAll(gettings.users)
}

}


 
const autho= async ()=>{


 const res=await fetch("http://localhost:3000/notes/user",{
method:"GET",
headers:{
Authorization:`Bearer ${Token}`
}

}

)
if (res.ok) {
    console.log(res)
const getting=   await res.json()
 console.log(getting)
setRes(getting)
}

}
let saadss;
  const getUser =async(id) =>{

    saadss=id
     console.log(saadss)
try {
  const res = await fetch(`http://localhost:3000/contact/user/${id}` ,{
method:"GET",
headers:{
Authorization:`Bearer ${Token}`
}


});

  console.log("Response status:", res.status);

  if (res.ok) {
    const data = await res.json();
    console.log("Data:", data);
    setsingleUser(data)
  }
   console.log("not gettimg data:")
} catch (error) {
  console.log("Network error:", error);
}

}


  const sendMessage =async(message,id) =>{

    console.log(message,"conver into pares",JSON.stringify(message))
 //  const res = await fetch(`http://localhost:3000/contact/user/message/${id}`
try {
  const res = await fetch(`http://localhost:3000/contact/user/edits`,{
method:"POST",
headers:{
Authorization:`Bearer ${Token}`,
"Content-Type":"application/json",
},

body:JSON.stringify(message)

});

  console.log("Response status:", res.status);

  if (res.ok) {
    const data = await res.json();
    console.log("gettimg data:",data)
  }
   console.log("not gettimg data:")
} catch (error) {
  console.log("Network error:", error);
}

}



  const allMessage =async(idss) =>{
 console.log("id of all message",idss)

try {
  const res = await fetch(`http://localhost:3000/contact/user/message/${idss}`,{
method:"GET",
headers:{
Authorization:`Bearer ${Token}`
}

});

  console.log("Response status:", res.status,"response ok or not",res.ok);

  if (res.ok) {
    const datssa = await res.json();
 console.log("get all message select user:",datssa)
 setGett(datssa)
 
  }
   console.log("not gettimg data:")
} catch (error) {
  console.log("Network error:", error);
}

}


useEffect(() => {
    autho()
    allUser()// getting all user left side
  getUser()// // getting select user i select
sendMessage()  // sending mesage the select user send
allMessage()/// getting mesage the select user send
}, [saadss]);
/*
  useEffect(() => {
    const autho = async () => {
      if (!Token) return;

      try {
        const res = await fetch("http://localhost:3000/notes/user", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${Token}`,
          },
        });

        if (res.ok) {
          const data = await res.json();
          setRes(data);
        }
      } catch (err) {
        console.error(err);
      }
    };

    autho();
  }, )
*/



return(
<Auth.Provider value={{logout,store,isLogin,Nama,Res,All ,getUser,singleUser,sendMessage,allMessage,Gett,Reciver}} >
{children}


</Auth.Provider>)

}
export const useAuth = () => {
  const value = useContext(Auth);
  if (!value) {
    throw new Error("useAuth must be used within a Provider");
  }
  return value;
};