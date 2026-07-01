import axios from 'axios'
import React, { useEffect, useState } from 'react'

export default function AddSubCategory() {


  let subForm = (e) => {
    e.preventDefault()

    axios.post(`${import.meta.env.VITE_API_URL}subCategory/add`, e.target)
      .then((ress) => {
        console.log(ress)
        console.log("api hits successfully ")
      })
      .catch((error) => {
        console.error(error)
      })
  }



  const [storeParentCat, setParentCat] = useState([])
  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}subCategory/active-parent-category`)
      .then((ress) => {
        setParentCat(ress.data.data)
      })
  })

  return (
    <div>
      <form action="" onSubmit={subForm} >
        <div className='border border-gray-700 mt-10 mx-auto w-[1210px] rounded-[10px] '>

          <div className='py-3 px-5 bg-[#F1F5F9]  border-b rounded-[10px_10px_0px_0px] '>
            <h1 className='text-[21px] font-bold  '>
              Add Sub Category 
            </h1>
          </div>

          <div className='mx-5 my-3 gap-10 flex '>


            <div className=' w-[50%] h-40 border border-gray-600 '>
              <input name='subCategoryImage' className='w-[100%] h-[100%] ' type="file" />
            </div>


            <div className='w-[50%]'>
              <h1 className='text-xl font-bold'>
                Parent Category name
              </h1>
              <div class="w-full my-2">
                <select name='parentCategory' id="countries" className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  "  required>

                  <option  selected>Choose a parent category </option>
                  
                  {storeParentCat.length > 0
                    ?
                    storeParentCat.map((v) => {
                      return (
                        <>

                          <option value={v._id}>{v.parentCategoryName}</option>

                        </>
                      )
                    })
                    :
                    "fetching data...."

                  }


                </select>
              </div>

              <h1 className='text-xl font-bold'>
               sub Category name
              </h1>

              <div class="w-full my-2">
                <input name='subCategoryName' type="text" id="simple-search" className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='category name  ' required />
              </div>

              <div>

                <h1 className='text-xl font-bold'>
                  Order
                </h1>

                <div class="w-full my-2">
                  <input type="number" name='order' id="simple-search" className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='Order ' required />
                </div>

              </div>

              <div>

                <h1 className='text-xl font-bold'>
                  slug
                </h1>

                <div class="w-full my-2">
                  <input type="text" name='slug' id="simple-search" className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='Order ' required />
                </div>

              </div>

            </div>
          </div>
          <button type="submit" className=" ms-10 focus:outline-none text-white bg-purple-700 hover:bg-purple-800 focus:ring-4 focus:ring-purple-300 font-medium rounded-lg text-sm px-5 py-2.5 mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900">submit</button>
        </div>
      </form>
    </div>
  )
}
