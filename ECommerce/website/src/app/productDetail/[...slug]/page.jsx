'use client'
import React, { use, useEffect, useState } from 'react'
import { FaRegHeart } from 'react-icons/fa6';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import BreadCrum from '../../common/BreadCrum';
import { useParams } from 'next/navigation';
import axios from 'axios';
import Cookies from 'js-cookie';


export default function page() {

    var settings2 = {
        infinite: true,
        speed: 500,
        slidesToShow: 5,
        slidesToScroll: 1

    };

    const [storeProduct, setProduct] = useState([]);
    const [storeFilepath, setFilepath] = useState([])
    const [storeAllProduct, setAllProduct] = useState([])

    let productslug = useParams().slug[0]

    // console.log(productslug)


    useEffect(() => {
        axios.get(`http://localhost:5200/api/viewProduct/viewWebsiteProduct/${productslug}`)
            .then((ress) => {
                setProduct(ress.data.data[0])
                setFilepath(ress.data.filepath)
            })
    }, [])

    useEffect(() => {
        axios.get(`http://localhost:5200/api/viewProduct/all`)
            .then((ress) => {
                // setProduct(ress.data.data[0])
                // setFilepath(ress.data.filepath)

                setAllProduct(ress.data.data)

            })
    }, [])
    
    console.log(storeAllProduct)

    let RelatedProductArray = storeAllProduct.filter((v) => {
        return true
    })


    // console.log(storeProduct)
    // console.log(storeFilepath)
    // console.log(storeProduct.parentCategory?.parentCategoryName);


    let addTocart = () => {

        let cartObj = {
            productId: storeProduct._id,
            quantity: 1,
            price: storeProduct.sellingPrice,
            productName: storeProduct?.productName,
            productImage: storeProduct?.backImage,
        }

        axios.post(`${process.env.NEXT_PUBLIC_URL}cart/add`,
            cartObj,
            { headers: { "Auth": `Bearer ${Cookies.get("monsta-token")}` } }
        )
            .then((ress) => {
                console.log("add to cart api hits sccessfully ")
            })
            .catch((error) => {
                console.log("error occured while hitting on the addTocart")
            })
    }

    return (
        <>
            <BreadCrum />
            <div className='w-[1240px] mx-auto'>
                <div className='flex w-[1240px] gap-7 mx-auto mt-10 mb-5'>
                    <div className='w-[50%]'>
                        <img src={`${storeFilepath}${storeProduct.backImage}`} className='' alt="" />
                        <div className='flex gap-4 w-[90%] mt-3 mx-auto'>
                            <div className='w-[22%] '><img src={`${storeFilepath}${storeProduct.backImage}`} className='' alt="" /></div>
                            <div className='w-[22%] '><img src={`${storeFilepath}${storeProduct.backImage}`} className='' alt="" /></div>
                            <div className='w-[22%] '><img src={`${storeFilepath}${storeProduct.backImage}`} className='' alt="" /></div>
                            <div className='w-[22%] '><img src={`${storeFilepath}${storeProduct.backImage}`} className='' alt="" /></div>
                        </div>
                    </div>
                    <div className='w-[50%]'>

                        {/* productName */}

                        <h1 className=' font-bold text-3xl'>
                            {storeProduct.productName}
                        </h1>
                        <h1 className='text-xl font-bold text-[#C09578] mt-2 '>
                            <span className='line-through text-gray-300 text-[16px] pe-3 '>Rs.{storeProduct.actualPrice}</span>
                            Rs. {storeProduct.sellingPrice}
                        </h1>

                        {/* create little tags ui for sub category and parent category and sub sub category  --> */}

                        <div className='grid grid-cols-3 gap-4 w-[90%] my-3 mx-auto'>
                            <div className='bg-[#C09578] text-[#333333] text-[14px] px-6 py-3 rounded-full flex justify-center items-center'>
                                {storeProduct.parentCategory?.parentCategoryName}
                            </div>
                            <div className='bg-[#C09578] text-[#333333] text-[14px] px-6 py-3 rounded-full flex justify-center items-center'>
                                {storeProduct.subCategory?.subCategoryName}
                            </div>
                            <div className='bg-[#C09578] text-[#333333] text-[14px] px-6 py-3 rounded-full flex justify-center items-center'>
                                {storeProduct.subsubCategory?.subsubCategoryName}
                            </div>
                        </div>

                        <div className='grid grid-cols-3 gap-3 w-[90%] my-5 mx-auto'>
                            {
                                storeProduct.bestSelling === true ?
                                    <div className='bg-[#FFC107] text-[#333333] text-[15px] px-6 py-3 rounded-full flex justify-center items-center'>
                                        Best Selling product
                                    </div>
                                    : null
                            }

                            {
                                storeProduct.topRated === true ?
                                    <div className='bg-[#A5D6A7] text-[#333333] text-[15px] px-6 py-3 rounded-full flex justify-center items-center'>
                                        Top Rated product
                                    </div>
                                    : null
                            }

                            {
                                storeProduct.upsell === true ?
                                    <div className='bg-[#FFB3B3] text-[#333333] text-[15px] px-6 py-3 rounded-full flex justify-center items-center'>
                                        Upselling product
                                    </div>
                                    : null
                            }
                        </div>

                        <div className='grid grid-cols-2 gap-3 my-3 '>
                            <button onClick={addTocart} className='px-25 mt-8 py-2.5 rounded-[5px] bg-[#C09578]  hover:text-white hover:bg-black transition '>
                                Add To Cart
                            </button>
                            <button onClick={addTocart} className='px-25 mt-8 py-2.5 rounded-[5px] bg-[#C09578]  hover:text-white hover:bg-black transition '>
                                Add To Wishlist
                            </button>

                        </div>



                        <p className='my-5'>Estimate Delivery Days: "40-45" Days</p>
                 
                        <div className=''>

                          
                            <div className='bg-[#C09578] text-white text-[15px] px-6 py-3 mb-2 rounded-full flex justify-center items-center'>
                                Material :  {storeProduct.material?.materialName}
                            </div>

                        
                            <div className='my-3  grid grid-cols-2 gap-5 ' >
                                <div className='bg-[#C09578] text-[15px] px-5 py-2 my-2 rounded-full flex justify-center items-center ' >Colour Name :  {storeProduct.color?.colorName}</div>
                                <div
                                    style={{ backgroundColor: storeProduct.color?.colorCode }}
                                    className="text-[15px] px-5 py-2 my-2 rounded-full flex justify-center items-center"
                                > Sample of the Colour
                                </div>

                            </div>

                            <div className='bg-[#C09578] text-white text-[15px] px-6 py-3 my-2 rounded-full flex justify-center items-center'>
                                Total in stocks :  {storeProduct.stock}
                            </div>


                        </div>
                    </div>
                </div>

                <div className='mb-10' >


                    <h1 className='font-bold text-2xl border-b-2 border-gray-200 pb-4  text-[#C09579] mb-8'>
                        Description
                    </h1>

                    <p>
                        {storeProduct.description}
                    </p>
                </div>
            </div>

            <div className="max-w-[1320px] mx-auto mt-15 mb-15 ">

                <div className=" pb-5 ">
                    <div className="text-[25px] font-medium">Related Products</div>
                </div>

                <Slider {...settings2} className="relative">
                    <div className='p-1 shadow-[0px_0px_10px_4px_rgba(204,204,204,0.8)]  '>
                        <div className="max-w-sm bg-white border border-gray-200   ">
                            <div>
                                <img className='w-[100%]' src="/Images/Component1_1.jpg" alt="" />
                            </div>
                            <div className="p-5">
                                <p className=" text-center font-normal ">Nest of Tables</p>
                                <h5 className=' text-center text-[17px] font-medium mt-3 pb-3 border-b-1 border-gray-200 '>Caroline study tables</h5>
                            </div>
                            <div className='flex justify-center gap-5'>
                                <p className='text-center line-through' >
                                    Rs.3,000
                                </p>
                                <p className='text-center text-[#C09578]'>
                                    Rs.2,500
                                </p>
                            </div>
                            <div className='grid grid-cols-[30%_70%] gap-2 mx-5 my-2  '>
                                <button className='bg-[#F1F1F1] px-2 py-2 text-center hover:bg-[#C09578] duration-800 ' ><FaRegHeart className='text-xl inline-block font-bold' /></button>
                                <button className='bg-[#F1F1F1] text-center px-2 py-2 hover:bg-[#C09578] duration-800'>Add to cart</button>
                            </div>
                        </div>
                    </div>

                    <div className='p-1 shadow-[0px_0px_10px_4px_rgba(204,204,204,0.8)] '>
                        <div className="max-w-sm bg-white border border-gray-200   ">
                            <div>
                                <img className='w-[100%]' src="/Images/Component1_1.jpg" alt="" />
                            </div>
                            <div className="p-5">
                                <p className=" text-center font-normal ">Nest of Tables</p>
                                <h5 className=' text-center text-[17px] font-medium mt-3 pb-3 border-b-1 border-gray-200 '>Caroline study tables</h5>
                            </div>
                            <div className='flex justify-center gap-5'>
                                <p className='text-center line-through' >
                                    Rs.3,000
                                </p>
                                <p className='text-center text-[#C09578]'>
                                    Rs.2,500
                                </p>
                            </div>
                            <div className='grid grid-cols-[30%_70%] gap-2 mx-5 my-2  '>
                                <button className='bg-[#F1F1F1] px-2 py-2 text-center hover:bg-[#C09578] duration-800 ' ><FaRegHeart className='text-xl inline-block font-bold' /></button>
                                <button className='bg-[#F1F1F1] text-center px-2 py-2 hover:bg-[#C09578] duration-800'>Add to cart</button>
                            </div>
                        </div>
                    </div>



                    
                </Slider>
            </div>

            <div className="max-w-[1320px] mx-auto ">
                <div className=" pb-5 ">
                    <div className="text-[25px] font-medium">Upsell Product </div>
                </div>

                <Slider {...settings2} className="relative">
                    <div className='p-1 shadow-[0px_0px_10px_4px_rgba(204,204,204,0.8)]  '>
                        <div className="max-w-sm bg-white border border-gray-200   ">
                            <div>
                                <img className='w-[100%]' src="/Images/Component1_1.jpg" alt="" />
                            </div>
                            <div className="p-5">
                                <p className=" text-center font-normal ">Nest of Tables</p>
                                <h5 className=' text-center text-[17px] font-medium mt-3 pb-3 border-b-1 border-gray-200 '>Caroline study tables</h5>
                            </div>
                            <div className='flex justify-center gap-5'>
                                <p className='text-center line-through' >
                                    Rs.3,000
                                </p>
                                <p className='text-center text-[#C09578]'>
                                    Rs.2,500
                                </p>
                            </div>
                            <div className='grid grid-cols-[30%_70%] gap-2 mx-5 my-2  '>
                                <button className='bg-[#F1F1F1] px-2 py-2 text-center hover:bg-[#C09578] duration-800 ' ><FaRegHeart className='text-xl inline-block font-bold' /></button>
                                <button className='bg-[#F1F1F1] text-center px-2 py-2 hover:bg-[#C09578] duration-800'>Add to cart</button>
                            </div>
                        </div>
                    </div>

                    <div className='p-1 shadow-[0px_0px_10px_4px_rgba(204,204,204,0.8)] '>
                        <div className="max-w-sm bg-white border border-gray-200   ">
                            <div>
                                <img className='w-[100%]' src="/Images/Component1_1.jpg" alt="" />
                            </div>
                            <div className="p-5">
                                <p className=" text-center font-normal ">Nest of Tables</p>
                                <h5 className=' text-center text-[17px] font-medium mt-3 pb-3 border-b-1 border-gray-200 '>Caroline study tables</h5>
                            </div>
                            <div className='flex justify-center gap-5'>
                                <p className='text-center line-through' >
                                    Rs.3,000
                                </p>
                                <p className='text-center text-[#C09578]'>
                                    Rs.2,500
                                </p>
                            </div>
                            <div className='grid grid-cols-[30%_70%] gap-2 mx-5 my-2  '>
                                <button className='bg-[#F1F1F1] px-2 py-2 text-center hover:bg-[#C09578] duration-800 ' ><FaRegHeart className='text-xl inline-block font-bold' /></button>
                                <button className='bg-[#F1F1F1] text-center px-2 py-2 hover:bg-[#C09578] duration-800'>Add to cart</button>
                            </div>
                        </div>
                    </div>

                    <div className='p-1 shadow-[0px_0px_10px_4px_rgba(204,204,204,0.8)] '>
                        <div className="max-w-sm bg-white border border-gray-200   ">
                            <div>
                                <img className='w-[100%]' src="/Images/Component1_1.jpg" alt="" />
                            </div>
                            <div className="p-5">
                                <p className=" text-center font-normal ">Nest of Tables</p>
                                <h5 className=' text-center text-[17px] font-medium mt-3 pb-3 border-b-1 border-gray-200 '>Caroline study tables</h5>
                            </div>
                            <div className='flex justify-center gap-5'>
                                <p className='text-center line-through' >
                                    Rs.3,000
                                </p>
                                <p className='text-center text-[#C09578]'>
                                    Rs.2,500
                                </p>
                            </div>
                            <div className='grid grid-cols-[30%_70%] gap-2 mx-5 my-2  '>
                                <button className='bg-[#F1F1F1] px-2 py-2 text-center hover:bg-[#C09578] duration-800 ' ><FaRegHeart className='text-xl inline-block font-bold' /></button>
                                <button className='bg-[#F1F1F1] text-center px-2 py-2 hover:bg-[#C09578] duration-800'>Add to cart</button>
                            </div>
                        </div>
                    </div>

                    <div className='p-1 shadow-[0px_0px_10px_4px_rgba(204,204,204,0.8)] '>
                        <div className="max-w-sm bg-white border border-gray-200   ">
                            <div>
                                <img className='w-[100%]' src="/Images/Component1_1.jpg" alt="" />
                            </div>
                            <div className="p-5">
                                <p className=" text-center font-normal ">Nest of Tables</p>
                                <h5 className=' text-center text-[17px] font-medium mt-3 pb-3 border-b-1 border-gray-200 '>Caroline study tables</h5>
                            </div>
                            <div className='flex justify-center gap-5'>
                                <p className='text-center line-through' >
                                    Rs.3,000
                                </p>
                                <p className='text-center text-[#C09578]'>
                                    Rs.2,500
                                </p>
                            </div>
                            <div className='grid grid-cols-[30%_70%] gap-2 mx-5 my-2  '>
                                <button className='bg-[#F1F1F1] px-2 py-2 text-center hover:bg-[#C09578] duration-800 ' ><FaRegHeart className='text-xl inline-block font-bold' /></button>
                                <button className='bg-[#F1F1F1] text-center px-2 py-2 hover:bg-[#C09578] duration-800'>Add to cart</button>
                            </div>
                        </div>
                    </div>

                    <div className='p-1 shadow-[0px_0px_10px_4px_rgba(204,204,204,0.8)] '>
                        <div className="max-w-sm bg-white border border-gray-200   ">
                            <div>
                                <img className='w-[100%]' src="/Images/Component1_1.jpg" alt="" />
                            </div>
                            <div className="p-5">
                                <p className=" text-center font-normal ">Nest of Tables</p>
                                <h5 className=' text-center text-[17px] font-medium mt-3 pb-3 border-b-1 border-gray-200 '>Caroline study tables</h5>
                            </div>
                            <div className='flex justify-center gap-5'>
                                <p className='text-center line-through' >
                                    Rs.3,000
                                </p>
                                <p className='text-center text-[#C09578]'>
                                    Rs.2,500
                                </p>
                            </div>
                            <div className='grid grid-cols-[30%_70%] gap-2 mx-5 my-2  '>
                                <button className='bg-[#F1F1F1] px-2 py-2 text-center hover:bg-[#C09578] duration-800 ' ><FaRegHeart className='text-xl inline-block font-bold' /></button>
                                <button className='bg-[#F1F1F1] text-center px-2 py-2 hover:bg-[#C09578] duration-800'>Add to cart</button>
                            </div>
                        </div>
                    </div>
                </Slider>
            </div>
        </>
    )
}
