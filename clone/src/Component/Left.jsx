import React, { useEffect } from 'react'
import { useAuth} from './content/Auth.jsx';
import { useSelector } from 'react-redux';
import Card from './Card.jsx';
import { NavLink } from 'react-router';
import { useState } from 'react';
const Left = () => {
  const {All,Nama}=useAuth()
const [Search, setSearch] = useState("");
const [Filters, setFilters] = useState([]|| "");
console.log(Search)
console.log(All)

function Filter(params) {
  const term = (Search || "").trim().toLowerCase();
   const outs = All.filter((item) => {
   
    const name = item?.name?.toLowerCase() || "";
    const dar= name.includes(term);
 return dar
  });

setFilters(outs)
}


console.log(Filters)

useEffect(() => {
  Filter()
}, [Search]);
  return (
    <>
    <div className='grid grid-cols-2 w-full items-center'>
        <div className=''> 
      <span className='ms-3 text-2xl'>Whatsapp</span></div>
      <div>
<ul className='flex justify-end'>
<NavLink to={"/logout"}>
    <li className='mb-2 cursor-pointer text-2xl mx-2'>
       logout
    </li></NavLink>
</ul>
</div>
      </div>

      <div>
        <input type="text" placeholder='search user' value={Search} onChange={(e)=> setSearch(e.target.value)} className=' w-49 sm:w-58 md:w-70 lg:w-90 ms-3 rounded-3xl py-1 px-4 bg-neutral-600 text-white uppercase mt-3 text-center'           />
      </div>





{Search.trim() ? (
  Filters?.map((saads) => (
    <Card key={saads._id} cards={saads} />
  ))
) : (
  All?.map((saads) => (
    <Card key={saads._id} cards={saads} />
  ))
)}


    </>
  )
}

export default Left
