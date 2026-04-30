import React from 'react'
import Plants from './Components/Plants/Plants'
import Navbar from './Components/Navbar/Navbar'
import { Outlet } from 'react-router-dom'
import Home from './Components/Home/Home'
import Footer from './Components/Footer/Footer'
import SignIn from './Components/Signin/Signin'
function App() {
  return (
    <div className='text-3xl'>
      <Navbar></Navbar>
      <Outlet></Outlet>
      <Footer></Footer>
      
      
    </div>
  )
}

export default App
