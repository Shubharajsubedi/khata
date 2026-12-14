import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Login from './pages/Login'
import Register from './pages/Register'
import CustomerDashboard from './users/customer/CustomerDashboard'
import AdminDashboard from './users/admin/AdminDashboard'
import ShopkeeperDashboard from './users/shoopkeeper/ShopkeeperDashboard'


const App = () => {
  
  return (
    <Router>
      <Routes>
        <Route path='/' element = {<LandingPage/>}/>
        <Route path='/login' element= {<Login/>}/>
        <Route path='/register' element = {<Register/>}/>

        <Route path='/customerdashboard' element = {<CustomerDashboard/>}/>
        <Route path='/admindashboard' element = {<AdminDashboard/>}/>
        <Route path = "/ShopkeeperDashboard" element = {<ShopkeeperDashboard/>}/>
      </Routes>
    </Router>
  )
}

export default App