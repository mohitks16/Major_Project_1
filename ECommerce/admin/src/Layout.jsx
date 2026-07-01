import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from './CommonComponents/Header'
import Footer from './CommonComponents/Footer'
import Faq from './CommonComponents/Faq'

export default function Layout() {
  return (
    <div className='w-full grid grid-cols-[16%_auto] h-[100vh]'>
        <div className='bg-[#1F2937] h-[100vh] overflow-y-scroll '><Faq/></div>
        <div className='bg-[#FFFFFF] h-[100vh]'>
          <Header/>
          <Outlet/>
          <Footer/>
          </div>
      
    </div>
  )
}
