import React, { useContext, useEffect } from 'react'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'
import Cookies from 'js-cookie'
import { useNavigate } from 'react-router-dom'

function App() {
 
  const [count, setCount] = useState(0)
  const navigate = useNavigate()

  const LoginUser=(e)=>{
    e.preventDefault();

    axios.post( `${import.meta.env.VITE_API_URL}login`,e.target)

    .then((ress)=>{
      
      alert(ress.data.message)
      console.log(ress.data.token)
      // JS cookies --> 

      Cookies.set("token" , ress.data.token );
      navigate("/dashboard");

    })
      
  }


//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////////// profile view /////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////  

//  const [showprofile,setprofile]=useState([])
//     useEffect(()=>{
//         axios.get(`${import.meta.env.VITE_API_URL}view-profile`)
//         .then(res=>console.log(res.data))
//         .catch(err=>console.log(err))
 
//     },[])




// console.log("Context value:", showprofile)

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


  // let myToken = Cookies.get("token")

  // useEffect(()=>{
  //   if(myToken){
  //     navigate("/dashboard")
  //   }
  // },[myToken])



  return (
    <>

      <section className="bg-gray-50 dark:bg-gray-900">
        <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
          <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
            <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
              <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                Sign in to your account
              </h1>
              <form className="space-y-4 md:space-y-6" onSubmit={LoginUser}>
                <div>
                  <label for="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">  Your email</label>
                  <input type="email" name="email" id="email" className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name@company.com" required=""/>
                </div>
                <div>
                  <label for="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Password</label>
                  <input type="password" name="password" id="password" placeholder="••••••••" className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required=""/>
                </div>
                <button type="submit" className="w-full cursor-pointer text-white bg-[#2561E8] hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center ">Sign in</button>
              </form>
            </div>
          </div>
        </div>
      </section>


    </>
  )
}

export default App
