'use client';
import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Component1 from "./tabbings/Component1";
import Component2 from "./tabbings/Component2";
import Component3 from "./tabbings/Component3";
import { FaRegHeart } from "react-icons/fa6";
import { IoEarthOutline } from "react-icons/io5";
import { MdOutlineTaskAlt } from "react-icons/md";
import { IoTimeOutline } from "react-icons/io5";
import { PiGreaterThan } from "react-icons/pi";

//  fonts ->  playfair Dispale 
//  RUBIK SAN-SERIF
//  TRANSFORM - PERSPECTIVE ROTATE -X 

export default function Home() {

  // tabbings code -> 

  const [activeTab, setActiveTab] = useState('Component1');


  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true
  };

  var settings2 = {
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1
  
  };


  var settings3 = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false
  };

  return (
    <>

      {/*//////////////////////////////////////////////////////// section 1 home page STARTS ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      <Slider {...settings}>
        <div>
          <img src="/Images/banner1.jpg" alt="" />
        </div>
        <div>
          <img src="/Images/banner2.jpg" alt="" />
        </div>
      </Slider>

      {/*//////////////////////////////////////////////////////// section 1 home page ENDS ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}


      {/*//////////////////////////////////////////////////////// section 2 home page STARTS ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      <div className="mt-7 pb-10 border-b-1 border-gray-300 relative z-auto ">
        <div className="max-w-[1320px] mx-auto  ">
          <div className="grid grid-cols-3 gap-5">
            <div className="overflow-hidden group">
              <div className="bg-[url('/Images/chair1.webp')] bg-cover  h-70 transform transition-transform duration-300 hover:scale-110 group-hover:opacity-60  ">
                <div className="p-10">
                  <p className="">Design Creative</p>
                  <p className="text-[21px] font-bold">Chair Collection </p>
                </div>
              </div>

            </div>

            <div className="overflow-hidden group">
              <div className="bg-[url('/Images/chair2.webp')] bg-cover  h-70 transform transition-transform duration-300 
                    hover:scale-110 group-hover:opacity-60 ">
                <div className="p-10">
                  <p className="">Bestselling Products</p>
                  <p className="text-[21px] font-bold">Chair Collection </p>
                </div>
              </div>
            </div>


            <div className="overflow-hidden group">
              <div className="bg-[url('/Images/chair3.webp')] bg-cover  h-70 transform transition-transform duration-300 
                    hover:scale-110 group-hover:opacity-60 ">
                <div className="p-10">
                  <p className="">Onsale Products</p>
                  <p className="text-[21px] font-bold">Chair Collection </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/*//////////////////////////////////////////////////////// section 2 home page ENDS ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/*//////////////////////////////////////////////////////// section 3 home page STARTS ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}


      <div className="max-w-[1320px] mx-auto mt-20">
        <div className="w-[45%] mx-auto  grid grid-cols-[28%_44%_28%]">
          <div className="  border-1 border-gray-300  hover:text-[#C09578] hover:border hover:border-[#C09578] ">
            <button className="w-[100%] h-[100%]  px-10 py-2 font-medium text-2xl  " onClick={() => setActiveTab('Component1')}>featured</button>
          </div>
          <div className=" border-1 border-gray-300 hover:text-[#C09578] hover:border hover:border-[#C09578] ">
            <button className="w-[100%] h-[100%] text-center px-10 py-2 font-medium text-2xl  " onClick={() => setActiveTab('Component2')} >New Arrivals </button>
          </div>
          <div className=" border-1 border-gray-300 hover:text-[#C09578] hover:border hover:border-[#C09578] ">
            <button className="w-[100%] h-[100%] text-center px-10 py-2 font-medium text-2xl  " onClick={() => setActiveTab('Component3')} >Onsale</button>
          </div>
        </div>
      </div>





      <div className="max-w-[1320px] mx-auto mt-8">
        {
          activeTab === 'Component1' ? <Component1 /> :
          activeTab === 'Component2' ? <Component2 /> :
          activeTab === 'Component3' ? <Component3 /> :
                null
        }
      </div>


      {/*//////////////////////////////////////////////////////// section 3 home page ENDS ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}


      {/*//////////////////////////////////////////////////////// section 4 home page STARTS ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      <div className="my-5 bg-[url('/Images/banner3.jpg')] bg-cover w-[100%] h-[451px] " >
        <div className="max-w-[1320px] mx-auto  py-20 ps-10 transform transition-transform duration-300 hover:scale-110 " >
          <h1 className="text-[60px] font-bold">New Trending Collection</h1>
          <h1 className="text-[20px] text-gray-500 mt-4 mb-20 ">We Believe That Good Design is Always in Season</h1>
          <button className="border-2 border-[#C09578] cursor-pointer  rounded-[2px] px-10  py-3 text-[12px] 
             text-[#C09578] font-medium text-center hover:bg-[#C09578] hover:text-white duration-300  " >SHOPPING NOW</button>
        </div>
      </div>


      <div className="max-w-[1320px] mx-auto ">

        <div className=" pb-5 ">
          <div className="text-[25px] font-medium">Bestselling Products</div>
        </div>

        <Slider {...settings2} className="relative">
          <div className='p-1 shadow-[0px_0px_10px_4px_rgba(204,204,204,0.8)]  '>
            <div className="max-w-sm bg-white border border-gray-200   ">
              <div>
                <img className='w-[100%]' src="/Images/Component1_1.jpg" alt="" />
              </div>
              <div className="p-5">
                <p className=" text-center font-normal ">Nest of Tables</p>
                <h5 className=' text-center text-[17px] font-medium mt-3 pb-3 border-b-1 border-gray-200 '>Caroline study tables</h5>
              </div>
              <div className='flex justify-center gap-5'>
                <p className='text-center line-through' >
                  Rs.3,000
                </p>
                <p className='text-center text-[#C09578]'>
                  Rs.2,500
                </p>
              </div>
              <div className='grid grid-cols-[30%_70%] gap-2 mx-5 my-2  '>
                <button className='bg-[#F1F1F1] px-2 py-2 text-center hover:bg-[#C09578] duration-800 ' ><FaRegHeart className='text-xl inline-block font-bold' /></button>
                <button className='bg-[#F1F1F1] text-center px-2 py-2 hover:bg-[#C09578] duration-800'>Add to cart</button>
              </div>
            </div>
          </div>

          <div className='p-1 shadow-[0px_0px_10px_4px_rgba(204,204,204,0.8)] '>
            <div className="max-w-sm bg-white border border-gray-200   ">
              <div>
                <img className='w-[100%]' src="/Images/Component1_1.jpg" alt="" />
              </div>
              <div className="p-5">
                <p className=" text-center font-normal ">Nest of Tables</p>
                <h5 className=' text-center text-[17px] font-medium mt-3 pb-3 border-b-1 border-gray-200 '>Caroline study tables</h5>
              </div>
              <div className='flex justify-center gap-5'>
                <p className='text-center line-through' >
                  Rs.3,000
                </p>
                <p className='text-center text-[#C09578]'>
                  Rs.2,500
                </p>
              </div>
              <div className='grid grid-cols-[30%_70%] gap-2 mx-5 my-2  '>
                <button className='bg-[#F1F1F1] px-2 py-2 text-center hover:bg-[#C09578] duration-800 ' ><FaRegHeart className='text-xl inline-block font-bold' /></button>
                <button className='bg-[#F1F1F1] text-center px-2 py-2 hover:bg-[#C09578] duration-800'>Add to cart</button>
              </div>
            </div>
          </div>

          <div className='p-1 shadow-[0px_0px_10px_4px_rgba(204,204,204,0.8)] '>
            <div className="max-w-sm bg-white border border-gray-200   ">
              <div>
                <img className='w-[100%]' src="/Images/Component1_1.jpg" alt="" />
              </div>
              <div className="p-5">
                <p className=" text-center font-normal ">Nest of Tables</p>
                <h5 className=' text-center text-[17px] font-medium mt-3 pb-3 border-b-1 border-gray-200 '>Caroline study tables</h5>
              </div>
              <div className='flex justify-center gap-5'>
                <p className='text-center line-through' >
                  Rs.3,000
                </p>
                <p className='text-center text-[#C09578]'>
                  Rs.2,500
                </p>
              </div>
              <div className='grid grid-cols-[30%_70%] gap-2 mx-5 my-2  '>
                <button className='bg-[#F1F1F1] px-2 py-2 text-center hover:bg-[#C09578] duration-800 ' ><FaRegHeart className='text-xl inline-block font-bold' /></button>
                <button className='bg-[#F1F1F1] text-center px-2 py-2 hover:bg-[#C09578] duration-800'>Add to cart</button>
              </div>
            </div>
          </div>

          <div className='p-1 shadow-[0px_0px_10px_4px_rgba(204,204,204,0.8)] '>
            <div className="max-w-sm bg-white border border-gray-200   ">
              <div>
                <img className='w-[100%]' src="/Images/Component1_1.jpg" alt="" />
              </div>
              <div className="p-5">
                <p className=" text-center font-normal ">Nest of Tables</p>
                <h5 className=' text-center text-[17px] font-medium mt-3 pb-3 border-b-1 border-gray-200 '>Caroline study tables</h5>
              </div>
              <div className='flex justify-center gap-5'>
                <p className='text-center line-through' >
                  Rs.3,000
                </p>
                <p className='text-center text-[#C09578]'>
                  Rs.2,500
                </p>
              </div>
              <div className='grid grid-cols-[30%_70%] gap-2 mx-5 my-2  '>
                <button className='bg-[#F1F1F1] px-2 py-2 text-center hover:bg-[#C09578] duration-800 ' ><FaRegHeart className='text-xl inline-block font-bold' /></button>
                <button className='bg-[#F1F1F1] text-center px-2 py-2 hover:bg-[#C09578] duration-800'>Add to cart</button>
              </div>
            </div>
          </div>

          <div className='p-1 shadow-[0px_0px_10px_4px_rgba(204,204,204,0.8)] '>
            <div className="max-w-sm bg-white border border-gray-200   ">
              <div>
                <img className='w-[100%]' src="/Images/Component1_1.jpg" alt="" />
              </div>
              <div className="p-5">
                <p className=" text-center font-normal ">Nest of Tables</p>
                <h5 className=' text-center text-[17px] font-medium mt-3 pb-3 border-b-1 border-gray-200 '>Caroline study tables</h5>
              </div>
              <div className='flex justify-center gap-5'>
                <p className='text-center line-through' >
                  Rs.3,000
                </p>
                <p className='text-center text-[#C09578]'>
                  Rs.2,500
                </p>
              </div>
              <div className='grid grid-cols-[30%_70%] gap-2 mx-5 my-2  '>
                <button className='bg-[#F1F1F1] px-2 py-2 text-center hover:bg-[#C09578] duration-800 ' ><FaRegHeart className='text-xl inline-block font-bold' /></button>
                <button className='bg-[#F1F1F1] text-center px-2 py-2 hover:bg-[#C09578] duration-800'>Add to cart</button>
              </div>
            </div>
          </div>
        </Slider>
      </div>


      {/*//////////////////////////////////////////////////////// section 4 home page ENDS ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/*//////////////////////////////////////////////////////// section 5 home page STARTS ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}


      <div className="mt-8 bg-[#F8F9F9]">
        <div className="max-w-[1320px] mx-auto grid grid-cols-3 " >
          <div className=" text-center my-10  ">
            <div className="w-16 h-16 mx-auto my-5  flex items-center justify-center rounded-full border-2 border-gray-800">
              <IoEarthOutline className="text-2xl" />
            </div>
            <p className="font-bold">FREE SHIPPING</p>
            <p>Free shipping on all order</p>
          </div>
          <div className=" text-center mt-10 ">
            <div className="w-16 h-16 mx-auto my-5  flex items-center justify-center rounded-full border-2 border-gray-800">
              <MdOutlineTaskAlt className="text-2xl" />
            </div>
            <p className="font-bold">Money Return</p>
            <p>Back guarantee under 7 days</p>
          </div>
          <div className=" text-center mt-10 ">
            <div className="w-16 h-16 mx-auto my-5  flex items-center justify-center rounded-full border-2 border-gray-800">
              <IoTimeOutline className="text-2xl" />
            </div>
            <p className="font-bold">Online Support</p>
            <p>Support online 24 hours a day</p>
          </div>
        </div>
      </div>
      {/*//////////////////////////////////////////////////////// section 5 home page ENDS ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}


      {/*//////////////////////////////////////////////////////// section 6 home page STARTS ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}


      <div className="max-w-[1320px] mx-auto text-center ">
        <p className="inline-block font-bold text-[25px] my-10 ">
          What our customers have to say ?
        </p>
      </div>
      <Slider {...settings3}>
        <div className="max-w-[1320px] mx-auto text-center ">
          <p className="max-w-2xl mx-auto mb-13 text-center" >These guys have been absolutely outstanding. Perfect Themes and the best of all that you have many options to choose! Best Support team ever! Very fast responding! Thank you very much! I highly recommend this theme and these people!</p>
          <img src="/Images/r1.jpg" className=" mx-auto " alt="" />
          <p className="mt-5 font-bold">KATHY  YOUNG </p>
          <p className="mt-3 text-[15px]">CEO of SunPark</p>
        </div>
        <div className="max-w-[1320px] mx-auto text-center mt-">
          <p className="max-w-2xl mx-auto mb-13 text-center" >These guys have been absolutely outstanding. Perfect Themes and the best of all that you have many options to choose! Best Support team ever! Very fast responding! Thank you very much! I highly recommend this theme and these people!</p>
          <img src="/Images/r2.jpg" className=" mx-auto " alt="" />
          <p className="mt-5 font-bold">KATHY  YOUNG </p>
          <p className="mt-3 text-[15px]">CEO of SunPark</p>
        </div>
        <div className="max-w-[1320px] mx-auto text-center mt-">
          <p className=" max-w-2xl mx-auto mb-13 text-center" >These guys have been absolutely outstanding. Perfect Themes and the best of all that you have many options to choose! Best Support team ever! Very fast responding! Thank you very much! I highly recommend this theme and these people!</p>
          <img src="/Images/r3.png" className=" mx-auto " alt="" />
          <p className="mt-5 font-bold">KATHY  YOUNG </p>
          <p className="mt-3 text-[15px]">CEO of SunPark</p>
        </div>
      </Slider>


      {/*//////////////////////////////////////////////////////// section 6 home page ENDS ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}


      {/*//////////////////////////////////////////////////////// section 7 home page STARTS ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      <div className="bg-[#F8F9F9] mt-10 ">
        <div className="max-w-[1320px] mx-auto text-center pt-20 pb-10">
          <p className="text-[25px] font-bold  mb-3">Our Newsletter</p>
          <p className="text-[16px] mb-8">Get E-mail updates about our latest shop and special offers.</p>


          <div className=" w-[60%] mx-auto">
            <div className="flex w-full">
              <input type="search" id="search-dropdown" className="block p-2.5 w-[70%] z-20 text-sm  rounded-[2px] border  border-gray-300 focus:outline-none" placeholder="Email Address..." required />
              <button type="submit" className="py-2.5 text-sm w-[30%]  font-bold h-full text-white rounded-[2px] px-5 bg-[#C09578]  focus:outline-none hover:bg-[#222222] duration-300 ">
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>
      </div>

      {/*//////////////////////////////////////////////////////// section 7 home page ENDS ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}


      
    </>
  );
}
