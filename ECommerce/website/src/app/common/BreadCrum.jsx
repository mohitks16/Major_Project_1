import React from 'react'
import "../common/BreadCrum.css"
import { PiGreaterThan } from "react-icons/pi";


export default function BreadCrum() {
  return (
      <div className="text-center border border-gray-400  py-10 mb-5">
      <h1 className='font-bold text-4xl'>
        Contact Us 
      </h1>
      <div className="flex mt-5 justify-center items-center">
        <p className="pe-2  ">Home</p>
        <p className="pe-2 text-[12px] text-[#C09578] "><PiGreaterThan /></p>
        <p className="text-[#C09578]">contact us </p>
      </div>
    </div>
  )
}
