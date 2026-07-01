import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { MdDelete, MdEdit } from "react-icons/md";
import { Link } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';


export default function ViewColor() {


  let [store, setStore] = useState([])
  const displayData = () => {
    axios.get(`${import.meta.env.VITE_API_URL}color/view`)
      .then((ress) => {
        setStore(ress.data.data)
      })
      .catch((error) => {
        console.error(error)
      })
  }



    const UpdateStatus = (id)=>{
    axios.put(`${import.meta.env.VITE_API_URL}color/statusUpdate/${id}`)
    .then((ress)=>{
      console.log(ress.data)
      displayData()
    })
     .catch((error) => {
        console.error(error)
      })
  }


//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////SINGLE DELETE WORK////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  const singleDeleteWork = (id) => {
    axios.delete(`${import.meta.env.VITE_API_URL}color/single-delete/${id}`)
      .then((ress) => {
        console.log(id)
        displayData()
        // toast.success(ress.data.message)
      })
      .catch((error) => {
        console.error(error)
      })
  }
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////MULTIPLE DELETE WORK////////////////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  let [inputsStore, setInputsStore] = useState([])
  console.log(inputsStore)
  let selectedInput = (e) => {
    let { value, checked } = e.target;
    if (checked == true) {
      setInputsStore([...inputsStore, value])
    } else {
      let newArray = inputsStore.filter((v) => {
        return v != value
      })
      setInputsStore(newArray)
    }
  }


  let multipleDelete = () => {
    axios.post(`${import.meta.env.VITE_API_URL}color/multiple-delete`, inputsStore)
      .then((ress) => {
        displayData()
      })
      .catch((error) => {
        console.error(error)
      })
  }

  useEffect(() => {
    displayData()
  }, [])

  return (
    <>
      <div className='mt-5 h-[500px] overflow-y-scroll' >
        <ToastContainer />

        <div className='border border-gray-500 px-5 w-[95%] rounded-lg mx-auto flex justify-between  py-8 bg-[#F1F5F9]'>
          <div>
            <p className='text-2xl font-bold'>
              View Color
            </p>
          </div>
          <div className='flex justify-between'>
            {/* onClick={toggleBox}  */}
            <button type="button" class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">Search</button>
            <button onClick={multipleDelete} type="button" class="focus:outline-none text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900">multiple delete</button>
          </div>

        </div>
        <div className='mt-5 w-[95%] mx-auto'>
          <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
            <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
              <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" class="p-4">
                    <div class="flex items-center">
                      <input id="checkbox-all-search" type="checkbox" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                      <label for="checkbox-all-search" class="sr-only">checkbox</label>
                    </div>
                  </th>
                  <th scope="col" class="px-6 py-3">
                    color Name
                  </th>
                  <th scope="col" class="px-6 py-3">
                    color code
                  </th>
                  <th scope="col" class="px-6 py-3">
                    preview
                  </th>
                  <th scope="col" class="px-6 py-3">
                    order
                  </th>
                  <th scope="col" class="px-6 py-3">
                    status
                  </th>
                  <th scope="col" class="px-6 py-3">
                    Delete
                  </th>
                  <th scope="col" class="px-6 py-3">
                    Action
                  </th>

                </tr>
              </thead>
              <tbody>
                {store.length > 0
                  ?
                  store.map((v) => {
                    return (
                      <>

                        <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
                          <td class="w-4 p-4">
                            <div class="flex items-center">

                              <input value={v._id} onChange={(e) => selectedInput(e)} id="checkbox-table-search-1" type="checkbox" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                              <label for="checkbox-table-search-1" class="sr-only">checkbox</label>
                            </div>
                          </td>
                          <td class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                            {v.colorName}
                          </td>

                          <td class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                            {v.colorCode}
                          </td>

                          <td class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                            <div className='w-20 h-10 ' style={{backgroundColor:`${v.colorCode}`}}  >

                            </div>
                          </td>

                          <td class="px-6 py-4">
                            {v.order}
                          </td>

                          <td>
                            {v.status == true
                              ?
                              <div  onClick={()=>UpdateStatus(v._id)} className='px-4 py-3 bg-yellow-100 rounded-lg text-black text-2xl font-bold text-center flex justify-center items-center'>
                                Active
                              </div>
                              :
                              <div  onClick={()=>UpdateStatus(v._id)} className='px-4 py-3 bg-orange-500 rounded-lg text-black text-2xl font-bold text-center flex justify-center items-center'>
                                Inactive
                              </div>
                            }
                          </td>

                          <td class="px-6 py-4 ">



                            <button onClick={() => singleDeleteWork(v._id)} className='w-[50px] h-[50px] rounded-[50px] bg-red-500 text-2xl flex justify-center items-center font-bold text-center  '>
                              <MdDelete />
                            </button>
                          </td>

                          <td class="px-6 py-4 ">
                            <Link to={`/dashboard/Color/Updatecolor/${v._id}`} >
                              <button className='w-[50px] h-[50px] rounded-[50px] bg-blue-700 text-2xl flex justify-center items-center font-bold text-center  '>
                                <MdEdit />
                              </button>
                            </Link>
                          </td>
                        </tr>

                      </>

                    )
                  })
                  :
                  " please wait .... "
                }


              </tbody>
            </table>
          </div>

        </div>
      </div>


    </>
  )
}
