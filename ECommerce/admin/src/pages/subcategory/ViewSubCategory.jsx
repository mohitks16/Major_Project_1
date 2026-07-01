import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { MdDelete, MdEdit } from 'react-icons/md'
import { Link } from 'react-router-dom'

export default function ViewSubCategory() {
  let [Filepath , setfilepath] = useState([])
  let [store, setStore] = useState([])
  const displayData = () => {
    axios.get(`${import.meta.env.VITE_API_URL}subCategory/view`)
      .then((ress) => {
        setStore(ress.data.data)
        setfilepath(ress.data.filepath)
        console.log(ress.data)

      })
      .catch((error) => {
        console.error(error)
      })

  }

  
    const singleDeleteWork = (id) => {
    axios.delete(`${import.meta.env.VITE_API_URL}subcategory/single-delete-subCategory/${id}`)
      .then((ress) => {
        console.log(id)
        displayData()
        toast.success(ress.data.message)
      })
      .catch((error) => {
        console.error(error)
      })
  }
  
  
    useEffect(() => {
      displayData()
    }, [])



    console.log(store)


  return (
  <div className='mt-5 ' >

        <div className='border border-gray-500 px-5 w-[95%] rounded-lg mx-auto flex justify-between  py-8 bg-[#F1F5F9]'>
          <p className='text-2xl font-bold'>
            View Category
          </p>
          <div>
            buttons
          </div>

        </div>
        <div className='mt-5 w-[95%] mx-auto h-[450px] overflow-y-scroll '>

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
                   Sub category Name
                  </th>
                  <th scope="col" class="px-6 py-3">
                    Parent category name
                  </th>
                  <th scope="col" class="px-6 py-3">
                    order
                  </th>
                  <th scope="col" class="px-6 py-3">
                    image
                  </th>
                  <th scope="col" class="px-6 py-3">
                    Status
                  </th>

                  <th scope="col" class="px-6 py-3">
                    slug
                  </th>

                  <th scope="col" class="px-6 py-3">
                    delete
                  </th>
                  <th scope="col" class="px-6 py-3">
                    edit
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

                              {/* onChange={(e) => selectedInput(e)} */}


                              {/* value={v._id} */}
                              <input id="checkbox-table-search-1" type="checkbox" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                              <label for="checkbox-table-search-1" class="sr-only">checkbox</label>
                            </div>
                          </td>
                          <td class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                            {v.subCategoryName}
                          </td>

                            <td class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                            {v.parentCategory.parentCategoryName}
                          </td>

                          <td class="px-6 py-4">
                            {v.order}
                          </td>

                          <td class="px-6 py-4">

                            <img src={Filepath+v.subCategoryImage} className='h-10 w-10 ' alt="" />
                            {/* {v.image} */}

                          </td>

                          <td>
                            {v.status == true
                              ?
                              <div className='px-4 py-3 bg-yellow-100 rounded-lg text-black text-2xl font-bold text-center flex justify-center items-center'>
                                Active
                              </div>
                              :
                              <div className='px-4 py-3 bg-orange-500 rounded-lg text-black text-2xl font-bold text-center flex justify-center items-center'>
                                Inactive
                              </div>
                            }
                          </td>

                          <td class="px-6 py-4">
                            {v.slug}
                          </td>

                          <td class="px-6 py-4 ">

                            
                            {/* onClick={() => singleDeleteWork(v._id)} */}

                            <button onClick={() => singleDeleteWork(v._id)} className='w-[50px] h-[50px] rounded-[50px] bg-red-500 text-2xl flex justify-center items-center font-bold text-center  '>
                              <MdDelete />
                            </button>
                          </td>

                          <td class="px-6 py-4 ">
                            <Link to={`/dashboard/subcategory/UpdateSub/${v._id}`} >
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
                  "please wait "
                
              }


              </tbody>
            </table>
          </div>

        </div>
      </div>

  )
}
