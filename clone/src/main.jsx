import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Providers } from './Component/content/Auth.jsx'
import { ToastContainer } from 'react-toastify'
import { Provider } from 'react-redux'
import { store } from './Component/Redux/Store.js'

createRoot(document.getElementById('root')).render(
    

  <StrictMode>
     <Providers>
    <Provider store={store}>
           
    <App />
    <ToastContainer
position="top-right"
autoClose={3000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="colored"

/>
</Provider>
</Providers>


  </StrictMode>


)
