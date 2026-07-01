import React from 'react'

export default function Orders() {
  return (
    <div>
    <h2 className="text-2xl font-semibold mb-4">Orders</h2>
    <table className="w-full border border-gray-300">
      <thead>
        <tr className="bg-gray-100">
          <th className="p-2 border">Order No.</th>
          <th className="p-2 border">Date</th>
          <th className="p-2 border">Status</th>
          <th className="p-2 border">Total</th>
          <th className="p-2 border">Actions</th>
        </tr>
      </thead>
      <tbody>
        {/* Sample row */}
        <tr>
          <td className="p-2 border">#12345</td>
          <td className="p-2 border">2025-09-01</td>
          <td className="p-2 border">Delivered</td>
          <td className="p-2 border">₹2,500</td>
          <td className="p-2 border"><button className="text-blue-500">View</button></td>
        </tr>
      </tbody>
    </table>
  </div>
  )
}
