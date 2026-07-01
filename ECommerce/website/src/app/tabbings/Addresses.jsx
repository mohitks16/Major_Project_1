import React from 'react'

export default function Addresses() {
  return (
    <div className="space-y-10">
    <h2 className="text-2xl font-semibold">Addresses</h2>

    {/* Billing Address */}
    <form className="space-y-4">

    <h3 className="text-xl font-semibold">Billing Address</h3>
      <h3 className='text-[17px] my-0.5'>Billing Name</h3>
      <input type="text" placeholder="Billing Email" name='billingName' className="w-full p-2 border border-gray-300 rounded" />
      <h3 className='text-[17px] my-0.5'>Billing Email</h3>
      <input type="text" name='billingEmail' placeholder="Billing Name" className="w-full p-2 border border-gray-300 rounded" />
      <h3 className='text-[17px] my-0.5'>Billing Mobile Number</h3>
      <input type="text" name='billingNumber' placeholder="Billing Mobile Number" className="w-full p-2 border border-gray-300 rounded" />
      <h3 className='text-[17px] my-0.5'>Country</h3>
      <input type="text" name='billingCountry' placeholder="billingCountry" className="w-full p-2 border border-gray-300 rounded" />
      <h3 className='text-[17px] my-0.5'>State</h3>
      <input type="text" name='billingState' placeholder="State" className="w-full p-2 border border-gray-300 rounded" />
      <h3 className='text-[17px] my-0.5'>Billing pincode</h3>
      <input type="text" name='billingPincode' placeholder="City" className="w-full p-2 border border-gray-300 rounded" />

      
      <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Update</button>
    </form>
  </div>
  )
}
