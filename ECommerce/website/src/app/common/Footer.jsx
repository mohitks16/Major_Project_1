import React from 'react'
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram, FaLinkedinIn, FaTelegram, FaYoutube } from 'react-icons/fa6';
import { BsTwitterX } from "react-icons/bs";


export default function Footer() {
  return (
    <>
      <div className="max-w-[1320px] mx-auto mt-15 bg-white text-center">
        <div className="">
          <div className="grid grid-cols-2 gap-8 px-4 py-6 lg:py-8 md:grid-cols-[29%_20%_20%_31%]">
            <div>
              <h2 className="mb-6 text-[20px] font-bold  ">Company</h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <a href="#" className=" ">Address: Claritas est etiam processus dynamicus</a>
                </li>
                <li className="mb-4">
                  <a href="#" className="">Phone: 98745612330</a>
                </li>
                <li className="mb-4">
                  <a href="#" className="">Email: furnitureinfo@gmail.com</a>
                </li>
                <li className="mb-4 flex justify-center items-center gap-1 ">
                  <div className='border border-gray-300 w-[40px] h-[40px] rounded-full flex items-center justify-center hover:border-[#C09578] hover:text-[#C09578] '  ><FaFacebookF /></div>
                  <div className='border border-gray-300 w-[40px] h-[40px] rounded-full flex items-center justify-center hover:border-[#C09578] hover:text-[#C09578] '  ><FaInstagram /></div>
                  <div className='border border-gray-300 w-[40px] h-[40px] rounded-full flex items-center justify-center hover:border-[#C09578] hover:text-[#C09578] '  ><BsTwitterX /></div>
                  <div className='border border-gray-300 w-[40px] h-[40px] rounded-full flex items-center justify-center hover:border-[#C09578] hover:text-[#C09578] '  ><FaLinkedinIn /></div>
                  <div className='border border-gray-300 w-[40px] h-[40px] rounded-full flex items-center justify-center hover:border-[#C09578] hover:text-[#C09578] '  ><FaYoutube /></div>
                  <div className='border border-gray-300 w-[40px] h-[40px] rounded-full flex items-center justify-center hover:border-[#C09578] hover:text-[#C09578] '  ><FaTelegram /></div>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-[20px] font-bold  ">Information</h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <a href="#" className="">About Us</a>
                </li>
                <li className="mb-4">
                  <a href="#" className="">Contact Us</a>
                </li>
                <li className="mb-4">
                  <a href="#" className="">Frequently Questions</a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-[20px] font-bold  ">My Account</h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <a href="#" className="">My Dashboard</a>
                </li>
                <li className="mb-4">
                  <a href="#" className="">Cart</a>
                </li>
                <li className="mb-4">
                  <a href="#" className="">Checkout</a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-[20px] font-bold  ">Top Rated Products</h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium ">
                <li className=" flex justify-center items-center gap-4 border-b border-gray-200 pb-10 mb-5 ">
                  <img src="/Images/Component3_2.jpg" className='w-[30%] h-20  ' alt="" />
                  <div className='w-[40%] ' >
                    <p>Prayer Units</p>
                    <p>Hardwell Temple Prayer Unit  </p>
                    <p className='text-[#C09578]' > <span className='line-through text-gray-500 ' >Rs. 10,000</span> Rs.94,000</p>
                  </div>
                </li>
          

             
                <li className="mb-4 flex justify-center items-center gap-4">
                  <img src="/Images/Component3_5.jpg" className='w-[30%] h-20  ' alt="" />
                  <div className='w-[40%]' >
                    <p>L Shape Sofa</p>
                    <p>Harper L Shaped Wooden Sofa with Drawer  </p>
                    <p className='text-[#C09578]' > <span className='line-through text-gray-500 ' >Rs. 85,000</span>  Rs. 76,000</p>
                  </div>
                </li>
                 </ul>

            </div>
          </div>
        </div>
      </div>
    </>
  )
}
