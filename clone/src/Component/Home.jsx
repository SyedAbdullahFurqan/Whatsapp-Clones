import React, { useState } from 'react'
import Profile from './Profile.jsx'
import Left from './Left.jsx'
import Right from './Right.jsx'
import Private from './Private.jsx'
import { useParams } from 'react-router'
import Change from './Change.jsx'


export const Home = () => {
  const [Changess, setChangess] = useState(false);
const {id}=useParams()
  return (
    <>
   <div className='grid grid-cols-12 w-full h-screen   text-white'>

<div className='bg-neutral-700 col-span-1'>
<Profile set={setChangess}   />

</div>
<div className='bg-neutral-800 col-span-5  sm:col-span-4 md:col-span-5 lg:col-span-4 '>
{Changess &&  <Change sets={setChangess} />}
<Left/>
</div>

<div className='bg-neutral-900 col-span-6 sm:col-span-7 md:col-span-6 lg:col-span-7  overflow-y-auto'>
{id !== undefined ? <Private/> :<Right />}
 {/* < Right /> */}
 {/* <Private/>  */}
</div>
   </div>
    </>
  )
}


