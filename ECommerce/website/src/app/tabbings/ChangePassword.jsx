import React from 'react'

export default function ChangePassword() {
    return (
        <div>
            <form className="space-y-4">
                <h2 className="text-2xl font-semibold mb-4">Change Password</h2>
                {['Current Password', 'New Password', 'Confirm Password'].map(label => (
                    <input key={label} type="password" placeholder={label} className="w-full p-2 border border-gray-300 rounded" />
                ))}
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Update</button>
            </form>
        </div>
    )
}
