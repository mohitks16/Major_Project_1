import axios from 'axios'
import React, { useEffect, useState } from 'react'

export default function AddProducts() {


  ///////////////////////////////////////////////////////// text editor //////////////////////////////////////////////////////////////

  const [text, setText] = useState("");
  const [isBold, setBold] = useState(false);
  const [isItalic, setItalic] = useState(false);

  const applyTransform = (type) => {
    switch (type) {
      case "uppercase":
        setText(text.toUpperCase());
        break;
      case "lowercase":
        setText(text.toLowerCase());
        break;
      case "bold":
        setBold(!isBold);
        break;
      case "italic":
        setItalic(!isItalic);
        break;
      default:
        break;
    }
  };

  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  ///////////////////////////////////////////////////////colour selection ///////////////////////////////////////////////////
  const [storeColor, setColor] = useState([])

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}product/active-color`)
      .then((ress) => {
        setColor(ress.data.data)

      })

  }, [])

  ////////////////////////////////////////////////////// material selection /////////////////////////////////////////////////////////


  const [storematerial, setmaterial] = useState([])

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}product/active-material`)
      .then((ress) => {
        setmaterial(ress.data.data)

      })

  }, [])

  ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  ////////////////////////////////////////////////////// category selection /////////////////////////////////////////////////////////

  const [storeparent, setparent] = useState([])

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}product/active-parent`)
      .then((ress) => {
        setparent(ress.data.data)

      })

  }, [])


  const [storeparentid, setparentid] = useState([])
  const [storeSubCat, setSubCat] = useState([])

  const [storesubid, setsubid] = useState([])
  const [storeSubSubCat, setSubSubCat] = useState([])

  useEffect(() => {

    axios.get(`${import.meta.env.VITE_API_URL}product/active-sub/${storeparentid}`)
      .then((ress) => {
        setSubCat(ress.data.data)
      })

  }, [storeparentid])


  useEffect(() => {


    axios.get(`${import.meta.env.VITE_API_URL}product/active-sub-sub/${storesubid}`)
      .then((ress) => {

        setSubSubCat(ress.data.data)
      })
  }, [storesubid])

  // console.log(storeSubSubCat)
 
  ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////// product add ///////////////////////////////////////////////////////////////////////////////

  let ProductAdd = (e) => {
    e.preventDefault()

    axios.post(`${import.meta.env.VITE_API_URL}product/add`, e.target)
      .then((ress) => {
        console.log(ress)
        console.log("api hits successfully ")
      })
      .catch((error) => {
        console.error(error)
      })
  }
  
  // ///////////////////////////////////////

    const displayData = () => {
    axios.get(`${import.meta.env.VITE_API_URL}product/view`)
      .then((ress) => {
        console.log(ress)
        // setStore(ress.data.data)
        // setfilepath(ress.data.filepath)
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
      <div>
        <form action="" onSubmit={ProductAdd} className='h-[550px] overflow-y-scroll border-2 me-3'  >

          <div className='grid grid-cols-3 gap-2 mx-5 mt-5'>
            <div className='mt-2'>
              <div className=' h-43 border border-gray-600 mb-5 '>
                <input className='w-[100%] h-[100%] ' type="file" name='productImage' />
              </div>
              <div className=' h-43 border border-gray-600 mb-5 '>
                <input className='w-[100%] h-[100%] ' type="file" name='backImage' />
              </div>
              <div className=' h-43 border border-gray-600 mb-5 '>
                <input multiple className='w-[100%] h-[100%] ' type="file" name='galleryImage' />
              </div>
            </div>
            <div>
              <h1 className='text-[16px] font-medium'>

                Product name

              </h1>
              <div class="w-full my-2">
                <input type="text" name='productName' id="simple-search" className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='Order ' required />
              </div>
              <h1 className='text-[16px] font-medium'>

                Select sub Category

              </h1>
              <div class="w-full my-2">
                <select id="sub categories " onChange={(e) => setsubid(e.target.value)} name='subCategory' className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " required>

                  <option selected>Choose a sub category </option>

                  {storeSubCat.length > 0
                    ?
                    storeSubCat.map((v) => {
                      return (    
                        <>

                          <option value={v._id}>{v.subCategoryName}</option>

                        </>
                      )
                    })
                    :
                    "fetching data...."

                  }
                </select>
              </div>
              <h1 className='text-[16px] font-medium'>

                Select Material

              </h1>
              <div class="w-full my-2">
                <select name='material' id="countries" className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " required>

                  <option selected>Choose a parent category </option>
                  {storematerial.length > 0
                    ?
                    storematerial.map((v) => {
                      return (
                        <>

                          <option value={v._id}>{v.materialName}</option>

                        </>
                      )
                    })
                    :
                    "fetching data...."
                  }
                </select>
              </div>
              <h1 className='text-[16px] font-medium'>

                Select Product Type

              </h1>
              <div class="w-full my-2">
                <select id="countries" name='productType' className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " required>
                  <option selected>Featured</option>
                  <option selected>New Arrivals</option>
                  <option selected>Onsale</option>
                </select>
              </div>
              <h1 className='text-[16px] font-medium'>
                Is top Rated
              </h1>
              <div class="w-full my-2">
                <select id="countries" name='topRated' className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " required>
                  <option selected>Choose a country</option>
                  <option value={true} >yes</option>
                  <option value={false} >No</option>


                </select>
              </div>
              <h1 className='text-[16px] font-medium'>
                Actual Price
              </h1>
              <div class="w-full my-2">
                <input type="number" name='actualPrice' id="simple-search" className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='Actual Price  ' required />
              </div>
              <h1 className='text-[16px] font-medium'>
                Total in stocks
              </h1>
              <div class="w-full my-2">
                <input type="number" name='stock' id="simple-search" className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='Total stocks left ' required />
              </div>
            </div>
            <div>
              <h1 className='text-[16px] font-medium'>
                Select Parent Category
              </h1>
              <div class="w-full my-2">
                <select name='parentCategory' onChange={(e) => setparentid(e.target.value)} id="countries" className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " required>

                  <option selected>Choose a parent category </option>
                  {storeparent.length > 0
                    ?
                    storeparent.map((v) => {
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
              <h1 className='text-[16px] font-medium'>
                Select Sub Sub Category
              </h1>
              <div class="w-full my-2">
                <select id="countries" name='subsubCategory' className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " required>
                  <option selected>Choose a sub sub category </option>
                  {storeSubSubCat.length > 0
                    ?
                    storeSubSubCat.map((v) => {
                      return (
                        <>

                          <option value={v._id}>{v.subsubCategoryName}</option>

                        </>
                      )
                    })
                    :
                    "fetching data...."

                  }
                </select>
              </div>
              <h1 className='text-[16px] font-medium'>
                Select Color
              </h1>
              <div class="w-full my-2">
                <select name='color' id="countries" className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " required>

                  <option selected>Choose a color </option>
                  {storeColor.length > 0
                    ?
                    storeColor.map((v) => {
                      return (
                        <>

                          <option value={v._id}>{v.colorName}</option>

                        </>
                      )
                    })
                    :
                    "fetching data...."
                  }
                </select>
              </div>
              <h1 className='text-[16px] font-medium'>
                Is Best Selling
              </h1>
              <div class="w-full my-2">
                <select id="countries" name='bestSelling' className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " required>
                  <option selected>Choose a country</option>
                  <option value={true} >yes</option>
                  <option value={false} >No</option>
                </select>
              </div>
              <h1 className='text-[16px] font-medium'>
                Is Upsell
              </h1>
              <div class="w-full my-2">
                <select id="countries" name='upsell' className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " required>
                  <option selected>Choose a country</option>
                  <option value={true} >yes</option>
                  <option value={false}>No</option>
                </select>
              </div>
              <h1 className='text-[16px] font-medium'>
                Sale Price
              </h1>
              <div class="w-full my-2">
                <input type="number" name='sellingPrice' id="simple-search" className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='Order ' required />
              </div>
              <h1 className='text-[16px] font-medium'>
                Slug
              </h1>
              <div class="w-full my-2">
                <input type="text" name='slug' id="simple-search" className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='Order ' required />
              </div>
              <h1 className='text-[16px] font-medium'>
                Order
              </h1>
              <div class="w-full my-2">
                <input type="number" id="simple-search" name='order' className=" focus:outline-none border border-gray-300 text-sm rounded-lg  block w-full ps-5 py-2.5  " placeholder='Order ' required />
              </div>
            </div>




          </div>

          <div className="w-[80%] mx-auto mt-10 p-4 bg-white rounded-lg shadow-md border border-gray-200">
            {/* Toolbar */}
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => applyTransform("bold")}
                className={`px-3 py-1 rounded text-sm border ${isBold ? "bg-gray-200" : "bg-white"
                  }`}
              >
                <strong>B</strong>
              </button>
              <button
                onClick={() => applyTransform("italic")}
                className={`px-3 py-1 rounded text-sm border ${isItalic ? "bg-gray-200" : "bg-white"
                  }`}
              >
                <em>I</em>
              </button>
              <button
                onClick={() => applyTransform("uppercase")}
                className="px-3 py-1 rounded text-sm border bg-white"
              >
                UPPER
              </button>
              <button
                onClick={() => applyTransform("lowercase")}
                className="px-3 py-1 rounded text-sm border bg-white"
              >
                lower
              </button>
            </div>

            {/* Text Area */}

            <textarea
              value={text}
              name='description'
              onChange={(e) => setText(e.target.value)}
              className={`w-full h-48 p-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-gray-300 text-gray-800 bg-white ${isBold ? "font-bold" : ""
                } ${isItalic ? "italic" : ""}`}
              placeholder="Start typing here..."
            />
          </div>

          <button type="submit" className=" mt-10 ms-10 focus:outline-none text-white bg-purple-700 hover:bg-purple-800 focus:ring-4 focus:ring-purple-300 font-medium rounded-lg text-sm px-5 py-2.5 mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900">submit</button>


        </form>

      </div>


    </>
  )
}
