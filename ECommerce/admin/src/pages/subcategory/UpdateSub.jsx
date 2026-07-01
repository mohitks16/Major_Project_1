import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function UpdateSub() {

    const [editedData, setEditedData] = useState({})
    
      let paramsId = useParams().id
      console.log(paramsId)
    
      useEffect(() => {
        axios.get(`${import.meta.env.VITE_API_URL}subcategory/UpdateSub/fetch/${paramsId}`)
          .then((ress) => {
            setEditedData(ress.data.data)
          })
          .catch((error) => {
            console.error(error)
          })
      }, [paramsId])
      let editForm = (e) => {
        e.preventDefault() 
        axios.put(`${import.meta.env.VITE_API_URL}subcategory/UpdateSub/edit/${paramsId}`, e.target)
          .then((ress) => {
            // toast.success(ress.data.message)

            console.log(ress.data.message)
            // navigate("/dashboard/materials/ViewMaterial")
          })
          .catch((error) => {
            console.error(error)
          })
      }
  return (
     <>
            <div className='border border-gray-700 mt-10 mx-auto w-[1210px] rounded-[10px] '>

                <div className='py-3 px-5 bg-[#F1F5F9]  border-b rounded-[10px_10px_0px_0px] '>
                    <h1 className='text-[21px] font-bold  '  >
                        Update SubCategory
                    </h1>
                </div>
                {/* onSubmit={editForm} */}
                <form onSubmit={editForm} action="">
                    <div className='mx-5 my-3 '>

                        <h1 className='text-xl font-bold'>
                           Sub Category name
                        </h1>

                        <div class="w-full my-2">

                            {/* defaultValue={editedData.subCategoryName} */}
                            <input type="text" id="simple-search" defaultValue={editedData.subCategoryName} name='subCategoryName' className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='Category name ' required />
                        </div>

                        <h1 className='text-xl font-bold'>
                            Slug
                        </h1>
                        <div class="w-full my-2">
                            {/* defaultValue={editedData.slug} */}
                            <input type="text" id="simple-search" defaultValue={editedData.slug} name='slug' className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='Category name ' required />
                        </div>
                        <h1 className='text-xl font-bold'>
                            Order
                        </h1>
                        <div class="w-full my-2">
                            {/* defaultValue={editedData.order} */}
                            <input type="text" id="simple-search" defaultValue={editedData.order} name='order' className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='Order ' required />
                        </div>
                        <button type="submit" class="focus:outline-none text-white bg-purple-700 hover:bg-purple-800 focus:ring-4 focus:ring-purple-300 font-medium rounded-lg text-sm px-5 py-2.5 mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900">submit</button>
                    </div>
                </form>
            </div>
        </>
  )
}
