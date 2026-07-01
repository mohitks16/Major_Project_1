import React, { useContext, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import { AdminContext } from '../contextwork/Context'

export default function Header() {

  const navigate=useNavigate()


  let logout=()=>{
    Cookies.remove("token");
    navigate("/");
  }


  useEffect(()=>{
    if(!Cookies.get("token")){
        navigate("/")
    }
  }, [])



  return (
    <div>
      <nav className="border-gray-200 bg-gray-50 ">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
          <div className='flex items-center gap-3 font-bold text-xl text-gray-500'>
            <button data-collapse-toggle="navbar-hamburger" type="button" className="inline-flex items-center justify-center p-2 w-10 h-10 text-sm text-gray-500 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="navbar-hamburger" aria-expanded="false">
              <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h15M1 7h15M1 13h15" />
              </svg>
            </button>
            <div>

              <p>Dashboard</p>

            </div>
          </div>
          <div>

            <button id="dropdownHoverButton" data-dropdown-toggle="dropdownHover" data-dropdown-trigger="hover" class="text-white  font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center " type="button">
              <img src="https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500" className='h-[50px] w-[50px] rounded-[50px]' alt="" />
            </button>


            {/* <!-- Dropdown menu --> */}
            <div id="dropdownHover" class="z-10 hidden bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 dark:bg-gray-700">
              <ul class="py-2 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownHoverButton">
                <li>
                  <Link to={"/dashboard/profile"}>
                    <a href="#" class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">profile</a>
                  </Link>
                </li>
                <li>
                  <button onClick={logout} className='className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"' >
                      Sign out
                  </button>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </nav>

    </div>
  )
}
