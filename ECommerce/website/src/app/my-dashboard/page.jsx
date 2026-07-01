"use client"
import React, { useState } from 'react'
import MyDashboard from '../tabbings/MyDashboard';
import Orders from '../tabbings/Orders';
import Addresses from '../tabbings/Addresses';
import MyProfile from '../tabbings/MyProfile';
import ChangePassword from '../tabbings/ChangePassword';

export default function page() {

    const [activeTab, setActiveTab] = useState('MyDashboard');

    const tabs = [
        { key: 'MyDashboard', label: 'My Dashboard' },
        { key: 'Orders', label: 'Orders' },
        { key: 'Addresses', label: 'Addresses' },
        { key: 'MyProfile', label: 'My Profile' },
        { key: 'ChangePassword', label: 'Change Password' },
        { key: 'Logout', label: 'Logout' },
    ];
    return (
        <div className="max-w-[1320px] mx-auto mt-20 flex">
            {/* Tabs */}
            <div className="w-[20%] flex flex-col space-y-2">
                {tabs.map(tab => (
                    <button
                        key={tab.key}
                        onClick={() => setActiveTab(tab.key)}
                        className={`text-black text-left px-4 py-2 border border-black transition-colors duration-200 ${activeTab === tab.key ? 'border-[#C09578] text-[#C09578]' : ''
                            } hover:text-[#C09578] hover:border-[#C09578]`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div className="w-[80%] pl-10">
                {activeTab === 'MyDashboard' && <MyDashboard />}
                {activeTab === 'Orders' && <Orders />}
                {activeTab === 'Addresses' && <Addresses />}
                {activeTab === 'MyProfile' && <MyProfile />}
                {activeTab === 'ChangePassword' && <ChangePassword />}
                {activeTab === 'Logout' && (
                    <button className="px-4 py-2 border border-black text-black hover:text-[#C09578] hover:border-[#C09578]">
                        Logout
                    </button>
                )}
            </div>
        </div>
    )
}
