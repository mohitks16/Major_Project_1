'use client';
import React, { useContext, useEffect, useState } from 'react'
import BreadCrum from '../../common/BreadCrum'
import { FaRegHeart } from 'react-icons/fa6';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import axios from 'axios';
import { Econtext } from '@/app/utility/WebsiteContext';

export default function page() {



    let categoryslug = useParams().slug[useParams().slug.length - 1]


    // state variables for applying filters on the products -->

    // Stores the selected Sort By option
    let [selectedSort, setSelectedSort] = useState("")
    // console.log(selectedSort)

    // Stores selected Parent Categories
    let [selectedParentCategory, setSelectedParentCategory] = useState([])

    console.log(selectedParentCategory)

    // Stores selected Sub Categories
    let [selectedSubCategory, setSelectedSubCategory] = useState([])

    // Stores selected Materials
    let [selectedMaterial, setSelectedMaterial] = useState([])
    // console.log(selectedMaterial)

    // Stores selected Colors
    let [selectedColor, setSelectedColor] = useState([])
    // console.log(selectedColor)

    // Stores selected maximum price
    let [selectedPrice, setSelectedPrice] = useState(70000)

    // Stores the final filtered products
    let [filteredData, setFilteredData] = useState([])


    const handlePriceChange = (e) => {
        setSelectedPrice(Number(e.target.value));
    };



    // state variables for displaying categories and products -->

    let [storeData, setData] = useState([])
    let [storeFilepath, setFilepath] = useState(null)
    let [color, setColor] = useState([])
    let [material, setMaterial] = useState([])
    let [category, setCategory] = useState([])

    // useEffects to fetch the data for the products and categories and colours and material -->

    useEffect(() => {
        axios.get(`http://localhost:5200/api/viewProduct/slug/${categoryslug}`)
            .then((ress) => {
                setFilepath(ress.data.filepath)
                setData(ress.data.data)
                setFilteredData(ress.data.data)
            })
    }, [])

    useEffect(() => {
        axios.get(`http://localhost:5200/api/color/viewWebsiteColour`)
            .then((ress) => {
                setColor(ress.data.data)

            })
    }, [])

    useEffect(() => {
        axios.get(`http://localhost:5200/api/color/viewWebsiteMaterial`)
            .then((ress) => {
                setMaterial(ress.data.data)

            })
    }, [])

    useEffect(() => {
        axios.get(`http://localhost:5200/api/viewCategory/view-Website-Category`)
            .then((ress) => {
                setCategory(ress.data.data)

            })
    }, [])

    useEffect(() => { applyFilters(); }, [
        storeData,
        selectedParentCategory,
        selectedSubCategory,
        selectedMaterial,
        selectedColor,
        selectedPrice,
        selectedSort
    ]);


    // console.log(storeData)
    // console.log(color)
    // console.log(category)


    // parent category filter 

    const handleParentCategory = (parentCategoryId) => {

        if (selectedParentCategory.includes(parentCategoryId)) {
            let updatedCategory = selectedParentCategory.filter((id) => {
                return id !== parentCategoryId;
            });
            setSelectedParentCategory(updatedCategory);
        } else {
            setSelectedParentCategory([
                ...selectedParentCategory,
                parentCategoryId
            ]);
        }
    }

    // sub category filter

    const handleSubCategory = (subCategoryId) => {

        if (selectedSubCategory.includes(subCategoryId)) {

            let updatedSubCategory = selectedSubCategory.filter((id) => {
                return id !== subCategoryId;
            });

            setSelectedSubCategory(updatedSubCategory);

        } else {

            setSelectedSubCategory([
                ...selectedSubCategory,
                subCategoryId
            ]);

        }

    }

    // material filter

    const handleMaterial = (materialId) => {

        if (selectedMaterial.includes(materialId)) {

            let updatedMaterial = selectedMaterial.filter((id) => {
                return id !== materialId;
            });

            setSelectedMaterial(updatedMaterial);

        } else {

            setSelectedMaterial([
                ...selectedMaterial,
                materialId
            ]);

        }

    }

    // color filter

    const handleColor = (colorId) => {
        if (selectedColor.includes(colorId)) {

            let updatedColor = selectedColor.filter((id) => {
                return id !== colorId;
            });

            setSelectedColor(updatedColor);

        } else {

            setSelectedColor([
                ...selectedColor,
                colorId
            ]);
        }
    }

    // all filters controlling function

    const applyFilters = () => {

        // Make a copy of the original products
        let updatedProducts = [...storeData];



        // Parent Category Filter

        if (selectedParentCategory.length > 0) {

            updatedProducts = updatedProducts.filter((product) => {

                return selectedParentCategory.includes(
                    product.parentCategory._id
                );

            });
        }

        // Sub Category Filter

        if (selectedSubCategory.length > 0) {

            updatedProducts = updatedProducts.filter((product) => {

                return selectedSubCategory.includes(
                    product.subCategory._id
                );

            });

        }

        // Material Filter

        if (selectedMaterial.length > 0) {

            updatedProducts = updatedProducts.filter((product) => {
                return selectedMaterial.includes(product.material);
            });

        }



        // Color Filter

        if (selectedColor.length > 0) {

            updatedProducts = updatedProducts.filter((product) => {

                return selectedColor.includes(product.color);

            });

        }


        // Price Filter

        updatedProducts = updatedProducts.filter((product) => {

            return product.sellingPrice <= selectedPrice;

        });


        // Sort Filter

        if (selectedSort === "Featured") {

            updatedProducts = updatedProducts.filter((product) => {
                return product.productType === "Featured";
            });

        }

        else if (selectedSort === "New Arrivals") {

            updatedProducts = updatedProducts.filter((product) => {
                return product.productType === "New Arrivals";
            });

        }

        else if (selectedSort === "Onsale") {

            updatedProducts = updatedProducts.filter((product) => {
                return product.productType === "Onsale";
            });

        }

        else if (selectedSort === "BestSelling") {

            updatedProducts = updatedProducts.filter((product) => {
                return product.bestSelling === true;
            });

        }

        else if (selectedSort === "PriceLowToHigh") {

            updatedProducts.sort((a, b) => {
                return a.sellingPrice - b.sellingPrice;
            });

        }

        else if (selectedSort === "PriceHighToLow") {

            updatedProducts.sort((a, b) => {
                return b.sellingPrice - a.sellingPrice;
            });

        }

        else if (selectedSort === "NameAToZ") {

            updatedProducts.sort((a, b) => {
                return a.productName.localeCompare(b.productName);
            });

        }

        else if (selectedSort === "NameZToA") {

            updatedProducts.sort((a, b) => {
                return b.productName.localeCompare(a.productName);
            });

        }

        // Store the final result
        setFilteredData(updatedProducts);

    }

    console.log(storeData[0]);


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
                                            <input
                                                type="checkbox" className="w-4 h-4 focus:ring-2" checked={selectedParentCategory.includes(v._id)} onChange={() => handleParentCategory(v._id)} />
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
                                                        <input
                                                            type="checkbox"
                                                            className="w-4 h-4 focus:ring-2"
                                                            checked={selectedSubCategory.includes(p._id)}
                                                            onChange={() => handleSubCategory(p._id)}
                                                        />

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
                                    <input
                                        type="checkbox"
                                        className="w-4 h-4 focus:ring-2"
                                        checked={selectedMaterial.includes(v._id)}
                                        onChange={() => handleMaterial(v._id)}
                                    />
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
                                        <input
                                            type="checkbox"
                                            className="w-4 h-4 focus:ring-2"
                                            checked={selectedColor.includes(v._id)}
                                            onChange={() => handleColor(v._id)}
                                        />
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
                        <input type="range" min="10000" max="70000" step="1" value={selectedPrice} style={{ accentColor: '#C09578' }} className='w-full' onChange={handlePriceChange} />

                        <span>Rs. {selectedPrice}</span>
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
                                <select className="border border-gray-300 px-[3px] py-[5px]" value={selectedSort} onChange={(e) => setSelectedSort(e.target.value)} >
                                    <option value="">Sort by</option>

                                    <option value="Featured">
                                        Featured Products
                                    </option>

                                    <option value="New Arrivals">
                                        New Arrivals
                                    </option>

                                    <option value="Onsale">
                                        On Sale
                                    </option>

                                    <option value="BestSelling">
                                        Best Selling
                                    </option>

                                    <option value="PriceLowToHigh">
                                        Sort by Price : Low to High
                                    </option>

                                    <option value="PriceHighToLow">
                                        Sort by Price : High to Low
                                    </option>

                                    <option value="NameAToZ">
                                        Product Name : A to Z
                                    </option>

                                    <option value="NameZToA">
                                        Product Name : Z to A
                                    </option>
                                </select>
                            </div>
                            <div className='me-4'>
                                <h1>Showing {filteredData.length} results</h1>
                            </div>
                        </div>
                    </div>

                    <div className='w-[1000px] mx-auto grid grid-cols-3'>

                        {storeData.length > 0
                            ?
                            filteredData.map((v) => {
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
