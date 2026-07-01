"use client"
import React, { useContext, useEffect, useState } from 'react'
import { CiSearch } from "react-icons/ci";
import { FaHeart } from "react-icons/fa6";
import { IoMdCart } from "react-icons/io";
import { FaAngleDown } from "react-icons/fa";
import Link from 'next/link';
import { Econtext } from '../utility/WebsiteContext';


export default function Header() {

    let [show, update] = useState(false);



    let Fn = () => {
        console.log(show)
        update(!show)

    }

    const [showNavbar, setShowNavbar] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowNavbar(window.scrollY > 200);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);

    }, []);

    let { useCategory } = useContext(Econtext)

    // console.log(useCategory)


    return (
        <>

            <nav className="bg-white border border-gray-200  w-full ">
                <div className=" flex  items-center justify-between mx-auto p-4 ">
                    <div className='w-[40%] justify-items-start  '>
                        <p className='text-[13px]' >Contact us 24/7 : +91-98745612330 / furnitureinfo@gmail.com</p>
                    </div>

                    <div className='w-[9%] justify-items-end '>
                        <Link href={"/loginAndRegister"}>
                            <p className='text-[13px]' >  Login / Register</p>
                        </Link>
                    </div>

                </div>
            </nav>

            <nav className="bg-white border border-gray-200  ">
                <div className=" flex  items-center justify-around mx-auto p-2 ">
                    <div className='w-[15%] justify-items-start  '>
                        <img src="/Images/logo.png" alt="" className='  ' />
                    </div>

                    <div className='w-[40%] flex justify-around '>
                        <div className=' w-[50%] flex p-2 ps-5 text-sm border border-gray-300 items-center'>
                            <div className=''>
                                <input type="search" id="default-search" className=" focus:outline-none w-[100%] " placeholder="Search product..." />
                            </div>
                            <div className='ps-8'>
                                <CiSearch className='text-xl font-bold' />
                            </div>
                        </div>
                        <div className='w-[10%]  p-3 text-sm border border-gray-300  hover:text-[#C09578]  hover:border-[#C09578] items-center cursor-pointer '>

                            <Link href={"/wishlist"}>
                                <FaHeart className='text-xl content-center font-bold' />
                            </Link>
                        </div>

                        <div className='w-[30%]  flex p-3 text-sm border border-gray-300 items-center  hover:text-[#C09578]  hover:border-[#C09578] cursor-pointer ' onClick={Fn}>
                            <div className='w-[25%] border-r border-gray-400'  >
                                <IoMdCart className='text-xl content-center font-bold  ' />
                            </div>

                            <div className='w-[50%] ms-1' >
                                <p>
                                    Rs.0.00
                                </p>
                            </div>

                            <div className='w-[10%]' >
                                <FaAngleDown />
                            </div>

                        </div>


                    </div>



                </div>
            </nav>

            <div className={`${show == true ? 'fixed  inset-0 bg-black/80 z-50  flex' : ''}  items-center  justify-center`}>
                <div className={`bg-white p-6  shadow-lg fixed  ${show == false ? 'right-[-500px]' : 'right-[0px]'} h-[100%] w-96 `}>
                    <div className="flex justify-between items-center border-b border-gray-300 pb-5 mb-5 ">
                        <h1 className="text-[25px] font-semibold">Cart</h1>
                        <span className="text-gray-500 hover:text-red-500 cursor-pointer text-[35px] font-bold" onClick={() => { update(!show) }}>&times;</span>
                    </div>
                    <img src="/Images/Empty.jpg" alt="" />
                    <div className='mt-5 py-8 text-center border-y border-gray-300'>
                        <p>Your shopping cart is empty!</p>
                    </div>
                </div>
            </div>

            <nav className="bg-white border border-gray-200 top-0 z-[100]  ">
                <div className=" flex  items-center justify-center mx-auto p-4">

                    <div className="hidden w-full md:block md:w-auto" id="navbar-default">
                        <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg  md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0   dark:border-gray-700">
                            <li>
                                <Link className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0  md:p-0 " href={"/"}>Home</Link>
                            </li>

                            {useCategory?.map((v) => {
                                return (
                                    <li className=" menu block group py-2 px-3 text-black rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0  relative md:p-0 ">
                                        <Link href={`/productListing/${v.slug}`}>
                                        {v.parentCategoryName}
                                        </Link>
                                        <ul className='submenu absolute flex py-5 pe-30 ps-5 list-none z-50  top-full left-0 invisible opacity-0 group-hover:opacity-100 group-hover:visible bg-white' >
                                            {v.childOne?.map((p) => {
                                                return (

                                                    <li className='p-2 font-bold pb-5 pt-2  ' >
                                                        <Link href={`/productListing/${v.slug}/${p.slug}`}>
                                                        {p.subCategoryName}
                                                        </Link>
                                                        <ul className='font-light whitespace-nowrap'>
                                                            {p.childTwo?.map((t) => {
                                                                return (
                                                                    <li><Link href={`/productListing/${v.slug}/${p.slug}/${t.slug}`}>{t.subsubCategoryName}</Link></li>
                                                                )
                                                            })}

                                                        </ul>
                                                    </li>

                                                )
                                            })}
                                        </ul>
                                    </li>
                                )
                            })}
                            <li className=" menu block group py-2 px-3 text-black rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0  relative md:p-0 ">
                                Pages
                                <ul className='submenu absolute  list-none z-50 p-10 top-full left-0 invisible opacity-0 group-hover:opacity-100 group-hover:visible bg-white' >
                                    <li className='pb-3'>
                                        <Link href={"/about"}>About Us</Link>
                                    </li>
                                    <li className='pb-3'>
                                        <Link href={"/cart"}>cart</Link>
                                    </li>
                                    <li className='pb-3'>checkout</li>
                                    <li className='pb-3 whitespace-nowrap'><Link href={"/faq"}>Frequently Questions</Link></li>
                                </ul>
                            </li>
                            <li>
                                <Link href={"/contact"} className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0  md:p-0 ">Contact</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            <nav
                className={`fixed top-0 left-0 w-full z-50 transition-transform duration-300 ease-in-out ${showNavbar ? 'translate-y-0' : '-translate-y-full'
                    } bg-white border border-gray-200`}
            >
                <div className="  p-4 ">
                    <div className=" flex items-center justify-center w-full mx-auto gap-7" id="navbar-default">

                        <div className=' '>
                            <img src="/Images/logo.png" alt="" className='h-7 ' />
                        </div>
                        <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 dark:border-gray-700">
                            <li>
                                <a href="#" className="block py-2 px-3 text-black rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:p-0">Home</a>
                            </li>
                            <li>
                                <a href="#" className="block py-2 px-3 text-black rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:p-0">About</a>
                            </li>
                            <li>
                                <a href="#" className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:p-0">Services</a>
                            </li>
                            <li>
                                <a href="#" className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:p-0">Pricing</a>
                            </li>
                            <li>
                                <a href="#" className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:p-0">Contact</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>


        </>
    )
}
