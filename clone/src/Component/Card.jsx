import React, { useEffect } from 'react'
import { NavLink } from 'react-router'
import { useParams } from 'react-router'
import { useAuth } from './content/Auth.jsx'
const Card = ({cards}) => {
  const {getUser}=useAuth()

    
  const idss=  useParams()
const userIds=idss.id
console.log(userIds)
const id=cards._id
 function saads(params) {
  getUser(userIds)
 }
useEffect(() => {
  saads()
}, [userIds]);
  return (
    <>
    <div onClick={saads}>
   <NavLink to={`/user/${id}`}>
      <div className='flex ms-3 my-3'>

  {cards.profile && (
        <img
          src={cards.profile}
          alt="Profile"
    className='rounded-3xl w-10 '
        />
      )}
<p className='mx-3 text-3xl'>{cards.name}  </p>
      </div>
      </NavLink>
      </div>
    </>
  )
}

export default Card
