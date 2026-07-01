import React from 'react'

export default function MyProfile() {
    return (
        <div>
            <form className="space-y-4">
                <h2 className="text-2xl font-semibold mb-4">My Profile</h2>
                <div className="flex space-x-4">
                    <label><input type="radio" name="title" value="Mr" /> Mr</label>
                    <label><input type="radio" name="title" value="Mrs" /> Mrs</label>
                </div>
                {['Name', 'Mobile', 'Email', 'Address'].map(label => (
                    <input key={label} type="text" placeholder={label} className="w-full p-2 border border-gray-300 rounded" />
                ))}
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Update</button>
            </form>
        </div>
    )
}
