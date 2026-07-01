import React, { useContext, useState } from 'react'
import { AdminContext } from '../contextwork/Context';

export default function MainProfile() {

    const [activeTab, setActiveTab] = useState("profile"); // "profile" | "password"
       let {showprofile}=useContext(AdminContext)
       console.log(showprofile)


    return (
        <div  >
            <div className=' grid grid-cols-[30%_70%] gap-15  w-[1100px] mx-auto'>

                <div className='mt-10 text-center shadow-xl p-10 rounded-xl'>
                    <div className='w-[80px] h-[80px] mx-auto '>
                        <img
                            className='rounded-full w-full h-full object-cover'
                            src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/users/59c32aee-61e4-4868-b27c-e9339ab54e9a-1670132624.jpg"
                            alt=""
                        />

                        <p className='mt-3'>Admin</p>

                    </div>

                    <div className='bg-[#F6F9FD] mt-10 p-5 rounded-xl shadow-md w-[250px] mx-auto'>
                        <h1 className='font-bold'>Contact Information</h1>
                        <p className='mt-5'>name - {showprofile.name}</p>
                        <p className='mt-5'>Phone - {showprofile.phone}</p>
                        <p className='mt-5'>Email - {showprofile.email}</p>
                    </div>
                </div>

                <div className='rounded-3xl ' >

                    <div className="max-w-2xl mx-auto mt-10 p-6 border rounded-xl shadow-md bg-white">
                        {/* Tabs */}
                        <div className="flex border-b mb-6">
                            <button
                                onClick={() => setActiveTab("profile")}
                                className={`px-4 py-2 font-semibold ${activeTab === "profile"
                                        ? "text-blue-600 border-b-2 border-blue-600"
                                        : "text-gray-500 hover:text-blue-600"
                                    }`}
                            >
                                Edit Profile
                            </button>
                            <button
                                onClick={() => setActiveTab("password")}
                                className={`px-4 py-2 font-semibold ${activeTab === "password"
                                        ? "text-green-600 border-b-2 border-green-600"
                                        : "text-gray-500 hover:text-green-600"
                                    }`}
                            >
                                Change Password
                            </button>
                        </div>

                        {/* Edit Profile Form */}
                        {activeTab === "profile" && (
                            <div className="space-y-6">
                                <form className="space-y-4">
                                    <div>
                                        <label className="block font-medium mb-1">Choose Image</label>
                                        <input type="file" className="w-full border rounded px-3 py-2" />
                                    </div>
                                    <div>
                                        <label className="block font-medium mb-1">Name</label>
                                        <input
                                            type="text"
                                            className="w-full border rounded px-3 py-2"
                                            placeholder="Your name"
                                        />
                                    </div>
                                    <div>
                                        <label className="block font-medium mb-1">Email</label>
                                        <input
                                            type="email"
                                            className="w-full border rounded px-3 py-2"
                                            placeholder="you@example.com"
                                        />
                                    </div>
                                    <div>
                                        <label className="block font-medium mb-1">Mobile Number</label>
                                        <input
                                            type="tel"
                                            className="w-full border rounded px-3 py-2"
                                            placeholder="+91 9876543210"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                                    >
                                        Submit
                                    </button>
                                </form>
                            </div>
                        )}

                        {/* Change Password Form */}
                        {activeTab === "password" && (
                            <div className="space-y-6">
                                <form className="space-y-4">
                                    <div>
                                        <label className="block font-medium mb-1">Current Password</label>
                                        <input
                                            type="password"
                                            className="w-full border rounded px-3 py-2"
                                        />
                                    </div>
                                    <div>
                                        <label className="block font-medium mb-1">New Password</label>
                                        <input
                                            type="password"
                                            className="w-full border rounded px-3 py-2"
                                        />
                                    </div>
                                    <div>
                                        <label className="block font-medium mb-1">Confirm Password</label>
                                        <input
                                            type="password"
                                            className="w-full border rounded px-3 py-2"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                                    >
                                        Update Password
                                    </button>
                                </form>
                            </div>
                        )}
                    </div>

                </div>
            </div>

        </div>
    )
}
