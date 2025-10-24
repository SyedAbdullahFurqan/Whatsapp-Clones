import React, { useState } from 'react'

import { data, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from './content/Auth'
import reactss from "../assets/react.svg"
import { toast } from 'react-toastify'
import uploadFile from './Upload'
 export function Contact() {
const {store,Nama}=useAuth()
const model={name:'',email:"",password:"",imgfile:''}
  const [Inp, setInp] = useState(model)

const navis=useNavigate()
//localStorage.getItem("token")


/*
  const [Toggle, setToggle] = useState({
color:"white",
backgroundColor:"black"
  })



function edit(params) {setChange(!Change) 
  if (Toggle.color==="white") {
    setToggle({
      color:"black",
backgroundColor:"white"
    })
  } else {
     setToggle({
      color:"white",
backgroundColor:"black"
    })
 }
}

*/

  const [Change,setChange] = useState("")
async function hand(e) {
  const {name,value,files}=e.target
setInp({
  ...Inp,
  [name]:value
})
}
   async function handle(s) {
 const file= s.target
   const fileGet=     file.files[0]
   console.log(fileGet  )
 const uplod=  await uploadFile(fileGet)
  console.log("uupload file",uplod.secure_url  )

setInp({...Inp,imgfile:uplod.secure_url})
}
  
async function con(d) {
  d.preventDefault();
   console.log(Inp )
// const formData = new FormData();
//   formData.append('name', Inp.name);
//   formData.append('email', Inp.email);
//   formData.append('password', Inp.password);
//   formData.append('imgFile', Inp.imgfile); // this should be a File object

  const res = await fetch("http://localhost:3000/notes/about", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: Inp.name,
      email: Inp.email,
      password: Inp.password,
      imgfile: Inp.imgfile // Cloudinary URL string
    })
  });

  if (res.ok) {
    const data = await res.json();
    toast.success("Register " + data.msg);
    navis("/login");
    setInp({ name: "", email: "", password: "", imgfile: "" });
  } else {
    const err = await res.json();
    console.log(err);
  }
}







/*
const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()
*/

const onSubmit=(s) =>{

 
console.log(s)
}

return (
    <>




{/*
<div>

<form action="" onSubmit={handleSubmit(onSubmit)} >
<label htmlFor="">Name</label>
<input {...register("name",{required: {value:true,message:"this is requierd"},minLength:{value: 5 , message :"min length is 5"},maxLength:{value:11, message:"max length is 11"}  }) } type="text" name='name'  />

{errors.name && <div>{errors.name.message}</div>}
<label htmlFor="">passawrord</label>
<input {...register("password",{required: {value:true,message:"this is requierd"},minLength:{value: 3 , message :"min length is 3"},maxLength:{value:7, message:"max length is 7"}  }) } type='password'name='password' />
{errors.password && <div>{errors.password.message}</div>}
<input type="submit" value="sumbit" />
<br /> <br />
</form>

</div>
*/}

<div className='grid grid-cols-2 w-full h-full'>

    

<div className='bg-neutral-900  w-full h-screen flex flex-col justify-center items-center text-center'>

<img src={reactss} alt="" />
<h4 className=' text-3xl font-medium font-sans uppercase my-4 text-emerald-500'>Furqna Technaical</h4>

</div>



<div className=' bg-neutral-800  w-full h-screen justify-center '>

<div className=' text-center mt-10'>
<h1 className='text-emerald-500 text-3xl'>Register</h1>

<h3 className='mt-10 text-white uppercase' > Please enter your details.</h3>
</div>

<form  onSubmit={con}  className='px-6 py-5 text-center  my-20' >

<div className='my-3 w-90 text-amber-50'>Name</div>
<input type="text" name='name' className='md:w-80  sm:w-60 w-50 bg-white' value={Inp.name} onChange={hand} />


<div className=' my-3 w-90 text-amber-50'>Email</div>
<input type="email" name='email' className='md:w-80  sm:w-60 w-50 bg-white' value={Inp.email} onChange={hand}/>



<div className=' my-3 w-90 text-amber-50'>Password</div>
<input type="password" name='password' className=' md:w-80  bg-white sm:w-60 w-50' value={Inp.password} onChange={hand}/>
<div className=' my-3 w-90 text-amber-50'>Profile Imges</div>
<input type="file" name='imgFile' className=' md:w-80  bg-white sm:w-60 w-50'    onChange={handle}/>

<br />


<input type="submit" className='cursor-pointe mt-6 cursor-pointer  bg-emerald-500  md:w-80 sm:w-60 w-50' value="sumbit" />
</form>
      </div>

</div>




{/*
<div className="toggle">
*Change 
  ?<button style={{ color:"white",
backgroundColor:"black"}} onClick={edit}>dark</button>
   : <button style={{ color:"black",
backgroundColor:"white"}} onClick={edit}>light</button>}
{Change
?<body style={{ color:"black",
backgroundColor:"white"}} >
  
</body>

:</div>
<body style={{ color:"white",
backgroundColor:"black"}} ></body>
*/} 

    </>
  )
}


