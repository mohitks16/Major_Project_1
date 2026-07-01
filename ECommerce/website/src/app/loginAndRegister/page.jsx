'use client'
import axios from 'axios'
import React from 'react'
import Cookies from 'js-cookie'

export default function page() {

  let LoginUser = (e) =>{

    console.log(e.target)
    e.preventDefault()

    axios.post(`${process.env.NEXT_PUBLIC_URL}user/Login`, e.target)
      .then((ress) => {
        console.log(ress.data)
        Cookies.set("monsta-token" , ress.data.token)
        alert("Login Successful")
      })
  }

  let RegisterUser = (e) => {

    e.preventDefault()
    axios.post(`${process.env.NEXT_PUBLIC_URL}user/register`, e.target)
      .then((ress) => {
        // alert(ress)

        console.log(" RegisterUser api hits", ress.data)
      })
  }

  // console.log(process.env.NEXT_PUBLIC_URL)

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Login Card */}
        <div className="bg-white border border-gray-300 rounded-xl shadow-sm p-8">
          <h3 className="text-2xl font-semibold mb-6 text-gray-900">Login</h3>

          <form onSubmit={LoginUser} action="">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                name='email'
                  type="email"
                  placeholder="you@example.com"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-[#C09578]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input
                  name='password'
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-[#C09578]"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-2 rounded-md bg-white border border-gray-300 text-gray-900 font-medium hover:bg-[#C09578] hover:text-white transition"
              >
                Login
              </button>
            </div>

          </form>



          <p className="text-sm text-gray-600 mt-4">
            Forgot password? <span className="text-[#C09578] font-medium">Reset</span>
          </p>
        </div>

        {/* Register Card */}
        <form onSubmit={RegisterUser} action="">
          <div className="bg-white border border-gray-300 rounded-xl shadow-sm p-8">
            <h3 className="text-2xl font-semibold mb-6 text-gray-900">Register</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  name='email'
                  placeholder="you@example.com"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-[#C09578]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input
                  type="password"
                  name='password'
                  placeholder="Choose a password"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-[#C09578]"
                />
              </div>
              <button
                type="submit"
                className="w-full mt-2 py-2 rounded-md bg-white border border-gray-300 text-gray-900 font-medium hover:bg-[#C09578] hover:text-white transition"
              >
                Register
              </button>
            </div>
            <p className="text-sm text-gray-600 mt-4">
              By registering you agree to our <span className="text-[#C09578] font-medium">Terms</span>
            </p>
          </div>
        </form>



      </div>
    </div>
  )
}
