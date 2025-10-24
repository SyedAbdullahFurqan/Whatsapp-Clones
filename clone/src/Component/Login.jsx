
import React, { useState } from 'react'
import { data, Navigate, useNavigate, useNavigation } from 'react-router-dom';
import { useAuth } from './content/Auth';
import{toast}from 'react-toastify'
import reactss from "../assets/react.svg"
import { useDispatch } from 'react-redux';
import { Todolist } from './Redux/Slice/Action';
const Login = () => {
const {store,Nama}=useAuth()
//const namas=admins()
const navigate= useNavigate();
const [Error, setError] = useState("");
const [Todo, setTodo] = useState([]);
    const diss= useDispatch()
const [Input, setInput] = useState({email:"",password:""});

function field(e) {
        setInput({
...Input,
[e.target.name]:e.target.value

})
}

console.log(Error)
async  function  loginsed(l) {


l.preventDefault()
try {
  
const chech= await fetch("http://localhost:3000/notes/login",
  
  {
    
    method:"post",

    headers:{

"Content-Type":"application/json",

    },

    body:JSON.stringify(Input)
  }
)
console.log(chech)
if (chech.ok) {
   console.log(chech)

  
 const res= await chech.json()
toast.success("login succesful",JSON.stringify(res.msg))


  //console.log("name",datas.admin.name,"emial",datas.admin.emails)
 
//  setError(res.errors)
  store({names:res.admin.names},res.token,{allData:res.admin.all})

navigate("/")
setInput(

    {
        email:"",
        password:""
    }
)

}



else if (chech.status===400){
  const eror=await chech.json()
  console.log(eror)

  toast.error( JSON.stringify( eror.errors))
  setError(eror.errors)
}


/*
   chech.then(response => response.json()).then( datas => {

 console.log(datas)
  console.log(Error)
  //console.log("name",datas.admin.name,"emial",datas.admin.emails)
   console.log(datas.admin) 


  setError(datas.errors)
  store({names:datas.admin.names},datas.token)
})

*/





} catch (error) {



  console.log("error",error)
}


console.log(Input)

}



// onSubmit={logins}

//  http://localhost:5173/
  return (

    <>


 
    <div className='grid grid-cols-2 w-full h-full'>
   





<div className='bg-gray-900 w-full h-screen flex flex-col justify-center items-center text-center'>
<img src={reactss} alt="" />
<h4 className=' text-3xl font-medium font-sans uppercase my-4 text-emerald-500'>Furqna Technaical</h4>

</div>


<div className=' bg-neutral-800 w-full h-screen justify-center '>

<div className=' text-center mt-10'>
<h1 className='text-emerald-500 text-3xl' >Login</h1>

<h3 className='mt-10 text-white uppercase'> Please enter your details.</h3>
</div>

<form onSubmit={loginsed} className='px-6 py-5 text-center  my-20'> 
<div className='my-3 sm:w-90 w-60 text-amber-50'>Email</div>
<input type="email" name='email' className='md:w-80  sm:w-60 w-50 bg-white' placeholder='Email'  value={Input.email}  required onChange={field}  />
{  <div>{Error[0]}</div> }

<div className=' my-4 sm:w-90 w-60 text-amber-50'>Password</div>
<input type="password"  name='password'className='md:w-80  bg-white sm:w-60 w-50' placeholder='Password'  value={Input.password}  onChange={field} />
{  <div>{Error[1]}</div> }
<button type="submit" className='mt-6 cursor-pointer bg-emerald-500  md:w-80 sm:w-60 w-50' >Login</button>
</form>


</div>

    </div>


    </>
  )
}

export default Login
