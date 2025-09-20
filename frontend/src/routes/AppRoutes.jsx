import React from 'react'
import { BrowserRouter as Router, Route, Routes, BrowserRouter } from 'react-router-dom'
import UserLogin from '../pages/UserLogin'
import UserRegister from '../pages/UserRegister'
import FoodPartnerLogin from '../pages/FoodPartnerLogin'
import FoodPartnerRegister from '../pages/FoodPartnerRegister'
import Home from '../pages/Home'
import Create_Food from '../pages/CreateFood'
import Profile from '../pages/Profile'


const AppRoutes = () => {
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<div className="min-h-screen bg-gray-900 flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-4xl font-bold text-white mb-8">Welcome to Zomato</h1>
                <div className="space-y-4">
                  <div className="space-x-4">
                    <a href="/user/login" className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition duration-150 ease-in-out">
                      User Login
                    </a>
                    <a href="/user/register" className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition duration-150 ease-in-out">
                      User Register
                    </a>
                  </div>
                  <div className="space-x-4">
                    <a href="/food-partner/login" className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded transition duration-150 ease-in-out">
                      Food Partner Login
                    </a>
                    <a href="/food-partner/register" className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded transition duration-150 ease-in-out">
                      Food Partner Register
                    </a>
                  </div>
                </div>
              </div>
            </div>} />
            <Route path="/user/register" element={<UserRegister />} />
            <Route path="/user/login" element={<UserLogin />} />
            <Route path="/food-partner/register" element={<FoodPartnerRegister />} />
            <Route path="/food-partner/login" element={<FoodPartnerLogin />} />
            <Route path="/home" element={<Home />} />
            <Route path="/create_Food" element={<Create_Food />} />
            <Route path="/profile/:id" element={<Profile />} />
            
        </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes