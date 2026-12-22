import React from 'react'
import Home from './componets/Home'
import Contact1 from './componets/Contact1'
import Aboutus from './componets/Aboutus'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import Navbar from './componets/Navbar'
import Foooter1 from './componets/Foooter1'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path = '/' element={<Home/>}/>
          <Route path = '/About' element={<Aboutus/>}/>
          <Route path = '/Contact1' element={<Contact1/>}/>
        </Routes>
        <Foooter1/>
      </BrowserRouter>
    </>
  )
}

export default App
