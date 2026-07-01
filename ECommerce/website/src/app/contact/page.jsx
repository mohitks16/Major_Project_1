import React from 'react'
import BreadCrum from '../common/BreadCrum'
import { FaRegAddressBook } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";



export default function page() {
    return (
        <>
            <BreadCrum />
            <div className="max-w-[1240px] mx-auto overflow-hidden">
                <div className=" flex  ">
                    <iframe
                        className=" top-0 left-0 w-full h-[400px] "
                        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7155.251016816475!2d73.030606!3d26.273815!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39418c5b1dfafdd7%3A0xf992fd41c21a238e!2sLaxmi%20Dairy%20%26%20Provision%20Store!5e0!3m2!1sen!2sin!4v1753255570040!5m2!1sen!2sin"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </div>


            <div className="max-w-[1240px] mx-auto mt-20 overflow-hidden">
                <div className='flex gap-10'>
                    <div className='w-[50%]'>
                        <h1 className='font-bold text-2xl pb-5 border-b border-gray-300'>Contact Us</h1>
                        <div className='flex gap-3 border-b border-gray-300 items-center mt-5 pb-5 ' >
                            <div><FaRegAddressBook className='text-[#5A5A5A]' /></div>
                            <div><p>Address : Claritas est etiam processus dynamicus</p></div>
                        </div>
                        <div className='flex gap-3 border-b border-gray-300 items-center mt-5 pb-5 ' >
                            <div><FaPhoneAlt className='text-[#5A5A5A]' /></div>
                            <div><p> 98745612330</p></div>
                        </div>
                        <div className='flex gap-3 border-b border-gray-300 items-center mt-5 pb-5 ' >
                            <div><IoIosMail className='text-[#5A5A5A]' /></div>
                            <div><p> furnitureinfo@gmail.com</p></div>
                        </div>
                    </div>
                    <div className=' w-[50%] '>
                        <h1 className='font-bold text-2xl'>Tell us your question</h1>
                        <form>
                            <div class="my-5">
                                <label for="email" class="block mb-2 text-sm font-medium ">Your Name (required) </label>
                                <input type="name" id="name" class=" border  border-gray-300 text-sm   block w-full p-2.5 " placeholder="Enter the name" required />
                            </div>
                            <div class="mb-5">
                                <label for="email" class="block mb-2 text-sm font-medium ">Your Email (required)</label>
                                <input type="email" id="email" class=" border  border-gray-300 text-sm   block w-full p-2.5 " placeholder="Enter Email" required />
                            </div>
                            <div class="mb-5">
                                <label for="number" class="block mb-2 text-sm font-medium ">Your Mobile Number (required)</label>
                                <input type="number" id="email" class=" border  border-gray-300 text-sm   block w-full p-2.5 " placeholder="Enter Number" required />
                            </div>
                            <div class="mb-5">
                                <label for="name" class="block mb-2 text-sm font-medium ">Subject</label>
                                <input type="name" id="email" class=" border  border-gray-300 text-sm   block w-full p-2.5 " placeholder="Enter Subject" required />
                            </div>
                            <div class="mb-5">
                                <label for="name" class="block mb-2 text-sm font-medium ">Your Message</label>
                                <textarea
                                    id="commentInput"
                                    class="w-full h-32 p-2 border border-gray-300 rounded resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Write your comment here..."
                                ></textarea></div>
                            <button type="submit" class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Submit</button>
                        </form>

                    </div>

                </div>
            </div>

        </>

    )
}
