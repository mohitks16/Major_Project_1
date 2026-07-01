"use client"
import axios from 'axios';
import React, { useState } from 'react'
import ColorPicker from 'react-pick-color';



export default function AddColor() {

  let saveForm = (e) => {
    e.preventDefault()
    let formObj = new FormData(e.target)
    formObj.append("colorCode", color)

    axios.post(`${import.meta.env.VITE_API_URL}color/add`, formObj)
      .then((ress) => {
        console.log(ress)
        console.log("api hits ")
      })
      .catch((error) => {
        console.error(error)
      })
  }
  const [color, setColor] = useState('#fff');

  console.log(color)

  return (
   <div className="flex justify-center mt-10">
  <div className="w-full max-w-4xl border border-gray-300 rounded-xl shadow-sm bg-white">

    {/* Header */}
    <div className="bg-slate-100 border-b rounded-t-xl px-6 py-4">
      <h1 className="text-2xl font-bold text-gray-800">
        Add Colors
      </h1>
    </div>

    {/* Form */}
    <form onSubmit={saveForm} className="p-6 space-y-6">

      {/* Color Name */}
      <div>
        <label
          htmlFor="colorName"
          className="block text-lg font-semibold text-gray-700 mb-2"
        >
          Color Name
        </label>

        <input
          type="text"
          id="colorName"
          name="colorName"
          placeholder="Enter color name"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          required
        />
      </div>

      {/* Color Picker */}
      <div>
        <label className="block text-lg font-semibold text-gray-700 mb-3">
          Color Picker
        </label>

        <ColorPicker
          color={color}
          onChange={(color) => setColor(color.hex)}
        />
      </div>

      {/* Order */}
      <div>
        <label
          htmlFor="order"
          className="block text-lg font-semibold text-gray-700 mb-2"
        >
          Order
        </label>

        <input
          type="number"
          id="order"
          name="order"
          placeholder="Enter display order"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          required
        />
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <button
          type="submit"
          className="bg-purple-700 hover:bg-purple-800 text-white font-medium rounded-lg px-6 py-3 transition duration-200 focus:outline-none focus:ring-4 focus:ring-purple-300"
        >
          Submit
        </button>
      </div>

    </form>
  </div>
</div>
  )
}
