'use client'
import React, { useContext } from 'react'
import { Econtext } from '../utility/WebsiteContext'

export default function page() {

let {totalAmount , setTotalAmount} = useContext(Econtext)

    return (
        <div className='max-w-[70%] mx-auto ' >
            <form action="">
                <div className='flex gap-[40px] mt-5 ' >
                    <div className='w-1/2 border-2 self-start  ' >
                        <div className='text-white px-2 py-2 font-bold bg-black ' >
                            BILLING DETAILS
                        </div>
                        <div className='px-5' >

                            <div className='flex gap-[10%] ' >
                                <div className='w-[40%]'>
                                    <p>Name</p>
                                    <input type="text" className='px-5 py-1.5 my-1 border-2 border-gray-300 ' />
                                </div>
                                <div className='w-[40%]' >
                                    <p>Mobile Number</p>
                                    <input type="text" className='px-5 py-1.5 my-1 border-2 border-gray-300' />
                                </div>
                            </div>

                            <div className='flex mt-2 gap-[10%] ' >
                                <div className='w-[40%]'>
                                    <p>Billing Name</p>
                                    <input type="text" className='px-5 py-1.5 my-1 border-2 border-gray-300 ' />
                                </div>
                                <div className='w-[40%]' >
                                    <p>Billing Email</p>
                                    <input type="text" className='px-5 py-1.5 my-1 border-2 border-gray-300' />
                                </div>
                            </div>

                            <div className='  mt-2 ' >
                                <p>Billing Mobile Number</p>
                                <input type="text" className=' w-full px-2 py-1.5 my-1 border-2 border-gray-300' />
                            </div>

                            <div className='  mt-2 ' >
                                <p>Billing  Address</p>
                                <input type="text" className=' w-full px-2 py-1.5 my-1 border-2 border-gray-300' />
                            </div>

                            <div className='  mt-2 ' >
                                <p>Country</p>
                                <input type="text" className=' w-full px-2 py-1.5 my-1 border-2 border-gray-300' />
                            </div>
                            <div className='flex my-2 gap-[10%] ' >
                                <div className='w-[40%]'>
                                    <p>State</p>
                                    <input type="text" className='px-5 py-1.5 my-1 border-2 border-gray-300 ' />
                                </div>
                                <div className='w-[40%]' >
                                    <p>City</p>
                                    <input type="text" className='px-5 py-1.5 my-1 border-2 border-gray-300' />
                                </div>
                            </div>
                        </div>

                    </div>
                    <div className='border-2 w-1/2 self-start  ' >
                        <div className='text-white px-2 py-2 font-bold bg-black ' >
                            YOUR ORDER
                        </div>

                        <div className='px-10 py-5' >
                            <div className='flex justify-between  ' >
                                <div>
                                    <p>Product</p>
                                    <p>Cart Subtotal</p>
                                    <p> Discount </p>
                                    <p> Order Total </p>
                                </div>
                                <div>
                                    <p>Total</p>
                                    <p> Rs.{totalAmount} </p>
                                    <p> Rs. 0</p>
                                    <p> Rs.{totalAmount} </p>
                                </div></div>
                        </div>

                    </div>


                </div>
                <div className='flex justify-end'>
                    <button  className='px-5 py-2 text-white  font-bold text-center bg-[#C09578] ' > Place Order </button>

                </div>

            </form>



        </div>
    )
}
