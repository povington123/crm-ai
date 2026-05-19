import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Signup from './pages/Signup'
import Login from './pages/Login'
import User from './pages/User'
import ProtectedRoutes from './components/ProtectedRoute'


function App() {
  return (
    <div>
      <Routes>
<Route path='/signup' element={<Signup />} />
<Route path='/' element={<Login />} />
<Route path='/user' element={
  <ProtectedRoutes>
  <User />
</ProtectedRoutes>} />  

      </Routes>
      
      
      
      </div>
  )
}

export default App