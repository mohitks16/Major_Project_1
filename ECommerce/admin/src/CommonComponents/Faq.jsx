import React, { useEffect, useState } from 'react'

import { FaPlus } from 'react-icons/fa'
import { RxCross1 } from 'react-icons/rx'
import { Data } from '../Data';
import { LuCircleDot } from 'react-icons/lu';
import { Link } from 'react-router-dom';

function Faq() {

    const [storeId, setStoreId] = useState(1)

    let gaqId = (myId) => {

        setStoreId(myId)

    }

    return (
        <>

            <div className='max-w-[1200px] mx-auto p-[10px]  bg-[#4D4F53] ' >
                <div className='flex justify-center border-b border-white pb-8'>
                    <img src="/Gemini_Generated_Image_mu03gmu03gmu03gm.png" className=' ' alt="" />
                </div>
                <div className="main">

                    {Data.map((v) => {
                        return (
                            <div className="row my-[10px] bg-[#4D4F53] " key={v.id} >



                                <h2 onClick={() => gaqId(v.id)} className='p-[5px] font-bold text-white bg-[#4D4F53] text-[20px] flex justify-between items-center  ' >
                                    {v.menuName}   {storeId == v.id ? <RxCross1 /> : <FaPlus />}
                                </h2>

                                <ul className={` p-[10px] text-[16px] text-white bg-[#4D4F53] ${storeId == v.id ? "block" : "hidden"}`} >
                                    <Link to={v.subMenu[0].subMenuLink}>
                                        <li className='flex items-center gap-2 cursor-pointer'>
                                            <LuCircleDot />
                                            {v.subMenu[0].subMenuName}
                                        </li>
                                    </Link>
                                    <Link to={v.subMenu[1].subMenuLink}>
                                        <li className='flex items-center gap-2 cursor-pointer'>
                                            <LuCircleDot />
                                            {v.subMenu[1].subMenuName}
                                        </li>
                                    </Link>
                                </ul>
                            </div>
                        )
                    })}

                </div>
            </div>
        </>
    )
}

export default Faq