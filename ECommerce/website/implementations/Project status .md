this is structure of my fornted of the project --> 

on the home page i am getting my header component which have the mega meny through which i can access products related to sub categories and sub - sub categories , and whenever i click on any sub sub category from my navbar i get redirected to productlisting page 

this is how the navbar works --> 

 let { useCategory } = useContext(Econtext)

{useCategory?.map((v) => {
                                return (
                                    <li className=" menu block group py-2 px-3 text-black rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0  relative md:p-0 ">
                                        {v.parentCategoryName}
                                        <ul className='submenu absolute flex py-5 pe-30 ps-5 list-none z-50  top-full left-0 invisible opacity-0 group-hover:opacity-100 group-hover:visible bg-white' >
                                            {v.childOne?.map((p) => {
                                                return (

                                                    <li className='p-2 font-bold pb-5 pt-2  ' >
                                                        {p.subCategoryName}
                                                        <ul className='font-light whitespace-nowrap'>
                                                            {p.childTwo?.map((t) => {
                                                                return (
                                                                    <li><Link href={`/productListing/${v.slug}/${p.slug}/${t.slug}`}>{t.subsubCategoryName}</Link></li>
                                                                )
                                                            })}

                                                        </ul>
                                                    </li>

                                                )
                                            })}
                                        </ul>
                                    </li>
                                )
                            })}


so this is how i currently am displaying data on my product listing page  --> 

    
    useEffect(() => {
        axios.get(`http://localhost:5200/api/viewProduct/slug/${categoryslug}`)
            .then((ress) => {
                setFilepath(ress.data.filepath)
                setData(ress.data.data)
            })
    },[]) 

    and 

    {storeData.length > 0
                            ?
                            storeData.map((v) => {
                                return (
                                    <>
                                        <div className='p-1 mt-10 '> 
                                            <div className="max-w-sm bg-white border border-gray-200  shadow-[0px_0px_10px_4px_#ccc]">
                                                <div>    
                                                    <Link href={`/productDetail/${v.slug}`}>
                                                        <img className='w-[100%]' src={`${storeFilepath}${v.backImage}`} alt="" />
                                                    </Link>
                                                </div>
                                                <div className="p-5">
                                                    <p className=" text-center font-normal "></p>
                                                    <h5 className=' text-center text-[17px] font-medium mt-3 pb-3 border-b-1 border-gray-200 '>{v.productName}</h5>
                                                </div>
                                                <div className='flex justify-center gap-5'>
                                                    <p className='text-center line-through' >
                                                       Rs.{v.actualPrice}
                                                    </p>
                                                    <p className='text-center text-[#C09578]'>
                                                        Rs. {v.sellingPrice}
                                                    </p>
                                                </div>
                                                <div className='grid grid-cols-[30%_70%] gap-2 mx-20 my-5  '>
                                                    <button className='bg-[#F1F1F1] px-2 py-2 text-center hover:bg-[#C09578] duration-800 ' ><FaRegHeart className='text-xl inline-block font-bold' /></button>
                                                    <button className='bg-[#F1F1F1] text-center px-2 py-2 hover:bg-[#C09578] duration-800'>Add to cart</button>
                                                </div>
                                            </div>
                                        </div>

                                    </>
                                )
                            })
                            :
                            "Please wait "
                        }


and my server is --> 

api hits here 

websiteRouter.use("/viewProduct" , productWebsiteRouter) --> then --> 
productWebsiteRouter.get("/slug/:categoryslug" , categoryProductWebsite) 

and the controller is like this --> 

const categoryProductWebsite = async (req , res ) => {
    try{
        const { categoryslug } = req.params;

        // console.log(categoryslug) ; 

        const products = await productModal.find() // products is an array of all the products element 
        .populate("parentCategory" , "slug")

        .populate("subCategory" , "slug")

        .populate("subsubCategory", "slug")  

         // filter will return a array which is filtered that is , product contains all the elements but we want only those product whose slug matched , so filter checks the condition and returns a filtered array that contains all those elemennts which satisfy those condition 

        const data = products.filter( 
            (p) =>
                 
                p.parentCategory?.slug === categoryslug ||
                p.subCategory?.slug === categoryslug ||
                p.subsubCategory?.slug === categoryslug


        );

        res.status(200).json({ message: "Fetched the products of a specific category " , data , filepath})

    }
    catch(error){
        res.error(error)
    }
}
 
do you get all the context of my current working anything else you want to know you can ask that too , so we can move forward and i will explain you exactly what feature i want to implement more , okay ? 



<!-- /////////////////////////////////////////////////////////////////////////////////////////////////////////////////// -->


currently my product object looks like this --> 

{
  "_id": {
    "$oid": "6a3fd921d381589edd65086d"
  },
  "productImage": "productImage-1782569249855-840283685.webp",
  "backImage": "backImage-1782569249858-87845402.webp",
  "galleryImage": [
    "galleryImage-1782569249871-787760023.webp"
  ],
  "productName": "Nordic Comfort 2-Seater Sofa",
  "parentCategory": {
    "$oid": "6a3fb2bff076c6848fe9cdf4"
  },
  "subCategory": {
    "$oid": "6a3fb55df076c6848fe9d73a"
  },
  "subsubCategory": {
    "$oid": "6a3fc011f076c6848fea3590"
  },
  "material": {
    "$oid": "6a3fae27f076c6848fe9cdae"
  },
  "color": {
    "$oid": "6a3fad00f076c6848fe9cd92"
  },
  "productType": "Onsale",
  "bestSelling": true,
  "topRated": true,
  "upsell": true,
  "description": "THE NORDIC COMFORT 2-SEATER SOFA COMBINES PREMIUM CRAFTSMANSHIP WITH TIMELESS SCANDINAVIAN STYLING. BUILT USING A DURABLE SOLID WOOD FRAME AND HIGH-DENSITY FOAM CUSHIONS, IT PROVIDES EXCELLENT COMFORT FOR EVERYDAY USE. THE COMPACT DESIGN MAKES IT PERFECT FOR APARTMENTS AND SMALLER LIVING ROOMS WHILE ADDING WARMTH AND ELEGANCE TO ANY INTERIOR.",
  "actualPrice": 32999,
  "sellingPrice": 28999,
  "stock": 18,
  "slug": "nordic-comfort-2-seater-sofa",
  "order": 1,
  "status": [],
  "createdAt": {
    "$date": "2026-06-27T14:07:29.880Z"
  },
  "updatedAt": {
    "$date": "2026-06-27T14:07:29.880Z"
  },
  "__v": 0
}

so the whole ui of my product listing page is like this --> 

'use client';
import React, { useContext, useEffect, useState } from 'react'
import BreadCrum from '../../common/BreadCrum'
import { FaRegHeart } from 'react-icons/fa6';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import axios from 'axios';
import { Econtext } from '@/app/utility/WebsiteContext';

export default function page() {

    const [volume, setVolume] = useState(200000); // Initial volume

    const handleVolumeChange = (e) => {
        setVolume(e.target.value);
    };

    let categoryslug = useParams().slug[useParams().slug.length-1]

    
    let [storeData, setData] = useState([])
    let [storeFilepath , setFilepath] = useState(null)
    let [color , setColor] = useState([])
    let [material , setMaterial] = useState([])
    let [category , setCategory] = useState([])

    
    useEffect(() => {
        axios.get(`http://localhost:5200/api/viewProduct/slug/${categoryslug}`)
            .then((ress) => {
                setFilepath(ress.data.filepath)
                setData(ress.data.data)
            })
    },[])

      useEffect(() => {
        axios.get(`http://localhost:5200/api/color/viewWebsiteColour`)
            .then((ress) => {
                setColor(ress.data.data)

            })
    },[])

    useEffect(() => {
        axios.get(`http://localhost:5200/api/color/viewWebsiteMaterial`)
            .then((ress) => {
                setMaterial(ress.data.data)

            })
    },[])

    useEffect(() => {
        axios.get(`http://localhost:5200/api/viewCategory/view-Website-Category`)
            .then((ress) => {
                setCategory(ress.data.data)

            }) 
    },[])

    console.log(storeData)
    console.log(color)
    console.log(category)

    return (
        <>
            <BreadCrum />
            <div className='flex'>
                <div className='w-[20%] ms-25 ' >
                    <div>


                        <h1 className='text-2xl font-bold'>Categories</h1>

                        <div className='text-2xl text-[#5A5A5A] font-bold mt-8 '> Parent Categories </div>
                        <div>
                            <div className='h-[180px] overflow-hidden overflow-y-scroll '>
                            
                            {category.map((v) => {
                                return (
                                    <div className="flex items-center my-7">
                                        <input id="default-checkbox" type="checkbox" value="" className="w-4 h-4  focus:ring-2 " />
                                        <label for="default-checkbox" className="ms-2 text-gray-500 text-sm font-medium ">{v.parentCategoryName}</label>
                                    </div>
                                )
                            })}
                            </div>


                            <div className='text-2xl text-[#5A5A5A] font-bold mt-8 '> Sub Categories </div>
                            <div className='h-[180px] overflow-hidden overflow-y-scroll'>

                            {category.map((v) => {
                                return (
                                    <div className=" items-center my-7">
                                        <h2 className='text-xl text-[#5A5A5A] font-bold my-3 '>{v.parentCategoryName}</h2>
                                        {v.childOne?.map((p) => {
                                            return (
                                                <div className="flex items-center my-7">
                                                    <input id="default-checkbox" type="checkbox" value="" className="w-4 h-4  focus:ring-2 " />
                                                    <label for="default-checkbox" className="ms-2 text-gray-500 text-sm font-medium ">{p.subCategoryName}</label>
                                                </div>
                                            )
                                        })}
                                    </div>
                                )
                            })}
                            </div>
                        </div>
                </div>

                    {/* all the available Materials in the db */}
                    
                    <h2 className='text-2xl text-[#5A5A5A] font-bold my-3 '>Material</h2>
                    <div className='h-[200px] overflow-hidden overflow-y-scroll'>
                        
                        {material.map((v) => {
                            return (
                                <div className="flex items-center my-7">
                                    <input id="default-checkbox" type="checkbox" value="" className="w-4 h-4  focus:ring-2 " />
                                    <label for="default-checkbox" className="ms-2 text-gray-500 text-sm font-medium ">{v.materialName}</label>
                                </div>
                            )
                        })}
                    </div>

                    {/* all the available colours in the db */}
                    <h2 className='text-2xl text-[#5A5A5A] font-bold my-3 '>Color</h2>
                    <div className='h-[200px] overflow-hidden overflow-y-scroll'>
                    <div>
                        
                        {color.map((v) => {
                            return (
                                <div className="flex items-center my-7">
                                    <input id="default-checkbox" type="checkbox" value=""  className="w-4 h-4  focus:ring-2 " />
                                    <label for="default-checkbox" className="ms-2 text-gray-500 text-sm font-medium ">{v.colorName}</label>
                                </div>
                            )
                        })}
                    </div>
                    </div>

                    <div>
                        <h1 className='text-2xl font-bold'>
                            Filter By Price
                        </h1>
                        <input type="range" min="0" max="200000" step="1" value={volume} style={{ accentColor: '#C09578' }} className='w-full' onChange={handleVolumeChange} />
                        <span id="volumeValue">{volume}</span>
                    </div>

                    {/* <label for="volume">Volume:</label>
                        <input type="range" id="volume" min="0" max="100" value="50" step="1" />
                        <span id="volumeValue">50</span> */}
                </div>
                <div className='w-[80%]'>
                    <div className='border border-gray-300 flex justify-between h-15 w-[1000px] mx-auto'>
                        <div className=''></div>
                        <div className='flex justify-around items-center gap-3 '>
                            <div className='flex items-center gap-2'>
                                <h1>Sort By:</h1>
                                <select name="sort by" id="" className='border border-gray-300 px-[3px] py-[5px] '>
                                    <option value="">Sort by</option>
                                    <option value="">Featured Products</option>
                                    <option value="">New Arrivals </option>
                                    <option value="">On sale </option>
                                    <option value="">Best Selling</option>
                                    <option value="">Sort by Price : low to high </option>
                                    <option value="">Sort by Price : high to low </option>
                                    <option value="">Product Name : A to Z </option>
                                    <option value="">Product Name : Z to A </option>
                                </select>
                            </div>
                            <div className='me-4'>
                                <h1>Showing 1-1 of 1 results</h1>
                            </div>
                        </div>
                    </div>

                    <div className='w-[1000px] mx-auto grid grid-cols-3'>
                        
                        {storeData.length > 0
                            ?
                            storeData.map((v) => {
                                return (
                                    <>
                                        <div className='p-1 mt-10 '> 
                                            <div className="max-w-sm bg-white border border-gray-200  shadow-[0px_0px_10px_4px_#ccc]">
                                                <div>    
                                                    <Link href={`/productDetail/${v.slug}`}>
                                                        <img className='w-[100%]' src={`${storeFilepath}${v.backImage}`} alt="" />
                                                    </Link>
                                                </div>
                                                <div className="p-5">
                                                    <p className=" text-center font-normal "></p>
                                                    <h5 className=' text-center text-[17px] font-medium mt-3 pb-3 border-b-1 border-gray-200 '>{v.productName}</h5>
                                                </div>
                                                <div className='flex justify-center gap-5'>
                                                    <p className='text-center line-through' >
                                                       Rs.{v.actualPrice}
                                                    </p>
                                                    <p className='text-center text-[#C09578]'>
                                                        Rs. {v.sellingPrice}
                                                    </p>
                                                </div>
                                                <div className='grid grid-cols-[30%_70%] gap-2 mx-20 my-5  '>
                                                    <button className='bg-[#F1F1F1] px-2 py-2 text-center hover:bg-[#C09578] duration-800 ' ><FaRegHeart className='text-xl inline-block font-bold' /></button>
                                                    <button className='bg-[#F1F1F1] text-center px-2 py-2 hover:bg-[#C09578] duration-800'>Add to cart</button>
                                                </div>
                                            </div>
                                        </div>

                                    </>
                                )
                            })
                            :
                            "Please wait "
                        }



                        
                    </div>
                </div>
            </div>
        </>
    )
}


so i want to implement the filters on my product listing page -->
in such a way that , 
these filters can be selected one at a time  --> 

Sort by
Featured Products
New Arrivals 
On sale 
Best Selling
Sort by Price : low to high 
Sort by Price : high to low 
Product Name : A to Z 
Product Name : Z to A  

but these filters can be selected more than one at a time  -->

parent category 
sub category

material
color
price

its a user can select only a filter from these {Featerd Products , New Arrivals , On sale , Best Selling , Sort by Price : low to high , Sort by Price : high to low , Product Name : A to Z , Product Name : Z to A } 

and the resulted data will be displayed , but if the user wants to select additional filters on top of the previous ones , then the user can select the additional filters {parent category , sub category , material , color , price } 
and the resulted data will be displayed ,

user can select multiple parent category at a time
user can select multiple sub category at a time
user can select multiple material at a time
user can select multiple color at a time
user can select single price at a time

let me make the things crystal clear , before moving forward -->

topRated --> can have boolan value --> true or false
upsell --> can have boolan value --> true or false
bestSelling --> can have boolan value --> true or false

productType --> can have three possible values --> Onsale , New Arrivals , Featured

<!-- /////////////////////////////////////////////////////////////////////////////////////////////////////////////////// -->

more fields to be added to the product model -->

1. EstimateDelivery
2. product reviews 
    for example -->

    "reviews": [
    {
      "rating": 3,
      "comment": "Would not recommend!",
      "date": "2025-04-30T09:41:02.053Z",
      "reviewerName": "Eleanor Collins",
      "reviewerEmail": "eleanor.collins@x.dummyjson.com"
    },
    {
      "rating": 4,
      "comment": "Very satisfied!",
      "date": "2025-04-30T09:41:02.053Z",
      "reviewerName": "Lucas Gordon",
      "reviewerEmail": "lucas.gordon@x.dummyjson.com"
    }] 

3. product rating (out of 5)

<!-- /////////////////////////////////////////////////////////////////////////////////////////////////////////////////// -->

website pending tasks -->

1. adding more features to the product detail page -->

1. Related Products ✅
2. Upsell Product ✅
3. adding more fields data to the product listing page ✅
4. adding feature to  give your review on the product detail page 

2. 

--> adding product to wishlist 
--> displaying the product on wishlist page
--> product searching 🔥
--> making the tabbings data dynamic on home page 🔥
--> Login and Register page on website with authentication  

add to cart and data displaying on the cart page 
data displaying on the offcanvas menu

<!-- /////////////////////////////////////////////////////////////////////////////////////////////////////////////////// -->

 admin panel side task pending -->

 {1day}
2. faq work , and making faq page dynamic 🔥
3. edit products 🔥

{1day}
4. completing the dashboard 
5. profile work done 



<!-- /////////////////////////////////////////////////////////////////////////////////////////////////////////////////// -->

{1 day}
ui tasks pending -->
1. making the site mobile responsive 
2. making the admin responsive 
3. fixing the breadcrum 
4. fixing the admin panel ui 


Admin panel tasks list for every module -->  {1 day}

colour module -->

1. addColor ✅
2. viewColor✅
3. updateStatus✅
4. singledeleteColor✅
5. editColor✅
6. searchColor✅
7. multipleDeleteColor✅

material module -->

1. addMaterial✅
2. viewMaterial✅
3. updatestatus✅
4. singledeleteMaterial✅
5. editMaterial✅
6. searchMaterial✅
7. multipleDeleteMaterial✅

parentCategory module -->

1. addParentCategory✅
2. viewParentCategory✅
3. updatestatus✅
4. singledeleteParentCategory✅
5. editParentCategory✅
6. searchParentCategory✅
7. multipleDeleteParentCategory✅

subcategory module -->
1. addSubCategory✅
2. viewSubCategory✅
3. updatestatus
4. singledeleteSubCategory✅
5. editSubCategory✅
6. searchSubCategory
7. multipleDeleteSubCategory✅

subsubcategory module -->
1. addSubSubCategory✅
2. viewSubSubCategory✅
3. updatestatus
4. singledeleteSubSubCategory✅
5. editSubSubCategory✅
6. searchSubSubCategory
7. multipleDeleteSubSubCategory

product module -->
1. addProduct✅
2. viewProduct✅
3. updatestatus
4. singledeleteProduct✅
5. editProduct
6. searchProduct
7.  multipleDeleteProduct

faq module -->
1. addFaq
2. viewFaq
3. updatestatus
4. singledeleteFaq
5. editFaq
6. searchFaq
7.  multipleDeleteFaq

why choose us module -->
1. addWhyChooseUs
2. viewWhyChooseUs
3. updatestatus
4. singledeleteWhyChooseUs
5. editWhyChooseUs
6. searchWhyChooseUs
7.  multipleDeleteWhyChooseUs

