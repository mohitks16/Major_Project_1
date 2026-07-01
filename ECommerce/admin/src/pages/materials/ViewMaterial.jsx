import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { MdEdit } from 'react-icons/md'
import { MdDelete } from "react-icons/md";
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import UpdateMaterial from './UpdateMaterial';


export default function ViewMaterial() {

  

  let [inputsStore , setInputsStore] = useState([])
  console.log(inputsStore)
  let selectedInput = (e) =>{
    let {value,checked} = e.target ; 

    if(checked == true ){

      setInputsStore([...inputsStore,value])

    }else{

      let newArray = inputsStore.filter((v)=>{
      
        return v != value

      })

      setInputsStore(newArray)

    }
  
  }

  let multipleDelete = () => {

    axios.post(`${import.meta.env.VITE_API_URL}material/multiple-delete` , inputsStore )

    .then((ress)=>{
     
      displayData()

    })
    
    .catch((error)=>{

      console.error(error)

    })

  }

  // console.log(inputsStore); 

  let [store, setStore] = useState([])



  const displayData = () => {
    axios.get(`${import.meta.env.VITE_API_URL}material/view?search=${searchValue}`)
      .then((ress) => {
        setStore(ress.data.data)
      })
      .catch((error) => {
        console.error(error)
      })
  }


  const singleDeleteWork = (id) => {

  // console.log(id)

    axios.delete(`${import.meta.env.VITE_API_URL}material/single-delete/${id}`)
      .then((ress) => {
  // console.log(id)
        displayData()
        toast.success(ress.data.message)
      })
      .catch((error) => {
        console.error(error)
      })
  }

  const UpdateStatus = (id)=>{
    axios.put(`${import.meta.env.VITE_API_URL}material/statusUpdate/${id}`)
    .then((ress)=>{
      console.log(ress.data)
      displayData()
    })
     .catch((error) => {
        console.error(error)
      })
  }


  // search box showing work 
  const [showBox, setShowBox] = useState(false);
  const toggleBox = () => {
    setShowBox(prev => !prev);
  };

  // searching work 

  const [searchValue,setSearchValue] = useState("")

  let searchWork=(e)=>{
    setSearchValue(e.target.value)
  }

  // useEffect



  useEffect(() => {
    displayData()
  }, [searchValue])

  return (

    <div className='mt-5 ' >
      <ToastContainer />

         {showBox && (
        <div className="mt-4 p-4 border rounded shadow-md bg-gray-100">
          <input
            type="text"
            placeholder="Search..."
            className="px-2 py-1 border rounded w-full mb-2"
            onChange={(e)=>searchWork(e)}
          />
          <button className="px-4 py-2 bg-green-600 text-white rounded">
            Search
          </button>
        </div>
      )}

      <div className='border border-gray-500 px-5 w-[95%] rounded-lg mx-auto flex justify-between  py-8 bg-[#F1F5F9]'>
        <div>
          <p className='text-2xl font-bold'>
            View Materials
          </p>
        </div>

        <div className='flex justify-between'>
          <button type="button" onClick={toggleBox} class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">Search</button>
          <button onClick={multipleDelete} type="button" class="focus:outline-none text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900">multiple delete</button>
        </div>

      </div>
      <div className='mt-5 w-[95%] mx-auto h-[400px]  overflow-y-scroll '>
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
                  Material Name
                </th>
                <th scope="col" class="px-6 py-3">
                  Order
                </th>
                <th scope="col" class="px-6 py-3">
                  Status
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
                            <input value={v._id} onChange={(e)=>selectedInput(e)} id="checkbox-table-search-1" type="checkbox" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                            <label for="checkbox-table-search-1" class="sr-only">checkbox</label>
                          </div>
                        </td>
                        <td class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                          {v.materialName}
                        </td>

                        <td class="px-6 py-4">
                          {v.order}
                        </td>
                        <td>
                          {v.status == true
                            ?
                            <div onClick={()=>UpdateStatus(v._id)} className='px-4 py-3 bg-yellow-100 rounded-lg text-black text-2xl font-bold text-center flex justify-center items-center'>
                              Active
                            </div>
                            :
                            <div onClick={()=>UpdateStatus(v._id)} className='px-4 py-3 bg-orange-500 rounded-lg text-black text-2xl font-bold text-center flex justify-center items-center'>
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
                          <Link to={`/dashboard/materials/UpdateMaterial/${v._id}`} >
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
  )
}
