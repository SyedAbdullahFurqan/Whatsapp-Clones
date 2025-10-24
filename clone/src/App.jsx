import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import {Home} from './Component/Home.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Login from './Component/Login.jsx'
import { Logout } from './Component/Logout.jsx'
import {Contact} from './Component/Contact.jsx'
import Left from './Component/Left.jsx'
import Private from './Component/Private.jsx'
import Card from './Component/Card.jsx'

function App() {
  const [count, setCount] = useState(0)
const routers= createBrowserRouter([
 

    
    {path:"/",


      element:<> <Home/> </>
 
    },
          
    {path:"/user/:id",


      element:<> <Home><Card/><Private/> </Home> </>
 
    },
     {path:"/login",


      element:<><Login/> </>
 
    },
        {path:"/logout",


      element:<> <Logout/>  </>
 
    },

    
    {path:"/register",


      element:<> <Contact/> </>
 
    },

    
 


      
])


  return (
    <>
 <RouterProvider router={routers}/>
    </>
  )
}

export default App
