import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Plantlist from './Components/Plantlist/Plantlist.jsx'
import About from './Components/About/About.jsx'
import Contact from './Components/Contact/Contact.jsx'
import Plants from './Components/Plants/Plants.jsx'
import Home from './Components/Home/Home.jsx'
import SignIn from './Components/Signin/Signin.jsx'
import Register from './Components/Register/Register.jsx'
import { AuthProvider } from './Components/Navbar/AuthContext/AuthContext.jsx'
import Services from './Components/Services/Services.jsx'
const router = createBrowserRouter([
  {
    path: "/",
    element: <AuthProvider><App></App></AuthProvider>,
    children: [
      {
    path: "/plants",
    element: <Plants></Plants>
  },
  {
    path: "/",
    element: <Home></Home>
  },
  {
    path: "/about",
    element: <About></About>
  },
  {
    path: "/contact",
    element: <Contact></Contact>
  },
  {
    path: "/signin",
    element:<SignIn></SignIn>,
    
  },
  {
    path: "/register",
    element:<Register></Register>
  },
  {
    path: "/services",
    element: <Services></Services>
  }
    ]
  }
])
  
  
  
  


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
