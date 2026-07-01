'use client'
import React, { useContext, useEffect, useState } from 'react'
import BreadCrum from '../common/BreadCrum'
import axios from 'axios'
import Cookies from 'js-cookie'
import { Econtext } from '../utility/WebsiteContext'
import Link from 'next/link'

export default function page() {

    let [storeCart, setCart] = useState([])
    let { totalAmount, setTotalAmount } = useContext(Econtext)

    useEffect(() => {
        axios.get(`${process.env.NEXT_PUBLIC_URL}cart/view`,
            { headers: { "Auth": `Bearer ${Cookies.get("monsta-token")}` } }
        )
            .then((ress) => {
                setCart(ress.data.data.items)
                setTotalAmount(ress.data.totalAmount)
                console.log(ress.data.totalAmount)  
            })
            .catch((error) => {
                console.error(error)
            })
    }, [])

    return (
        <>
            <BreadCrum />
            <div className='w-full px-10'>
                <table class=" w-full border border-gray-300 text-center">
                    <thead class="bg-gray-100">
                        <tr>
                            <th class="border px-4 py-2">Delete</th>
                            <th class="border px-4 py-2">Image</th>
                            <th class="border px-4 py-2">Product</th>
                            <th class="border px-4 py-2">Price</th>
                            <th class="border px-4 py-2">Quantity</th>
                            <th class="border px-4 py-2">Total</th>
                        </tr>
                    </thead>
                    <tbody>

                        {
                            storeCart.length > 0
                                ?
                                storeCart.map((v) => {
                                    return (
                                        <>
                                            <tr>
                                                <td class="border px-4 py-2">
                                                    <div class="flex justify-center items-center">
                                                        🗑️
                                                    </div>
                                                </td>
                                                <td class="border px-4 py-2">
                                                    <div class="flex justify-center items-center">
                                                        <img src="/Images/Component1_2.jpg" alt="Product Image" class="max-h-[100px] object-contain" />
                                                    </div>
                                                </td>
                                                <td class="border px-4 py-2">
                                                    {v.productName}
                                                </td>
                                                <td class="border px-4 py-2">
                                                    Rs. {v.price}
                                                </td>
                                                <td class="border px-4 py-2">
                                                    {v.quantity}
                                                </td>
                                                <td class="border px-4 py-2">
                                                    Rs. 54,000
                                                </td>
                                            </tr>
                                        </>
                                    )
                                })
                                :
                                "Please wait "
                        }

                    </tbody>
                </table>
                <div class="flex justify-end mt-4">
                    <button type="button" class="text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700">Update Cart</button>
                </div>

                <div className='grid grid-cols-2  gap-[5%] mx-auto  mt-5  ' >
                    <div className='border border-gray-300 '>
                        <div className='border-b-2 bg-black text-2xl font-bold text-white px-5 py-2 '>Coupons  </div>
                        <div className='mx-5 text-gray-400 mt-3 ' > Enter a coupon if you have   </div>
                        <form className='mx-5 text-gray-400 my-3  flex gap-[20px] ' >
                            <input type="text" placeholder='enter your coupon here ' className='border px-5 py-2  border-gray-300' />
                            <button className='px-5 py-2  bg-black text-white font-bold ' >
                                submit
                            </button>
                        </form>

                    </div>
                    <div className='border border-gray-300 '>
                        <div className='border-b-2 bg-black text-2xl font-bold text-white px-5 py-2 '>Cart Totals  </div>
                        <form action="">
                            <div className='flex justify-between mx-5 ' >

                                <div>
                                    <p className='font-bold my-2 ' >Subtotal</p>
                                    <p className='font-bold my-2 ' >Discount</p>
                                    <p className='font-bold my-2 ' >Total</p>
                                </div>
                                <div>
                                    <p className='font-bold my-2 ' >Rs.{totalAmount}</p>
                                    <p className='font-bold my-2 ' >Rs.0</p>
                                    <p className='font-bold my-2 ' >Rs.{totalAmount}</p>
                                </div>
                            </div>

                            <div className='flex justify-end' >
                                <Link href={"/checkout"}>
                                    <div className='px-5 py-2 m-3  bg-black text-white font-bold ' >
                                        submit
                                    </div>
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

