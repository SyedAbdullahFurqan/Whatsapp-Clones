import React, { useEffect, useState } from 'react'
 import saad from "../assets/react.svg"
import { useAuth } from './content/Auth'
import { useParams } from 'react-router'
 import uploadFile from './Upload.js'
const Change = ({sets}) => {
const {Res,sendMessage}=useAuth()

 const [Edit, setEdit] = useState({ nama: "", img: "" });
  const [True, setTrue] = useState(false);
const [Inp, setInp] = useState(false);


const {id}=useParams()
  // ✅ Load profile data from Res
  useEffect(() => {
    if (Res?.msg) {
      setEdit({
        nama: Res.msg.name || "",
        img: Res.msg.profile || "",
      });
    }
  }, [Res]);

  // ✅ When file selected, update image preview
  const handleChange = async(e) => {
    const file = e.target.files[0];
     const uplod=  await uploadFile(file)
     console.log(uplod)
    if (uplod) {
    
         
      setEdit((prev) => ({ ...prev, img: uplod.secure_url }));
      
      // store file too if you want to upload later
    }

    setTrue(false)
  };


function handleInput(params) {
  
     setInp(true)
setEdit({...Edit,[params.target.name]:params.target.value})

  
}
  function func() {
    setTrue(true);
  }

console.log(True)

  function sumbit(s) {
    
s.preventDefault()
console.log(Edit)

sets(false)
setInp(false)
setEdit({nama:Edit.nama,img:Edit.img}) 

sendMessage(Edit)






}



  return (
    <div>
      <h1 className='ms-3 mt-3 text-3xl'>Profile</h1>

     <form action="" onSubmit={sumbit}>

<div onClick={func}>

        <img
           src={Edit.img}
          alt="Profile"
          className="w-33 p-3 m-auto mb-2 hover:border-2 hover:border-green-500 rounded-full cursor-pointer"
      
      
      />
      </div>
      {True && (
          <input
            type="file"
            name="img"
            accept="image/*"
            className='bg-green-400 ms-3 my-3 cursor-pointer text-black py-2  rounded-3xl w-65'
            onChange={handleChange}
          />
        )}
     
        <div className="grid grid-cols-2 text-center items-center place-content-center-safe">
          <div className=''>
            <label className='mx-3 w-50' htmlFor="nama">Name</label>
            <br />
<p className='py-3 ms-4 '>{Edit.nama}</p>

            { Inp && ( <input
              type="text"
              id="nama"
              name="nama"
              value={Edit.nama}
            onChange={handleInput}
              className="border rounded px-2 py-1 "
            /> )}



     {Inp && <button >ADD</button>}
          </div>



          <div onClick={handleInput} className='cursor-pointer'>

            <p>Edit</p>
          </div>
        
        </div>
        <div className='flex mt-7 justify-center '>
          <button type="submit" className='uppercase cursor-pointer w-50 hover:shadow-cyan-700   shadow bg-green-600 rounded-3xl py-1   ' >changes add</button>


</div>    </form>
    </div>
    
)
}

export default Change
