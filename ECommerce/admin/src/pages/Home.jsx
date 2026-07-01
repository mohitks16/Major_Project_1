import React from 'react'
import { CiMenuKebab } from "react-icons/ci";


export default function Home() {
  return (
 <>
 
 <div className='grid grid-cols-[32%_32%_32%] mx-10 gap-5 '>
    <div className=" bg-[#5956D3] flex rounded-lg pt-5 justify-around items-center pb-30  ">
      <div className='text-white'>
        <p className='font-bold text-2xl'>26K(-12.4%)</p>
        <p className='font-bold text-xl'>Users</p>
      </div>
      <div className='text-3xl font-bold '>
        <CiMenuKebab />
      </div>
    </div>
    <div className=" bg-[#2998FE] flex rounded-lg pt-5 justify-around items-center pb-30  ">
      <div className='text-white'>
        <p className='font-bold text-2xl'>26K(-12.4%)</p>
        <p className='font-bold text-xl'>Product</p>
      </div>
      <div className='text-3xl font-bold '>
        <CiMenuKebab />
      </div>
    </div>
    <div className=" bg-[#FCB01E] flex rounded-lg pt-5 justify-around items-center pb-30  ">
      <div className='text-white'>
        <p className='font-bold text-2xl'>26K(-12.4%)</p>
        <p className='font-bold text-xl'>Category</p>
      </div>
      <div className='text-3xl font-bold '>
        <CiMenuKebab />
      </div>
    </div>
    <div className=" bg-[#E95353] flex rounded-lg pt-5 justify-around items-center pb-30  ">
      <div className='text-white'>
        <p className='font-bold text-2xl'>26K(-12.4%)</p>
        <p className='font-bold text-xl'>Order</p>
      </div>
      <div className='text-3xl font-bold '>
        <CiMenuKebab />
      </div>
    </div>
 </div>
 
 </>
  )
}
