import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

export default function UpdateColor() {

  let ParamsId = useParams().id
  console.log(ParamsId)
  const [showOriginalData , setOriginalData] = useState({})

  console.log(showOriginalData)

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}Color/UpdateColor/fetch/${ParamsId}`)
      .then((ress) => {
        setOriginalData(ress.data.data)
      })
      .catch((error) => {
        console.error(error)
      })
  }, [ParamsId])
  
  let navigate=useNavigate()

  let editForm = (e) => {
    e.preventDefault()


    axios.put(`${import.meta.env.VITE_API_URL}Color/UpdateColor/Edit/${ParamsId}`, e.target)
      .then((ress) => {
        // toast.success(ress.data.message)
        console.log(ress.data.message)
        // navigate("/dashboard/Color/ViewColor")
      })
      .catch((error) => {
        console.error(error)
      })
  }
  
  return (

    <>

      <div>

        <div className='border border-gray-700 mt-10 mx-auto w-[1210px] rounded-[10px] '>

          <div className='py-3 px-5 bg-[#F1F5F9]  border-b rounded-[10px_10px_0px_0px] '>
            <h1 className='text-[21px] font-bold  '  >
              Update colors
            </h1>
          </div>
          <form onSubmit={editForm} action="">
            <div className='mx-5 my-3 '>

              <h1 className='text-xl font-bold'>
                Color name
              </h1>

              <div class="w-full my-2">
                <input type="text" id="simple-search" defaultValue={showOriginalData.colorName} name='colorName' className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='Material name ' required />
              </div>

              <h1 className='text-xl font-bold'>
                Color code
              </h1>

              <div class="w-full my-2">
                <input type="text" id="simple-search" defaultValue={showOriginalData.colorCode} name='colorCode' className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='Material name ' required />
              </div>

              <h1 className='text-xl font-bold'>
                Order
              </h1>

              <div class="w-full my-2">
                <input type="text" id="simple-search" defaultValue={showOriginalData.order} name='order' className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='Order ' required />
              </div>

              <button type="submit" class="focus:outline-none text-white bg-purple-700 hover:bg-purple-800 focus:ring-4 focus:ring-purple-300 font-medium rounded-lg text-sm px-5 py-2.5 mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900">Update Color</button>

            </div>
          </form>
        </div>

      </div>


    </>
  )
}
