import axios from 'axios'
import React from 'react'

export default function AddMaterial() {

  
  let saveForm=(e)=>{
    e.preventDefault()

    axios.post( `${import.meta.env.VITE_API_URL}material/add`, e.target)
    .then((ress)=>{
      console.log(ress)
    })
    .catch((error)=>{
      console.error(error)
    })
  }

  return (
    <>
      <div>


        <div className='border border-gray-700 mt-10 mx-auto w-[1210px] rounded-[10px] '>

          <div className='py-3 px-5 bg-[#F1F5F9]  border-b rounded-[10px_10px_0px_0px] '>
            <h1 className='text-[21px] font-bold  '  >
              Add Materials
            </h1>
          </div>
          <form onSubmit={saveForm} action="">
            <div className='mx-5 my-3 '>

              <h1 className='text-xl font-bold'>
                Category name
              </h1>

              <div class="w-full my-2">
                <input type="text" id="simple-search" name='materialName' className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='Material name ' required />
              </div>

              <h1 className='text-xl font-bold'>
                Order
              </h1>

              <div class="w-full my-2">
                <input type="text" id="simple-search" name='order' className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='Order ' required />
              </div>

              <button type="submit" class="focus:outline-none text-white bg-purple-700 hover:bg-purple-800 focus:ring-4 focus:ring-purple-300 font-medium rounded-lg text-sm px-5 py-2.5 mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900">submit</button>
              
            </div>
          </form>
        </div>

      </div>



    </>
  )
}
