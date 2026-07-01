import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'

export default function UpdateMaterial() {

  const [editedData, setEditedData] = useState({})

  let paramsId = useParams().id
  console.log(paramsId)

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}material/UpdateMaterial/fetch/${paramsId}`)
      .then((ress) => {
        setEditedData(ress.data.data)
      })
      .catch((error) => {
        console.error(error)
      })
  }, [paramsId])

  let navigate=useNavigate()

  let editForm = (e) => {
    e.preventDefault()


    axios.put(`${import.meta.env.VITE_API_URL}material/UpdateMaterial/edit/${paramsId}`, e.target)
      .then((ress) => {
        toast.success(ress.data.message)
        console.log(ress.data.message)
        navigate("/dashboard/materials/ViewMaterial")
      })
      .catch((error) => {
        console.error(error)
      })
  }



  return (
    <>
      <ToastContainer />


      <div>


        <div className='border border-gray-700 mt-10 mx-auto w-[1210px] rounded-[10px] '>

          <div className='py-3 px-5 bg-[#F1F5F9]  border-b rounded-[10px_10px_0px_0px] '>
            <h1 className='text-[21px] font-bold  '  >
              Update Materials
            </h1>
          </div>
          <form onSubmit={editForm} action="">
            <div className='mx-5 my-3 '>

              <h1 className='text-xl font-bold'>
                Category name
              </h1>

              <div class="w-full my-2">
                <input type="text" defaultValue={editedData.materialName} id="simple-search" name='materialName' className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='Material name ' required />
              </div>

              <h1 className='text-xl font-bold'>
                Order
              </h1>

              <div class="w-full my-2">
                <input type="text" id="simple-search" defaultValue={editedData.order} name='order' className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='Order ' required />
              </div>

              <button type="submit" class="focus:outline-none text-white bg-purple-700 hover:bg-purple-800 focus:ring-4 focus:ring-purple-300 font-medium rounded-lg text-sm px-5 py-2.5 mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900">submit</button>

            </div>
          </form>
        </div>

      </div>



    </>
  )
}
