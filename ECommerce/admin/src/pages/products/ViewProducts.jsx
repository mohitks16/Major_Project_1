import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { MdDelete, MdEdit } from 'react-icons/md'
import { Link } from 'react-router-dom'

export default function ViewProducts() {
  let [store, setStore] = useState([])

  const displayProduct = () => {
    axios
      .get(`${import.meta.env.VITE_API_URL}product/viewProduct`)
      .then((ress) => {
        setStore(ress.data.data)
      })
      .catch((error) => {
        console.error(error)
      })
  }


  const singleDeleteWork = (id) => {
    axios.delete(`${import.meta.env.VITE_API_URL}product/single-delete/${id}`)
    .then((ress)=>{
      console.log(ress.message)
      displayProduct()
    })
    .catch((error)=>{
      console.error(error)
    })
  }
  // console.log(store)

  useEffect(() => {
    displayProduct()
  }, [])

  return (
    <div className="mt-5 overflow-x-hidden">
      <div className="border border-gray-500 px-5 w-[95%] rounded-lg mx-auto flex justify-between py-8 bg-[#F1F5F9]">
        <p className="text-2xl font-bold"> View Category </p>
        <div> buttons </div>
      </div>

      <div className="mt-5 w-[95%] mx-auto ">
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
          <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" className="p-4">
                  <div className="flex items-center">
                    <input
                      id="checkbox-all-search"
                      type="checkbox"
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <label
                      htmlFor="checkbox-all-search"
                      className="sr-only"
                    >
                      checkbox
                    </label>
                  </div>
                </th>
                <th scope="col" className="px-6 py-3">
                  Product Name
                </th>
                <th scope="col" className="px-6 py-3">
                  Parent category
                </th>
                <th scope="col" className="px-6 py-3">
                  Sub Category / Sub Sub Category
                </th>
                <th scope="col" className="px-6 py-3">
                  material
                </th>
                <th scope="col" className="px-6 py-3">
                  color
                </th>
                <th scope="col" className="px-6 py-3">
                  order
                </th>
                <th scope="col" className="px-6 py-3">
                  Front image
                </th>
                <th scope="col" className="px-6 py-3">
                  Status
                </th>
                <th scope="col" className="px-6 py-3">
                  slug
                </th>
                <th scope="col" className="px-6 py-3">
                  delete
                </th>
                <th scope="col" className="px-6 py-3">
                  edit
                </th>
              </tr>
            </thead>

            <tbody>
              {store.length > 0 ? (
                store.map((v) => {
                  return (
                    <tr
                      key={v._id}
                      className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
                    >
                      <td className="w-4 p-4">
                        <div className="flex items-center">
                          <input
                            id="checkbox-table-search-1"
                            type="checkbox"
                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                          />
                          <label
                            htmlFor="checkbox-table-search-1"
                            className="sr-only"
                          >
                            checkbox
                          </label>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                        {v.productName}
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                        {v.parentCategory.parentCategoryName}
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                        {v.subCategory.subCategoryName}/
                        {v.subsubCategory.subsubCategoryName}
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                        {v.material.materialName}
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                        <div
                          className="w-20 h-10"
                          style={{
                            backgroundColor: `${v.color.colorCode}`,
                          }}
                        ></div>
                      </td>
                      <td className="px-6 py-4">{v.order}</td>
                      <td className="px-6 py-4">
                        <img className="h-10 w-10" alt="" />
                      </td>
                      <td>
                        <div className="px-4 py-3 bg-yellow-100 rounded-lg text-black text-2xl font-bold text-center flex justify-center items-center">
                          Active
                        </div>
                      </td>
                      <td className="px-6 py-4"></td>
                      <td className="px-6 py-4 ">
                        <button onClick={() => singleDeleteWork(v._id)} className="w-[50px] h-[50px] rounded-[50px] bg-red-500 text-2xl flex justify-center items-center font-bold text-center ">
                          <MdDelete />
                        </button>
                      </td>
                      <td className="px-6 py-4 ">
                        <Link to={`/dashboard/colors/Updatecolor/`}>
                          <button className="w-[50px] h-[50px] rounded-[50px] bg-blue-700 text-2xl flex justify-center items-center font-bold text-center ">
                            <MdEdit />
                          </button>
                        </Link>
                      </td>
                    </tr>
                  )
                })
              ) : (
                'please wait '
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
