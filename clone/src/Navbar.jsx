import React from 'react'
import { NavLink } from 'react-router'
const Navbar = () => {
  return (
    <div>
      
 <div className=''> 
        <nav >
            <div>

                <h1 className=''>    <NavLink  to={"/"}   style={({isActive})=>{

return{color:isActive ?"black":"Lightblue",textDecoration:"none"}
        } } >Navbar</NavLink></h1>
          </div>

      
    <ul className='   '>

       <li className=' '> 
    <NavLink  to={"/"}   style={({isActive})=>{

return{color:isActive ?"black":"Lightblue",textDecoration:"none"}
        } } >Home</NavLink>
        </li>

 
    </ul>
 
</nav>
        </div>
    </div>
  )
}

export default Navbar
