import React, { useEffect } from 'react'
import { Navigate, NavLink, useNavigate, useNavigation } from 'react-router-dom'
import { useAuth } from './content/Auth'



export const Logout = () => {
const {logout}=useAuth()

useEffect(() => {
    logout()

}, []);

return <Navigate to={'/login'}/>
 
}

