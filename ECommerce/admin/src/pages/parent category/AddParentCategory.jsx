import axios from 'axios'
import React from 'react'

export default function AddParentCategory() {



// form saving ---> 

  let ParentForm=(e)=>{
    e.preventDefault()

    axios.post( `${import.meta.env.VITE_API_URL}parentCategory/add`, e.target)
    .then((ress)=>{
      console.log(ress)
      console.log("api hits successfully ")
    })
    .catch((error)=>{
      console.error(error)
    })
  }



  return (
    <div>


      <div className='border border-gray-700 mt-10 mx-auto w-[1210px] rounded-[10px] '>

        <div className='py-3 px-5 bg-[#F1F5F9]  border-b rounded-[10px_10px_0px_0px] '>
          <h1 className='text-[21px] font-bold  '  >
            Add Materials
          </h1>
        </div>

        <form onSubmit={ParentForm} action=""  >
          <div className='mx-5 my-3 gap-10 flex '>
            <div className=' w-[50%] h-40 border border-gray-600 '>
              <input name='parentCategoryImage' className='w-[100%] h-[100%] ' type="file" />
            </div>
            <div className='w-[50%]'>
              <div>
                <h1 className='text-xl font-bold'>
                  Category name
                </h1>

                <div class="w-full my-2">
                  <input name='parentCategoryName' type="text"  className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='Material name ' required />
                </div>
              </div>
              <div>
                <h1 className='text-xl font-bold'>
                  Order
                </h1>

                <div class="w-full my-2">
                  <input type="number" name='order'  className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='Order ' required />
                </div>

              </div>
              <div>

                <h1 className='text-xl font-bold'>
                  Slug
                </h1>

                <div class="w-full my-2">
                  <input type="text" name='slug'  className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='slug-like-this ' required />
                </div>

              </div>

            </div>
          </div>


          <button type="submit" className=" ms-10 focus:outline-none text-white bg-purple-700 hover:bg-purple-800 focus:ring-4 focus:ring-purple-300 font-medium rounded-lg text-sm px-5 py-2.5 mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900">submit</button>
        </form>
      </div>

    </div>
  )
}
